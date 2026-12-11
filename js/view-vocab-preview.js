/* BẢN XEM TRƯỚC — trang Frame Drills (Phản xạ khung), thay cho trang Từ vựng cũ.
   Vòng luyện 4 bước chấm phát âm THẬT bằng Azure (js/azure-speech.js thu âm, js/drill-score.js đọc điểm — trang này chỉ vẽ).
   Tiến độ từng khung lưu qua AptisStore (prog.frames — trên máy + tài khoản khi đăng nhập); luật trạng thái & lịch ôn ở js/frame-progress.js.
   Chưa có: AI nâng C1, "Từ của tôi".
   Nhóm = các Part của Aptis. Mỗi khung = 1 câu mẫu (câu trả lời Speaking của bạn) + từ cần học (có phiên âm) + ngữ pháp. Dùng được ở cả công việc lẫn Aptis nhờ bước Thay khung (tình huống trộn Làm / Thi).
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore;
  var icon = UI.icon, esc = UI.esc, $ = UI.$;

  /* ---------- DỮ LIỆU MẪU ---------- */
  /* Nhóm = các Part của Aptis. Khung lấy từ "khung" đã đánh dấu trong câu trả lời Speaking (data/speaking-deck.js),
     câu mẫu = CHÍNH câu trả lời của bạn trong đề đó (không học thêm câu mới). "life" = khung này dùng ở đâu ngoài phòng thi. */
  var UNITS = [
    { id: 'p1', name: 'Part 1 · Nói về bản thân', life: 'Giới thiệu bản thân, small talk đầu cuộc họp, nói về công việc', exam: 'Speaking Part 1 · Writing Part 1–2', done: 3, items: [
      { f: 'Well, ___.', vi: 'Ừm, … (mở đầu tự nhiên, cho mình 1 giây để nghĩ)', eg: 'Well, I work as a design engineer at a factory in Ho Chi Minh City.', ipa: '/wel | aɪ ˈwɜːk əz ə dɪˈzaɪn ˌendʒɪˈnɪər ət ə ˈfæktri ɪn ˌhəʊ tʃiː ˌmɪn ˈsɪti/', src: 'Đề 3 · P1Q1',
        w: [['design engineer', '/dɪˈzaɪn ˌendʒɪˈnɪə/', 'kỹ sư thiết kế'], ['factory', '/ˈfæktri/', 'nhà máy']], st: 2 },
      { f: 'The main reason is that ___.', vi: 'Lý do chính là…', eg: 'The main reason is that I finally have time to relax with my family.', ipa: '/ðə ˌmeɪn ˈriːzn ɪz ðət aɪ ˈfaɪnəli hæv ˈtaɪm tə rɪˈlæks wɪð maɪ ˈfæməli/', src: 'Đề 3 · P1Q2',
        w: [['reason', '/ˈriːzn/', 'lý do'], ['finally', '/ˈfaɪnəli/', 'cuối cùng thì'], ['relax', '/rɪˈlæks/', 'thư giãn']],
        gr: ['The main reason is that + S + V', 'Sau that là một mệnh đề đầy đủ (chủ ngữ + động từ). Không dùng "reason is because".', 'The main reason is because I …', 'The main reason is that I …'], st: 2 },
      { f: 'On top of that, ___.', vi: 'Thêm vào đó…', eg: 'On top of that, I get to use modern software and learn something new almost every day.', ipa: '/ɒn ˈtɒp əv ðæt | aɪ ˈɡet tə ˈjuːz ˈmɒdn ˈsɒftweər ən ˈlɜːn ˈsʌmθɪŋ ˈnjuː ˈɔːlməʊst ˈevri ˈdeɪ/', src: 'Đề 3 · P1Q1',
        w: [['get to + V', '/ˈɡet tə/', 'được (có cơ hội) làm gì'], ['modern software', '/ˈmɒdn ˈsɒftweə/', 'phần mềm hiện đại']],
        gr: ['get to + V', 'get to + động từ = được dịp làm gì (tích cực).', 'I get to using …', 'I get to use …'], st: 2 },
      { f: 'To be honest, ___, but ___.', vi: 'Thành thật mà nói…, nhưng…', eg: 'To be honest, it can be demanding, but I find it very rewarding.', ipa: '/tə bi ˈɒnɪst | ɪt kən bi dɪˈmɑːndɪŋ | bət aɪ ˈfaɪnd ɪt ˈveri rɪˈwɔːdɪŋ/', src: 'Đề 3 · P1Q1',
        w: [['demanding', '/dɪˈmɑːndɪŋ/', 'vất vả, đòi hỏi cao'], ['rewarding', '/rɪˈwɔːdɪŋ/', 'xứng đáng']],
        gr: ['find + it + tính từ', 'find it rewarding = thấy (việc đó) xứng đáng. Cần "it" làm tân ngữ.', 'I find very rewarding.', 'I find it very rewarding.'], st: 1 },
      { f: 'For example, ___.', vi: 'Ví dụ…', eg: 'For example, last Sunday I went swimming in the morning, and then I had lunch with my family.', ipa: '/fər ɪɡˈzɑːmpl | ˌlɑːst ˈsʌndeɪ aɪ ˈwent ˈswɪmɪŋ ɪn ðə ˈmɔːnɪŋ | ən ˈðen aɪ hæd ˈlʌntʃ wɪð maɪ ˈfæməli/', src: 'Đề 3 · P1Q2',
        w: [['went swimming', '/ˌwent ˈswɪmɪŋ/', 'đi bơi']],
        gr: ['go + V-ing (hoạt động)', 'go swimming / go hiking: go + V-ing, không có to.', 'I went to swim …', 'I went swimming …'], st: 1 }
    ] },
    { id: 'p2', name: 'Part 2 · Tả tranh & kể lại', life: 'Mô tả bản vẽ, ảnh sản phẩm, hiện trường lỗi; kể lại một việc đã xảy ra', exam: 'Speaking Part 2', done: 1, items: [
      { f: 'In this picture, I can see ___.', vi: 'Trong bức tranh này, tôi thấy…', eg: 'In this picture, I can see three people hiking together in a forest.', ipa: '/ɪn ðɪs ˈpɪktʃə | aɪ kən ˈsiː ˈθriː ˈpiːpl ˈhaɪkɪŋ təˈɡeðər ɪn ə ˈfɒrɪst/', src: 'Đề 3 · P2Q1',
        w: [['hiking', '/ˈhaɪkɪŋ/', 'đi bộ đường dài'], ['forest', '/ˈfɒrɪst/', 'khu rừng']],
        gr: ['see + người + V-ing', 'Tả việc đang diễn ra trong tranh: I can see people hiking (không cần "who are").', 'I can see three people are hiking.', 'I can see three people hiking.'], st: 2 },
      { f: 'In the foreground, ___.', vi: 'Ở phía trước (gần người xem)…', eg: "In the foreground, two women are walking side by side, and they're carrying backpacks.", ipa: '/ɪn ðə ˈfɔːɡraʊnd | ˈtuː ˈwɪmɪn ə ˈwɔːkɪŋ ˌsaɪd baɪ ˈsaɪd | ən ðeə ˈkæriɪŋ ˈbækpæks/', src: 'Đề 3 · P2Q1',
        w: [['foreground', '/ˈfɔːɡraʊnd/', 'phía trước'], ['side by side', '/ˌsaɪd baɪ ˈsaɪd/', 'sát cạnh nhau'], ['backpack', '/ˈbækpæk/', 'ba lô']], st: 0 },
      { f: 'In the background, ___.', vi: 'Ở phía sau…', eg: 'In the background, there are lots of tall trees, and it looks like a sunny morning.', ipa: '/ɪn ðə ˈbækɡraʊnd | ðər ə ˈlɒts əv ˈtɔːl ˈtriːz | ən ɪt ˈlʊks laɪk ə ˈsʌni ˈmɔːnɪŋ/', src: 'Đề 3 · P2Q1',
        w: [['background', '/ˈbækɡraʊnd/', 'phía sau']],
        gr: ['look like + danh từ · look + tính từ', 'it looks like a sunny morning (danh từ) — it looks sunny (tính từ).', 'It looks like sunny.', 'It looks sunny. / It looks like a sunny morning.'], st: 0 },
      { f: 'I think they might be ___, because ___.', vi: 'Tôi nghĩ họ có thể là…, vì…', eg: "I think they might be close friends, because they're smiling at each other.", ipa: '/aɪ ˈθɪŋk ðeɪ maɪt bi ˌkləʊs ˈfrendz | bɪˈkɒz ðeə ˈsmaɪlɪŋ ət iːtʃ ˈʌðə/', src: 'Đề 3 · P2Q1',
        w: [['might be', '/maɪt bi/', 'có thể là (đoán)'], ['each other', '/iːtʃ ˈʌðə/', 'nhau']],
        gr: ['might + V nguyên mẫu', 'Dùng để đoán, không chắc chắn. Sau might là động từ nguyên mẫu.', 'They might are friends.', 'They might be friends.'], st: 0 },
      { f: 'The last time I ___ was ___.', vi: 'Lần gần nhất tôi … là…', eg: 'The last time I spent time outdoors with friends was last month, when we went to a mountain near Da Lat.', ipa: '/ðə ˈlɑːst ˈtaɪm aɪ ˈspent ˈtaɪm ˌaʊtˈdɔːz wɪð ˈfrendz wəz ˌlɑːst ˈmʌnθ | wen wi ˈwent tʊ ə ˈmaʊntɪn nɪə ˌdɑː ˈlɑːt/', src: 'Đề 3 · P2Q2',
        w: [['outdoors', '/ˌaʊtˈdɔːz/', 'ngoài trời'], ['mountain', '/ˈmaʊntɪn/', 'ngọn núi']],
        gr: ['The last time I + quá khứ đơn', 'Kể việc đã xong trong quá khứ → động từ ở quá khứ đơn (spent, went).', 'The last time I spend …', 'The last time I spent …'], st: 0 }
    ] },
    { id: 'p3', name: 'Part 3 · So sánh', life: 'So sánh phương án, Rev A với Rev B, chọn nhà cung cấp', exam: 'Speaking Part 3', done: 1, items: [
      { f: 'Both pictures show ___.', vi: 'Cả hai bức tranh đều cho thấy…', eg: 'Both pictures show places where people live.', ipa: '/ˈbəʊθ ˈpɪktʃəz ˈʃəʊ ˈpleɪsɪz weə ˈpiːpl ˈlɪv/', src: 'Đề 3 · P3Q1',
        w: [['both', '/bəʊθ/', 'cả hai']],
        gr: ['Both + danh từ số nhiều + V', 'Chủ ngữ số nhiều nên động từ không thêm -s.', 'Both pictures shows …', 'Both pictures show …'], st: 2 },
      { f: 'In the first picture, ___, whereas in the second one, ___.', vi: 'Ở tranh thứ nhất…, trong khi ở tranh thứ hai…', eg: "However, in the first picture, there's a quiet area with houses and trees, whereas in the second one, there's a busy city centre with tall buildings.", ipa: '/haʊˈevə | ɪn ðə ˈfɜːst ˈpɪktʃə | ðeəz ə ˈkwaɪət ˈeəriə wɪð ˈhaʊzɪz ən ˈtriːz | weərˈæz ɪn ðə ˈsekənd wʌn | ðeəz ə ˈbɪzi ˈsɪti ˈsentə wɪð ˌtɔːl ˈbɪldɪŋz/', src: 'Đề 3 · P3Q1',
        w: [['whereas', '/weərˈæz/', 'trong khi đó'], ['the city centre', '/ðə ˈsɪti ˈsentə/', 'trung tâm thành phố']],
        gr: ['…, whereas …', 'whereas nối hai mệnh đề đối lập, đặt giữa câu sau dấu phẩy. "the second one" — one thay cho picture.', '… whereas the second picture one …', '… whereas in the second one …'], st: 1 },
      { f: 'The first one looks ___, while the second seems more ___.', vi: 'Tranh thứ nhất trông…, còn tranh thứ hai có vẻ … hơn', eg: 'The first one looks calm and peaceful, while the second seems more crowded and noisy.', ipa: '/ðə ˈfɜːst wʌn lʊks ˈkɑːm ən ˈpiːsfl | waɪl ðə ˈsekənd ˈsiːmz mɔː ˈkraʊdɪd ən ˈnɔɪzi/', src: 'Đề 3 · P3Q1',
        w: [['calm', '/kɑːm/', 'tĩnh lặng'], ['peaceful', '/ˈpiːsfl/', 'yên bình'], ['crowded', '/ˈkraʊdɪd/', 'đông đúc']],
        gr: ['look / seem + tính từ', 'Sau look, seem là tính từ (calm), không phải trạng từ (calmly).', 'It looks calmly.', 'It looks calm.'], st: 0 },
      { f: 'There are two main differences. Firstly, ___. Secondly, ___.', vi: 'Có hai điểm khác chính. Thứ nhất… Thứ hai…', eg: 'There are two main differences.', ipa: '/ðər ə ˈtuː ˌmeɪn ˈdɪfrənsɪz/', src: 'Đề 3 · P3Q2',
        w: [['differences', '/ˈdɪfrənsɪz/', 'điểm khác nhau'], ['firstly', '/ˈfɜːstli/', 'thứ nhất']], st: 0 },
      { f: "Personally, I'd prefer ___, because ___.", vi: 'Cá nhân tôi thích … hơn, vì…', eg: "Personally, I'd prefer the first one, because I like fresh air and quiet evenings.", ipa: "/ˈpɜːsənəli aɪd prɪˈfɜː ðə ˈfɜːst wʌn | bɪˈkɒz aɪ ˈlaɪk ˌfreʃ ˈeər ən ˈkwaɪət ˈiːvnɪŋz/", src: 'Đề 3 · P3Q1',
        w: [["I'd", '/aɪd/', '= I would'], ['personally', '/ˈpɜːsənəli/', 'cá nhân tôi'], ['prefer', '/prɪˈfɜː/', 'thích hơn'], ['fresh air', '/ˌfreʃ ˈeə/', 'không khí trong lành'], ['quiet', '/ˈkwaɪət/', 'yên tĩnh']],
        gr: ["I'd prefer A (to B)", 'So sánh hai thứ dùng prefer A to B, không dùng "than".', "I'd prefer the first one than the second.", "I'd prefer the first one to the second."], st: 0 }
    ] },
    { id: 'p4', name: 'Part 4 · Kể trải nghiệm & nêu ý kiến', life: 'Kể lại sự cố, báo cáo một dự án, nêu quan điểm khi họp', exam: 'Speaking Part 4 · Writing Part 3', done: 0, items: [
      { f: "Well, I'd like to talk about ___.", vi: 'Tôi muốn kể về…', eg: "Well, I'd like to talk about a time when I watched a football match with my colleagues.", ipa: "/wel | aɪd ˈlaɪk tə ˈtɔːk əˈbaʊt ə ˈtaɪm wen aɪ ˈwɒtʃt ə ˈfʊtbɔːl ˌmætʃ wɪð maɪ ˈkɒliːɡz/", src: 'Đề 3 · P4Q1',
        w: [["I'd like to", '/aɪd ˈlaɪk tə/', 'tôi muốn'], ['colleagues', '/ˈkɒliːɡz/', 'đồng nghiệp']],
        gr: ["I'd like to + V", 'would like + to + động từ nguyên mẫu.', "I'd like talk about …", "I'd like to talk about …"], st: 0 },
      { f: 'At first, ___. In the end, ___.', vi: 'Lúc đầu… Cuối cùng…', eg: 'At first, the forest path was quite steep, but we walked slowly and chatted.', ipa: '/ət ˈfɜːst | ðə ˈfɒrɪst ˈpɑːθ wəz ˌkwaɪt ˈstiːp | bət wi ˈwɔːkt ˈsləʊli ən ˈtʃætɪd/', src: 'Đề 3 · P2Q2',
        w: [['steep', '/stiːp/', 'dốc'], ['chatted', '/ˈtʃætɪd/', 'trò chuyện']], st: 0 },
      { f: 'As for how I felt, ___.', vi: 'Còn về cảm giác của tôi…', eg: 'As for how I felt, I was nervous but excited at the same time.', ipa: '/əz fə ˈhaʊ aɪ ˈfelt | aɪ wəz ˈnɜːvəs bət ɪkˈsaɪtɪd ət ðə ˌseɪm ˈtaɪm/', src: 'Đề 4 · P4Q2',
        w: [['nervous', '/ˈnɜːvəs/', 'hồi hộp'], ['excited', '/ɪkˈsaɪtɪd/', 'háo hức']],
        gr: ['-ed (cảm xúc của mình) · -ing (tính chất của việc)', 'I was excited (tôi háo hức) — the match was exciting (trận đấu hấp dẫn).', 'I was exciting.', 'I was excited.'], st: 0 },
      { f: 'Looking back, it was not only ___ but also ___.', vi: 'Nhìn lại, việc đó không chỉ… mà còn…', eg: 'Looking back, it was not only relaxing but also fun.', ipa: '/ˈlʊkɪŋ ˈbæk | ɪt wəz ˌnɒt ˈəʊnli rɪˈlæksɪŋ bət ˈɔːlsəʊ ˈfʌn/', src: 'Đề 3 · P2Q2',
        w: [['looking back', '/ˌlʊkɪŋ ˈbæk/', 'nhìn lại'], ['not only … but also', '/nɒt ˈəʊnli … bət ˈɔːlsəʊ/', 'không chỉ … mà còn']],
        gr: ['not only A but also B', 'A và B cùng loại từ (relaxing — fun: đều là tính từ).', 'not only relaxing but also I had fun', 'not only relaxing but also fun'], st: 0 },
      { f: "That's why I believe ___.", vi: 'Đó là lý do tôi tin rằng…', eg: "That's why I believe outdoor activities are not only healthy but also fun.", ipa: "/ˈðæts waɪ aɪ bɪˈliːv ˌaʊtdɔːr ækˈtɪvətiz ə ˌnɒt ˈəʊnli ˈhelθi bət ˈɔːlsəʊ ˈfʌn/", src: 'Đề 3 · P2Q3',
        w: [['believe', '/bɪˈliːv/', 'tin rằng'], ['activities', '/ækˈtɪvətiz/', 'hoạt động']], st: 0 }
    ] },
    { id: 'wshort', name: 'Writing · Trả lời ngắn', life: '', exam: 'Writing Part 2–3', done: 0, items: [], note: 'Lấy từ khung Writing' },
    { id: 'wemail', name: 'Writing · Email', life: 'Email với khách hàng và đồng nghiệp', exam: 'Writing Part 4', done: 0, items: [], note: 'Lấy từ khung Writing' },
    { id: 'mine', name: 'Từ của tôi', life: 'Từ, cụm bạn gặp ở công việc và đời sống', exam: 'Gắn vào khung để luyện', done: 0, items: [], note: 'Bạn tự thêm' }
  ];
  /* Vòng luyện 4 bước: data/frame-loops.js (cụm, nối âm, tình huống thay khung, câu hỏi thật) — chạy cho MỌI khung */
  var FL = window.FRAME_LOOPS || {};
  var FBY = {}; (window.FRAME_DATA ? window.FRAME_DATA.FRAMES : []).forEach(function (x) { FBY[x.id] = x; });
  function frameLead(id) { var x = FBY[id]; return x ? x.b2.split('___')[0].trim().replace(/[,:]$/, '') : id; }
  /* ---------- tiến độ đã lưu (đọc AptisStore, ghi qua Store.update + FrameProgress.record) ---------- */
  var FP = window.FrameProgress;
  function frames() { var p = Store.state().prog; return (p && p.frames) || {}; }
  function recOf(id) { return frames()[id] || null; }
  function stOf(id) { var r = recOf(id); return (r && r.st) || 0; }
  function allIds() { var out = []; UNITS.forEach(function (u) { u.items.forEach(function (it) { out.push(it.id); }); }); return out; }
  function dm(ymd) { return ymd ? ymd.slice(8, 10) + '/' + ymd.slice(5, 7) : ''; }
  /* ghi một lần chấm của khung đang luyện → {st, pass, box, due} */
  function save(kind, at, info) {
    var id = cur().it.id, out = null;
    if (kind !== 'x') { var ws = window.DrillScore.wordSets(at); info = Object.assign({}, info, { bad: ws.bad, good: ws.good }); }
    Store.update(function (p) { if (!p.frames || typeof p.frames !== 'object') p.frames = {}; out = FP.record(p.frames, id, kind, at, info, new Date()); });
    return out;
  }
  var START_LI = 0;   /* vòng luyện mặc định: p3-prefer */
  /* Mẹo viết tay cho vài từ hay sai — có thì hiện trong hộp Sửa từ (thay các bậc tự tạo); BẬC CUỐI LUÔN LÀ CỤM TRONG CÂU */
  var DRILLS = {
    "I'd": { word: "I'd", ipa: '/aɪd/', tips: ["Nói \"I\" /aɪ/ rồi chạm đầu lưỡi vào lợi sau răng trên để ra /d/ — chỉ chạm nhẹ, không thêm nguyên âm (đừng thành \"ai-đơ\").",
             "Trước phụ âm (I'd prefer, I'd like) âm /d/ rất ngắn nhưng phải có: nếu bỏ, câu thành \"I prefer\" — nghe như nói về thói quen, không phải lựa chọn lịch sự.",
             "So sánh: I prefer /aɪ prɪˈfɜː/ ↔ I'd prefer /aɪd prɪˈfɜː/ — khác nhau đúng một âm /d/."],
      ladder: [["I'd", '/aɪd/'], ["I'd prefer", '/aɪd prɪˈfɜː/'], ["Personally, I'd prefer the first one,", '/ˈpɜːsənəli aɪd prɪˈfɜː ðə ˈfɜːst wʌn/']] },
    quiet: { word: 'quiet', ipa: '/ˈkwaɪət/', tips: ['quiet có HAI âm tiết: KWAI-ət. quite chỉ có một: /kwaɪt/.',
             'Kéo /aɪ/ ra rồi thêm /ə/ nhẹ trước /t/: "kwai-ət". Nếu nói nhanh thành một tiếng là thành quite (khá là).'],
      ladder: [['quiet', '/ˈkwaɪət/'], ['quiet evenings', '/ˈkwaɪət ˈiːvnɪŋz/'], ['and quiet evenings.', '/ən ˈkwaɪət ˈiːvnɪŋz/']] }
  };
  /* Khung thật: data/frame-drills.js (B2 + C1). Trạng thái luyện (st) chưa có logic → 0. */
  (function () {
    var FD = window.FRAME_DATA; if (!FD) return;
    UNITS.forEach(function (u) {
      var part = ({ wshort: 'WS', wemail: 'WE' })[u.id] || u.id.toUpperCase(), list = FD.FRAMES.filter(function (x) { return x.part === part; });
      var pd = FD.PARTS.filter(function (x) { return x.id === part; })[0]; if (pd) { u.name = pd.name; u.life = pd.life; u.exam = pd.exam; u.note = ''; }
      if (!list.length) return;
      u.items = list.map(function (x) { return { id: x.id, f: x.b2, vi: x.vi, eg: x.eg, ipa: x.ipa, src: x.src, w: x.w, gr: x.gr, st: 0, c1: x.c1, c1eg: x.c1eg, c1ipa: x.c1ipa, up: x.up, c1w: x.c1w || [], part: x.part, wuse: x.wuse || null, sp: x.sp || '', spn: x.spn || 0 }; });
    });
    var p3 = unitById('p3'); if (p3) { var k = p3.items.map(function (i) { return i.id; }).indexOf('p3-prefer'); if (k >= 0) START_LI = k; }
  })();
  /* Kho từ theo chủ đề: data/frame-words.js — từ bạn đã dùng trong câu trả lời Speaking + bản C1 */
  var FW = window.FRAME_WORDS || { TOPICS: [], WORDS: [] };
  var EW = window.EMAIL_WORDS || { GROUPS: [], WORDS: [] };   /* từ vựng email công việc: câu mẫu công việc + bản C1 */
  function egroupById(id) { for (var i = 0; i < EW.GROUPS.length; i++) if (EW.GROUPS[i].id === id) return EW.GROUPS[i]; return null; }
  var FRAME_TXT = {}; (window.FRAME_DATA ? window.FRAME_DATA.FRAMES : []).forEach(function (x) { FRAME_TXT[x.id] = x.b2; });
  function topicById(id) { for (var i = 0; i < FW.TOPICS.length; i++) if (FW.TOPICS[i].id === id) return FW.TOPICS[i]; return null; }
  function wordsOf(key, val) { return FW.WORDS.filter(function (w) { return w[key] === val; }); }
  var STEPS = [['Nói từng cụm', 'listening'], ['Ghép cả câu', 'redo'], ['Thay khung', 'shuffle'], ['Dùng tự do', 'speaking']];
  var LAST = STEPS.length - 1;
  var ST = [['badge badge-ghost badge-sm', 'chưa luyện'], ['badge badge-warning badge-soft badge-sm', 'nói theo được'], ['badge badge-success badge-soft badge-sm', 'phản xạ']];

  /* lu/li = nhóm + vị trí khung đang luyện · fq = câu hỏi đang chọn ở bước Dùng tự do
     Kết quả Azure của khung đang luyện (mất khi đổi khung — chưa lưu):
       wsc {từ: [điểm, lời sửa]} = điểm từng từ cần học, LẤY TỪ LẦN NÓI CỤM / CẢ CÂU (không bắt nói từ đơn)
       cs {cụm: lần nói} · bs {lượt ghép: lần nói} · sw {tình huống: {at, frame, used}} · fr {đề: {at, sec, frames, used, hint}} · ds {"từ|bậc": lần nói}
       fix = hộp Sửa từ đang mở {w, a, note, ph, ipa, tips, steps [[câu, IPA]]}
       mine = {tag chỗ thu (câu / tình huống / bậc sửa từ): [lần này, lần trước] — {blob, url, s điểm, t, ref câu mẫu, fresh thu trong phiên này}}
              giọng mình lưu trong trình duyệt này (js/voice-store.js), nạp lại khi mở khung · vstat = số bản ghi + dung lượng (trang chính)
       rec = lần thu đang chạy {key, long, max, hear, sec, ctl} · err = {key, msg} · azOpen = mở ô nhập key Azure */
  var V = { screen: 'home', unit: null, step: 0, build: 0, c1: false, swap: 0, fix: null, hint: 0, lu: 'p3', li: START_LI, fq: 0,
    wsc: {}, cs: {}, bs: {}, sw: {}, fr: {}, ds: {}, mine: {}, rec: null, err: null, azOpen: false };
  /* Khung đang luyện + dữ liệu vòng luyện của nó (thiếu dữ liệu → cả câu là một cụm) */
  function cur() {
    var u = unitById(V.lu) || unitById('p3'), it = u.items[V.li] || u.items[0];
    return { u: u, it: it, L: FL[it.id] || { chunks: [[it.eg, it.ipa]], links: [], swaps: [], free: [] } };
  }
  function findFrame(id) { for (var a = 0; a < UNITS.length; a++) for (var b = 0; b < UNITS[a].items.length; b++) if (UNITS[a].items[b].id === id) return [UNITS[a].id, b]; return null; }
  function openLoop(uid, i) { cancelRec(); V.lu = uid; V.li = i; V.screen = 'loop'; V.step = 0; V.build = 0; V.c1 = false; V.fix = null; V.hint = 0; V.swap = 0; V.fq = 0;
    V.wsc = {}; V.cs = {}; V.bs = {}; V.sw = {}; V.fr = {}; V.ds = {}; V.err = null; dropMine(); loadMine(cur().it.id);
    var it = (unitById(uid) || { items: [] }).items[i], r = it && recOf(it.id);
    V.step = FP.startStep(r); if (r && r.w) Object.keys(r.w).forEach(function (w) { V.wsc[w] = r.w[w]; }); }
  // Mở thẳng một màn hình để xem nhanh: ?screen=loop&step=2&c1=1  ·  ?frame=f-ifdone&step=3&fq=1  ·  ?screen=unit&unit=review
  (function () { var q = new URLSearchParams(location.search);
    if (q.get('screen')) V.screen = q.get('screen'); if (q.get('unit')) V.unit = q.get('unit');
    if (q.get('step')) V.step = +q.get('step') || 0; if (q.get('c1')) V.c1 = true; if (q.get('build')) V.build = +q.get('build') || 0; if (q.get('hint')) V.hint = +q.get('hint') || 0; if (q.get('topic')) { V.screen = 'topic'; V.topic = q.get('topic'); } if (q.get('egroup')) { V.screen = 'egroup'; V.egroup = q.get('egroup'); } if (V.screen === 'unit' && !V.unit) V.unit = 'review';
    if (q.get('frame')) { var ff = findFrame(q.get('frame')); if (ff) { V.lu = ff[0]; V.li = ff[1]; V.screen = 'loop'; } }
    if (q.get('fq')) V.fq = +q.get('fq') || 0; if (q.get('azure')) V.azOpen = true; if (q.get('drill')) V.fix = fixFromWord(q.get('drill')); })();

  /* ---------- đọc to (giọng trình duyệt) ---------- */
  var synth = window.speechSynthesis || null;
  var player = null;
  function stopAudio() { if (player) { try { player.pause(); } catch (e) {} } player = null; if (synth) synth.cancel(); }
  function playURL(url, then) { stopAudio(); var a = player = new Audio(url); a.onended = function () { if (player === a && then) then(); }; a.play().catch(function () {}); }
  /* giọng mẫu: Azure en-GB khi có key, không thì giọng trình duyệt · then() chạy khi đọc xong */
  function say(t, then) {
    var A = window.AzureSpeech; stopAudio();
    var browser = function () { if (!synth) return then && then(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.9; if (then) u.onend = then; synth.speak(u); };
    if (!A || !A.ready()) return browser();
    var tok = {}; player = tok;
    A.tts(t).then(function (url) { if (player === tok) playURL(url, then); }, function () { if (player === tok) browser(); });
  }
  /* giọng mình: ghi song song khi Azure chấm (js/azure-speech.js keepAudio) — để tự nghe vì sao máy chấm thấp */
  var VS = window.VoiceStore;
  function urlOf(c) { if (!c.url && c.blob) c.url = URL.createObjectURL(c.blob); return c.url; }
  function freeClip(c) { if (c && c.url) { URL.revokeObjectURL(c.url); c.url = null; } }
  function dropMine() { Object.keys(V.mine).forEach(function (k) { V.mine[k].forEach(freeClip); }); V.mine = {}; }
  /* bản thu mới vào đầu, giữ 2 bản (lần này + lần trước) như kho lưu */
  function addMine(tag, c) { var l = V.mine[tag] || (V.mine[tag] = []); l.unshift(c); l.splice(VS ? VS.PER_TAG : 2).forEach(freeClip); }
  /* có cả bản ghi và điểm thì lưu vào trình duyệt (chỉ lưu lần được chấm) */
  function keepClip(r) {
    if (!r.clip || !r.at || r.kept) return; r.kept = true;
    r.clip.s = r.at.s[4] == null ? null : Math.round(r.at.s[4]); r.clip.h = r.at.h;
    if (VS) VS.put({ id: r.id, tag: r.tag, t: r.clip.t, s: r.clip.s, ref: r.clip.ref, h: r.clip.h, blob: r.clip.blob }).then(function () { V.vstat = null; }, function () {});
  }
  /* mở khung: nạp các bản ghi đã lưu của khung đó */
  function loadMine(id) {
    if (!VS) return;
    VS.byFrame(id).then(function (list) {
      if (V.screen !== 'loop' || cur().it.id !== id) return;
      list.forEach(function (c) { var l = V.mine[c.tag] || (V.mine[c.tag] = []); if (l.length < VS.PER_TAG && !l.some(function (x) { return x.t === c.t; })) l.push({ blob: c.blob, s: c.s, t: c.t, ref: c.ref, h: c.h }); });
      draw();
    }, function () {});
  }
  function scoreTxt(c) { return c.s == null ? '' : ' · ' + c.s; }
  function mineBtns(key, tag) {
    var l = V.mine[tag]; if (!l || !l.length || busy(key)) return '';
    var a = l[0], b = l[1], ta = esc(tag);
    return '<div class="flex flex-wrap items-center gap-2">' +
      '<button class="btn btn-outline btn-xs border-base-300" data-mine="' + ta + '" data-n="0">' + icon('play', 'size-3.5') + 'Nghe lại giọng mình' + (a.fresh ? '' : scoreTxt(a)) + '</button>' +
      (a.ref ? '<button class="btn btn-outline btn-xs border-base-300" data-cmp="' + ta + '" title="Phát giọng mẫu rồi tới giọng bạn — nghe chỗ khác nhau">' + icon('listening', 'size-3.5') + 'Mẫu → giọng mình</button>' : '') +
      (b ? '<button class="btn btn-ghost btn-xs" data-mine="' + ta + '" data-n="1" title="Bản ghi lần trước — nghe xem đã khá hơn chưa">' + icon('play', 'size-3.5') + 'Lần trước' + scoreTxt(b) + ' · ' + dm(FP.ymd(new Date(b.t))) + '</button>' : '') +
      '<span class="text-xs text-base-content/50">' + (a.fresh ? 'so với mẫu để nghe chỗ bị chấm thấp' : 'bản ghi ngày ' + dm(FP.ymd(new Date(a.t))) + ' · lưu trên trình duyệt này') + '</span></div>';
  }
  function sayBtn(t, label) { return '<button class="btn btn-sm" data-say="' + esc(t) + '">' + icon('listening', 'size-4') + (label || 'Nghe') + '</button>'; }
  function unitById(id) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; return null; }
  function mock() { return '<div role="alert" class="alert alert-warning alert-soft text-sm">' + icon('alert', 'size-4') + '<span><b>Bản xem trước.</b> Phát âm được Azure chấm thật; tiến độ lưu trên máy này và trong tài khoản khi đã đăng nhập. Trang Từ vựng cũ vẫn chạy bình thường.</span></div>'; }
  function back(label, act) { return '<button class="btn btn-ghost btn-sm -ml-2 w-fit" data-go="' + act + '">' + icon('back', 'size-4') + label + '</button>'; }

  /* Bảng từ cần học: từ · phiên âm · nghĩa · nút nghe. hit = các chỉ số từ đã dùng (bước Thay khung) */
  function wordTable(ws, hit) {
    return '<div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + ws.map(function (w, i) {
      var used = hit && hit.indexOf(i) >= 0, sc = V.wsc[w[0]];
      return '<div class="px-3 py-1.5"><div class="flex flex-wrap items-center gap-x-3 gap-y-1">' +
        '<button class="btn btn-ghost btn-xs btn-square" data-say="' + esc(w[0].replace(/ \(.*\)$/, '')) + '" aria-label="Nghe ' + esc(w[0]) + '">' + icon('listening', 'size-3.5') + '</button>' +
        '<span class="min-w-0 flex-1"><b>' + esc(w[0]) + '</b> <span class="text-sm text-base-content/55">' + esc(w[1]) + '</span></span>' +
        '<span class="text-sm text-base-content/65">' + esc(w[2]) + '</span>' + wordScore(w[0]) +
        (sc && sc[0] < 80 ? '<button class="btn btn-warning btn-soft btn-xs" data-drill="' + esc(w[0]) + '">' + icon('redo', 'size-3.5') + 'Sửa từ này</button>' : '') +
        (hit ? (used ? '<span class="badge badge-success badge-sm">✓ đã dùng</span>' : '<span class="badge badge-ghost badge-sm">chưa dùng</span>') : '') + '</div>' +
        (sc && sc[1] ? '<p class="mt-0.5 pl-9 text-sm text-warning">Sửa: ' + esc(sc[1]) + '</p>' : '') + '</div>';
    }).join('') + '</div>';
  }
  /* Ô ngữ pháp của khung: mẫu · giải thích · sai → đúng */
  function gramBox(g) {
    if (!g) return '';
    return '<div class="rounded-box border border-info/30 bg-info/5 px-3 py-2 text-sm"><p><span class="badge badge-info badge-soft badge-xs mr-1.5">Ngữ pháp</span><b>' + esc(g[0]) + '</b></p>' +
      '<p class="mt-1 text-base-content/75">' + esc(g[1]) + '</p>' +
      '<p class="mt-1"><span class="text-error line-through">' + esc(g[2]) + '</span> → <span class="font-semibold text-success">' + esc(g[3]) + '</span></p></div>';
  }
  /* Bậc C1 của một khung: khung C1, câu C1 + phiên âm, bảng trước → sau → vì sao */
  function c1Block(it) {
    if (!it.c1) return '';
    return '<details class="collapse collapse-arrow border border-secondary/40 bg-secondary/5"><summary class="collapse-title py-2.5 text-sm"><span class="badge badge-secondary badge-sm mr-2">C1</span><b>' + esc(it.c1) + '</b></summary>' +
      '<div class="collapse-content space-y-2 text-sm"><div class="rounded-box bg-base-100 px-3 py-2"><p class="text-[15px]">' + esc(it.c1eg) + '</p><p class="mt-0.5 text-base-content/55">' + esc(it.c1ipa) + '</p><div class="mt-2">' + sayBtn(it.c1eg, 'Nghe câu C1') + '</div></div>' +
      (it.c1w && it.c1w.length ? '<p class="font-semibold">Từ C1 cần học</p>' + wordTable(it.c1w) : '') +
      '<table class="table table-sm"><thead><tr><th>B2</th><th>C1</th><th>Vì sao</th></tr></thead><tbody>' + it.up.map(function (u) {
        return '<tr><td class="text-base-content/60">' + esc(u[0]) + '</td><td class="font-semibold text-secondary">' + esc(u[1]) + '</td><td>' + esc(u[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div></details>';
  }
  /* Khung dùng chung Speaking ↔ Writing trả lời ngắn */
  function shareLine(it) {
    var out = [];
    if (it.part === 'WS') {
      out.push('<span class="badge badge-accent badge-soft badge-sm mr-1.5">Nói được</span>' + esc(it.sp) + (it.spn ? ' <b>Câu Speaking của bạn đã mở đầu bằng khung này ' + it.spn + ' lần.</b>' : ' <span class="text-base-content/55">Câu Speaking của bạn chưa dùng khung này — thử dùng ở lần nói tới.</span>'));
      if (it.wuse) out.push('<span class="badge badge-ghost badge-sm mr-1.5">Writing</span>Câu trả lời ngắn của bạn dùng khung này ' + it.wuse.n + ' lần.');
    } else if (it.wuse && /^P/.test(it.part)) {
      out.push('<span class="badge badge-accent badge-soft badge-sm mr-1.5">Dùng chung</span>Câu trả lời ngắn Writing của bạn cũng dùng khung này ' + it.wuse.n + ' lần' + (it.wuse.ex[0] ? ', ví dụ: <i>' + esc(it.wuse.ex[0][0]) + '</i>' : '') + '.');
    }
    return out.length ? '<div class="space-y-1 text-sm">' + out.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>' : '';
  }
  /* Đầu nhóm Writing · Trả lời ngắn: các khung Speaking bạn đã dùng lại khi viết */
  function sharedSection() {
    var list = [];
    UNITS.forEach(function (u) { if (/^p\d$/.test(u.id)) u.items.forEach(function (it, i) { if (it.wuse) list.push({ u: u, it: it }); }); });
    if (!list.length) return '';
    list.sort(function (a, b) { return b.it.wuse.n - a.it.wuse.n; });
    var total = list.reduce(function (a, x) { return a + x.it.wuse.n; }, 0);
    return '<div class="card border border-accent/40 bg-accent/5"><div class="card-body gap-3 p-4">' +
      '<div><p class="text-lg font-semibold">Dùng lại khung Speaking</p><p class="text-sm text-base-content/70">Câu trả lời ngắn Writing của bạn đã mở đầu bằng ' + list.length + ' khung Speaking này ' + total + ' lần. Không cần học khung mới: luyện ở Speaking là viết được. Bấm để mở khung (có bản C1, từ và ngữ pháp).</p></div>' +
      '<div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + list.map(function (x) {
        var it = x.it, alias = it.id === 'p1-ontop' ? '<p class="text-xs text-warning">Writing của bạn thường mở bằng “Also,” — đổi sang On top of that (B2) hoặc What&#39;s more (C1) cho đa dạng.</p>' : '';
        return '<div class="space-y-1 px-3 py-2.5"><div class="flex flex-wrap items-center justify-between gap-2"><p><span class="badge badge-primary badge-soft badge-sm mr-2">' + esc(x.u.name.split(' · ')[0]) + '</span><b>' + esc(it.f) + '</b></p>' +
          '<span class="text-sm tabular-nums text-base-content/60">Writing dùng ' + it.wuse.n + ' lần</span></div>' +
          '<p class="text-sm"><span class="text-base-content/55">Writing của bạn:</span> ' + esc(it.wuse.ex[0] ? it.wuse.ex[0][0] : it.eg) + (it.wuse.ex[0] ? ' <span class="text-xs text-base-content/45">(' + esc(it.wuse.ex[0][1]) + ')</span>' : '') + '</p>' +
          '<p class="text-sm"><span class="text-base-content/55">Speaking của bạn:</span> ' + esc(it.eg) + '</p>' +
          '<p class="text-sm"><span class="badge badge-secondary badge-xs mr-1.5">C1</span>' + esc(it.c1) + '</p>' + alias +
          '<button class="btn btn-ghost btn-xs -ml-2" data-unit="' + x.u.id + '">' + icon('play', 'size-3.5') + 'Mở khung ở ' + esc(x.u.name.split(' · ')[0]) + '</button></div>';
      }).join('') + '</div>' +
      '<p class="text-sm font-semibold">Bên dưới: khung riêng cho Writing trả lời ngắn — cũng nói được ở Speaking</p></div></div>';
  }
  /* Câu có đoạn tô đậm */
  function hlText(t, part, cls) {
    var i = part ? t.indexOf(part) : -1; if (i < 0) return esc(t);
    return esc(t.slice(0, i)) + '<b class="' + cls + '">' + esc(part) + '</b>' + esc(t.slice(i + part.length));
  }
  /* Một từ của kho: B2 (từ bạn đã dùng, trong câu của bạn) → C1 (thay vào chính câu đó) */
  function wordCard(w, showFrame) {
    var b2 = '<div class="flex flex-wrap items-center gap-x-3 gap-y-1"><button class="btn btn-ghost btn-xs btn-square" data-say="' + esc(w.en) + '" aria-label="Nghe ' + esc(w.en) + '">' + icon('listening', 'size-3.5') + '</button>' +
      '<span class="min-w-0 flex-1"><span class="badge badge-primary badge-soft badge-xs mr-1.5 align-middle">B2</span><b>' + esc(w.en) + '</b> <span class="text-sm text-base-content/55">' + esc(w.ipa) + '</span></span><span class="text-sm text-base-content/65">' + esc(w.vi) + '</span></div>' +
      '<div class="mt-1 flex items-start gap-2 pl-9 text-sm"><p class="flex-1">' + hlText(w.eg, w.hl, 'text-primary') + '</p><button class="btn btn-ghost btn-xs" data-say="' + esc(w.eg) + '">' + icon('listening', 'size-3.5') + 'Câu</button></div>' +
      '<p class="pl-9 text-xs text-base-content/45">' + (w.src ? 'Câu của bạn ở Speaking ' + esc(w.src[0]) + (w.src.length > 1 ? ' (+' + (w.src.length - 1) + ' đề khác)' : '') : 'Câu mẫu công việc') + (showFrame && w.fr && FRAME_TXT[w.fr] ? ' · khung: ' + esc(FRAME_TXT[w.fr]) : (showFrame && !w.src && !w.fr ? ' · câu công việc hay dùng' : '')) + '</p>';
    var c1 = w.c1 ? '<div class="mt-2 rounded-box bg-secondary/5 py-1.5 pr-2"><div class="flex flex-wrap items-center gap-x-3 gap-y-1"><button class="btn btn-ghost btn-xs btn-square" data-say="' + esc(w.c1[0].replace(/ sb /, ' someone ')) + '" aria-label="Nghe ' + esc(w.c1[0]) + '">' + icon('listening', 'size-3.5') + '</button>' +
      '<span class="min-w-0 flex-1"><span class="badge badge-secondary badge-xs mr-1.5 align-middle">C1</span><b class="text-secondary">' + esc(w.c1[0]) + '</b> <span class="text-sm text-base-content/55">' + esc(w.c1[1]) + '</span></span><span class="text-sm text-base-content/65">' + esc(w.c1[2]) + '</span></div>' +
      '<div class="mt-1 flex items-start gap-2 pl-9 text-sm"><p class="flex-1">' + hlText(w.c1eg, w.c1hl, 'text-secondary') + '</p><button class="btn btn-ghost btn-xs" data-say="' + esc(w.c1eg) + '">' + icon('listening', 'size-3.5') + 'Câu</button></div></div>' : '';
    return '<div class="px-3 py-2">' + b2 + c1 + '</div>';
  }
  /* Từ để điền vào một khung: các từ bạn đã dùng trong câu có khung này */
  function fillBlock(it) {
    var own = wordsOf('fr', it.id), work = EW.WORDS.filter(function (w) { return w.fr === it.id; }), ws = own.concat(work); if (!ws.length) return '';
    var n1 = ws.filter(function (w) { return w.c1; }).length;
    return '<details class="collapse collapse-arrow border border-base-300 bg-base-100"><summary class="collapse-title py-2.5 text-sm"><b>Từ để điền vào khung</b> <span class="text-base-content/60">· ' + (own.length ? own.length + ' từ bạn đã dùng với khung này' : '') + (own.length && work.length ? ', ' : '') + (work.length ? work.length + ' từ email công việc' : '') + (n1 ? ' · ' + n1 + ' từ có bản C1' : '') + '</span></summary>' +
      '<div class="collapse-content p-0"><div class="divide-y divide-base-200 border-t border-base-200">' + ws.map(function (w) { return wordCard(w, false); }).join('') + '</div></div></details>';
  }
  function wordScore(en) {
    var sc = V.wsc[en]; if (!sc) return '';
    return '<span class="' + (sc[0] >= 80 ? 'badge badge-success badge-soft badge-sm' : 'badge badge-warning badge-soft badge-sm') + '" title="Điểm của từ này khi bạn nói trong câu">' + sc[0] + '</span>';
  }

  /* ---------- TRANG CHÍNH ---------- */
  /* số bản ghi giọng đã lưu trên trình duyệt này + nút xoá hết (đọc kho một lần, lưu bản mới thì đọc lại) */
  function voiceLine() {
    if (!VS) return '';
    if (V.vstat == null && !V.vstatBusy) { V.vstatBusy = true; VS.stats().then(function (st) { V.vstat = st; V.vstatBusy = false; if (V.screen === 'home') draw(); }, function () { V.vstat = { n: 0, bytes: 0 }; V.vstatBusy = false; }); }
    var st = V.vstat; if (!st || !st.n) return '';
    var mb = st.bytes / 1048576;
    return '<p class="flex flex-wrap items-center gap-x-2 text-xs text-base-content/60">' + icon('speaking', 'size-3.5') +
      '<span>Bản ghi giọng của bạn: <b>' + st.n + '</b> bản (' + (mb < 0.1 ? '<0,1' : mb.toFixed(1).replace('.', ',')) + ' MB) — chỉ lưu trên trình duyệt này, mỗi câu giữ lần này + lần trước.</span>' +
      '<button class="link" data-vclear>Xoá tất cả</button></p>';
  }
  function home() {
    var ids = allIds(), now = new Date(), sm = FP.summary(frames(), ids, now), nx = FP.next(frames(), ids, now), nf = nx && FBY[nx.id], nu = nx && findFrame(nx.id);
    var seen = {}, weak = sm.weak.concat(sm.fixing.filter(function (x) { return x.s != null; }).map(function (x) { return { w: x.w, s: x.s, note: '' }; }))
      .sort(function (a, b) { return a.s - b.s; }).filter(function (x) { var k = String(x.w).toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 2);
    return '<div class="flex items-start gap-4">' +
        '<span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-base-300 bg-base-100 text-primary">' + icon('frames', 'size-6') + '</span>' +
        '<div><p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">Phản xạ khung · Frame Drills</p>' +
        '<h1 class="text-3xl font-bold tracking-tight">Frame Drills</h1>' +
        '<p class="mt-1 text-base-content/65">Luyện khung câu đến mức nói ra không cần nghĩ — dùng được khi <b>thi Aptis</b> và khi <b>làm việc</b> với đồng nghiệp, khách hàng.</p></div></div>' +
      mock() +
      '<div class="grid grid-cols-3 gap-3">' +
        tile('Khung đã phản xạ', sm.reflex + ' / ' + sm.total, sm.follow ? sm.follow + ' khung nói theo được' : 'nói ra được không nhìn chữ') +
        tile('Cần ôn hôm nay', sm.due.length + ' khung', sm.due.length ? 'chỉ ôn bước Thay khung + Dùng tự do' : 'chưa có khung đến hạn ôn') +
        tile('Từ phát âm yếu', weak.length ? weak.map(function (w) { return esc(w.w) + ' ' + w.s; }).join(' · ') : '—',
          (weak.length ? esc(weak[0].note || 'điểm Azure gần nhất dưới ' + FP.PASS) : 'lấy từ lần chấm Azure gần nhất') +
          (sm.fixed || sm.fixing.length ? ' · cần sửa ' + sm.fixing.length + ', đã sửa ' + sm.fixed + ' từ' : '')) + '</div>' +
      voiceLine() +
      '<div class="card border border-primary/30 bg-base-100"><div class="card-body gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">' +
        '<div><p class="text-xs font-semibold uppercase tracking-wider text-primary">Hôm nay' + (sm.due.length ? ' · ' + sm.due.length + ' khung cần ôn' : '') + '</p>' +
          (nf ? '<p class="text-lg font-semibold">' + (nx.review ? 'Ôn: ' : stOf(nx.id) || (recOf(nx.id) || {}).attempts ? 'Luyện tiếp: ' : 'Khung mới: ') + esc(nf.b2) + '</p>' +
            '<p class="text-sm text-base-content/65">' + esc(unitById(nu[0]).name) + ' · ' + (nx.review ? 'ôn từ bước Thay khung' : 'mỗi khung đi 4 bước: Nói từng cụm → Ghép cả câu → Thay khung → Dùng tự do') + '.</p>' : '') + '</div>' +
        '<button class="btn btn-primary shrink-0" data-next>' + icon('play', 'size-4') + (nx && nx.review ? 'Bắt đầu ôn' : 'Bắt đầu vòng luyện') + '</button></div></div>' +
      '<div><h2 class="mb-3 text-lg font-semibold">Khung theo từng Part của Aptis</h2><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">' +
        UNITS.map(unitCard).join('') + '</div></div>' + topicSection() + emailSection();
  }
  function topicSection() {
    if (!FW.TOPICS.length) return '';
    var n = FW.WORDS.length, n1 = FW.WORDS.filter(function (w) { return w.c1; }).length;
    return '<div><h2 class="text-lg font-semibold">Từ vựng theo chủ đề Aptis</h2><p class="mb-3 text-sm text-base-content/65">' + n + ' từ bạn đã dùng trong câu trả lời Speaking, mỗi từ nằm trong câu của bạn · ' + n1 + ' từ có bản C1 thay vào chính câu đó.</p>' +
      '<div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">' + FW.TOPICS.map(function (t) {
        return '<button class="flex items-center justify-between gap-2 rounded-box border border-base-300 bg-base-100 px-4 py-3 text-left transition hover:border-primary/50" data-topic="' + t.id + '"><span class="font-medium">' + esc(t.name) + '</span>' +
          '<span class="flex shrink-0 gap-1"><span class="badge badge-primary badge-soft badge-sm">' + t.n + ' từ</span><span class="badge badge-secondary badge-soft badge-sm">' + t.c1 + ' C1</span></span></button>';
      }).join('') + '</div></div>';
  }
  function egroupBtn(g) {
    return '<button class="flex items-center justify-between gap-2 rounded-box border border-base-300 bg-base-100 px-4 py-3 text-left transition hover:border-primary/50" data-egroup="' + g.id + '"><span class="font-medium">' + esc(g.name) + '</span>' +
      '<span class="flex shrink-0 gap-1"><span class="badge badge-primary badge-soft badge-sm">' + g.n + ' từ</span><span class="badge badge-secondary badge-soft badge-sm">' + g.c1 + ' C1</span></span></button>';
  }
  function emailSection() {
    if (!EW.GROUPS.length) return '';
    var n = EW.WORDS.length, n1 = EW.WORDS.filter(function (w) { return w.c1; }).length;
    return '<div><h2 class="text-lg font-semibold">Từ vựng email công việc</h2><p class="mb-3 text-sm text-base-content/65">' + n + ' từ cho email với khách hàng, nhà cung cấp, đồng nghiệp — mỗi từ nằm trong một câu dùng khung email · ' + n1 + ' từ có bản C1. Dùng được cả cho Writing Part 4.</p>' +
      '<div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">' + EW.GROUPS.map(egroupBtn).join('') + '</div></div>';
  }
  /* ---------- MỘT NHÓM TỪ EMAIL CÔNG VIỆC ---------- */
  function egroupView() {
    var g = egroupById(V.egroup) || EW.GROUPS[0], ws = EW.WORDS.filter(function (w) { return w.g === g.id; });
    return back('Trang chính', 'home') +
      '<div><p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">Từ vựng email công việc</p><h1 class="text-2xl font-bold">' + esc(g.name) + '</h1>' +
      '<p class="mt-1 text-sm text-base-content/70">' + g.n + ' từ · ' + g.c1 + ' từ có bản C1. Câu mẫu là câu công việc chung, dùng khung email — nghe → nói cả câu, rồi nói lại với từ C1.</p></div>' +
      '<div class="flex flex-wrap gap-2">' + EW.GROUPS.filter(function (x) { return x.id !== g.id; }).map(function (x) { return '<button class="btn btn-sm btn-ghost border-base-300" data-egroup="' + x.id + '">' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + ws.map(function (w) { return wordCard(w, true); }).join('') + '</div>';
  }
  /* ---------- MỘT CHỦ ĐỀ ---------- */
  function topicView() {
    var t = topicById(V.topic) || FW.TOPICS[0], ws = wordsOf('t', t.id);
    return back('Trang chính', 'home') +
      '<div><h1 class="text-2xl font-bold">' + esc(t.name) + '</h1><p class="mt-1 text-sm text-base-content/70">' + t.n + ' từ · ' + t.c1 + ' từ có bản C1. Mỗi từ học trong câu của bạn: nghe → nói cả câu, rồi nói lại câu đó với từ C1.</p></div>' +
      '<div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + ws.map(function (w) { return wordCard(w, true); }).join('') + '</div>';
  }
  function tile(label, value, sub) {
    return '<div class="min-w-0 rounded-box border border-base-300 bg-base-100 p-3 sm:p-4"><div class="truncate text-[11px] font-semibold uppercase tracking-wider text-base-content/55 sm:text-xs">' + label + '</div>' +
      '<div class="mt-1 text-base font-bold leading-tight sm:text-xl">' + value + '</div><div class="hidden text-sm text-base-content/60 sm:block">' + sub + '</div></div>';
  }
  /* trạng thái khung + hạn ôn (đến hạn thì nổi bật) */
  function stBadge(id) {
    var r = recOf(id), st = stOf(id), due = r && r.due, now = new Date();
    return '<span class="flex items-center gap-1.5"><span class="' + ST[st][0] + '">' + ST[st][1] + '</span>' +
      (due ? (FP.isDue(r, now) ? '<span class="badge badge-error badge-soft badge-sm">cần ôn</span>' : '<span class="text-xs text-base-content/50">ôn ' + dm(due) + '</span>') : '') + '</span>';
  }
  function unitCard(u) {
    var n = u.items.length, done = u.items.filter(function (it) { return stOf(it.id) === 2; }).length, pct = n ? Math.round(100 * done / n) : 0;
    return '<button class="card border border-base-300 bg-base-100 text-left transition hover:border-primary/50 hover:shadow-sm" data-unit="' + u.id + '"><div class="card-body gap-2 p-4">' +
      '<div class="flex items-start justify-between gap-2"><p class="font-semibold">' + esc(u.name) + '</p>' +
        (u.note || !n ? '<span class="badge badge-ghost badge-sm shrink-0">' + esc(u.note || 'sắp có') + '</span>' : '<span class="text-sm tabular-nums text-base-content/60">' + done + '/' + n + '</span>') + '</div>' +
      '<p class="flex gap-2 text-sm"><span class="badge badge-secondary badge-soft badge-sm shrink-0">Ngoài đời</span><span class="text-base-content/75">' + esc(u.life) + '</span></p>' +
      '<p class="flex gap-2 text-sm"><span class="badge badge-primary badge-soft badge-sm shrink-0">Thi</span><span class="text-base-content/75">' + esc(u.exam) + '</span></p>' +
      (n ? '<progress class="progress progress-success mt-1 h-1.5" value="' + pct + '" max="100"></progress>' : '') + '</div></button>';
  }

  /* ---------- MỘT NHÓM ---------- */
  function unitView() {
    var u = unitById(V.unit);
    var body = u.items.length ? u.items.map(function (it, i) {
      return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-2 p-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2"><p class="text-lg font-semibold"><span class="badge badge-primary badge-soft badge-sm mr-2 align-middle">B2</span>' + esc(it.f) + '</p>' + stBadge(it.id) + '</div>' +
        '<p class="text-sm text-base-content/55">' + esc(it.vi) + (it.src ? ' · <span class="text-base-content/45">câu của bạn ở ' + esc(/^Writing /.test(it.src) ? it.src : 'Speaking ' + it.src) + '</span>' : '') + '</p>' +
        '<div class="rounded-box bg-base-200/60 px-3 py-2"><p>' + esc(it.eg) + '</p>' + (it.ipa ? '<p class="mt-0.5 text-sm text-base-content/55">' + esc(it.ipa) + '</p>' : '') + '</div>' + shareLine(it) + wordTable(it.w || []) + gramBox(it.gr) + fillBlock(it) + c1Block(it) +
        '<div class="flex flex-wrap gap-2">' + sayBtn(it.eg, 'Nghe câu') +
          '<button class="btn btn-sm btn-primary" data-go="loop" data-i="' + i + '">' + icon('play', 'size-4') + 'Luyện khung này</button></div>' +
        '</div></div>';
    }).join('') : '<div class="rounded-box border border-dashed border-base-300 p-8 text-center text-base-content/60">' +
      (u.id === 'mine' ? 'Gặp một từ hay trong email hoặc cuộc họp? Thêm vào đây cùng một câu bạn đã nghe thấy.<br><button class="btn btn-primary btn-sm mt-3">+ Thêm từ / cụm</button>'
        : 'Nhóm này sẽ có khoảng 20–30 cụm. Bản xem trước chỉ có nội dung mẫu cho 3 nhóm đầu.') + '</div>';
    return back('Tất cả nhóm', 'home') +
      '<div><h1 class="text-2xl font-bold">' + esc(u.name) + '</h1>' +
      '<p class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-base-content/70"><span><b>Ngoài đời:</b> ' + esc(u.life) + '</span><span><b>Thi:</b> ' + esc(u.exam) + '</span></p></div>' +
      (u.id === 'wshort' ? sharedSection() : '') + (u.id === 'wemail' && EW.GROUPS.length ? '<div class="card border border-secondary/30 bg-secondary/5"><div class="card-body gap-2 p-4"><p class="font-semibold">Từ vựng email công việc · ' + EW.WORDS.length + ' từ</p><p class="text-sm text-base-content/70">Từ để điền vào các khung bên dưới, theo tình huống công việc. Mỗi khung cũng có mục <b>Từ để điền vào khung</b>.</p><div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">' + EW.GROUPS.map(egroupBtn).join('') + '</div></div></div>' : '') +
      '<div class="space-y-3">' + body + '</div>';
  }

  /* ---------- VÒNG LUYỆN 4 BƯỚC (mọi khung: dữ liệu ở data/frame-loops.js) ---------- */
  function loopView() {
    var c = cur(), it = c.it, u = c.u, n = u.items.length, wr = /^Writing /.test(it.src || '');
    var steps = '<ul class="steps steps-horizontal w-full text-xs sm:text-sm">' + STEPS.map(function (s, i) {
      return '<li class="step ' + (i <= V.step ? 'step-primary' : '') + '"><button class="' + (i === V.step ? 'font-semibold' : 'text-base-content/60') + '" data-step="' + i + '">' + s[0] + '</button></li>';
    }).join('') + '</ul>';
    var body = [stepChunks, stepBuild, stepSwap, stepFree][V.step](it, c.L);
    var nextLbl = V.li < n - 1 ? 'Xong · sang khung ' + (V.li + 2) + ' ✓' : 'Xong cả nhóm ✓';
    return back('Thoát vòng luyện', 'home') +
      '<div class="flex flex-wrap items-center justify-between gap-2"><div><p class="flex flex-wrap items-center gap-2 text-sm text-base-content/60">Khung ' + (V.li + 1) + ' / ' + n + ' · ' + esc(u.name) + stBadge(it.id) + (recOf(it.id) ? '<span class="text-xs text-base-content/50">' + recOf(it.id).attempts + ' lần chấm</span>' : '') + '</p><h1 class="text-2xl font-bold">' + esc(it.f) + '</h1>' +
        (it.src ? '<p class="text-xs text-base-content/50">Câu mẫu: ' + (wr ? 'bài mẫu của bạn ở ' + esc(it.src) : 'câu trả lời của bạn ở Speaking ' + esc(it.src)) + '</p>' : '') + '</div>' +
        '<div class="flex gap-2"><button class="btn btn-sm btn-ghost" data-jump="-1"' + (V.li === 0 ? ' disabled' : '') + ' aria-label="Khung trước">' + icon('chevLeft', 'size-4') + '</button>' +
          '<button class="btn btn-sm btn-ghost" data-jump="1"' + (V.li >= n - 1 ? ' disabled' : '') + ' aria-label="Khung sau">' + icon('chevRight', 'size-4') + '</button>' +
          '<button class="btn btn-sm ' + (AZ.ready() ? 'btn-ghost' : 'btn-warning btn-soft') + '" data-azset title="Cài đặt chấm Azure">' + icon('speaking', 'size-4') + (AZ.ready() ? 'Azure ✓' : 'Azure: chưa có key') + '</button>' +
          '<button class="btn btn-sm ' + (V.c1 ? 'btn-secondary' : 'btn-outline btn-secondary') + '" data-c1>' + icon('up', 'size-4') + 'Nâng lên C1</button></div></div>' +
      azPanel() + (V.c1 ? c1Panel(it) : '') +
      '<details class="collapse collapse-arrow border border-base-300 bg-base-100"' + (V.step === 0 ? ' open' : '') + '><summary class="collapse-title py-3 text-sm font-semibold">Từ cần học (' + it.w.length + ') & ngữ pháp · nghĩa khung: <span class="font-normal text-base-content/60">' + esc(it.vi) + '</span></summary>' +
        '<div class="collapse-content space-y-2">' + wordTable(it.w) + gramBox(it.gr) + '</div></details>' + fixPanel(it) + steps +
      '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' + body + '</div></div>' +
      '<div class="flex gap-3"><button class="btn flex-1" data-step="' + Math.max(0, V.step - 1) + '"' + (V.step === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Bước trước</button>' +
        (V.step === LAST ? '<button class="btn btn-secondary flex-1" data-jump="1">' + nextLbl + '</button>'
          : '<button class="btn btn-secondary flex-1" data-step="' + (V.step + 1) + '">Bước tiếp' + icon('chevRight', 'size-4') + '</button>') + '</div>';
  }
  function hint(t) { return '<p class="text-sm text-base-content/60">' + t + '</p>'; }
  /* ---------- chấm Azure: js/azure-speech.js thu âm, js/drill-score.js đọc điểm; ở đây chỉ vẽ ---------- */
  var AZ = window.AzureSpeech, DS = window.DrillScore;
  function clock(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function liveTxt(r) {
    return (r.long ? '● ' + clock(r.sec) + (r.max ? ' / ' + clock(r.max) : '') + ' · ' : '') +
      (r.hear ? 'Máy đang nghe: “' + esc(r.hear) + '”' : r.long ? 'Đang thu — nói xong bấm <b>Dừng &amp; chấm</b> (hết giờ máy tự chấm).' : 'Nói ngay… nói xong im lặng 1–2 giây là máy tự chấm.');
  }
  function paintLive() { var el = $('azLive'); if (el && V.rec) el.innerHTML = liveTxt(V.rec); }
  function cancelRec() { var r = V.rec; V.rec = null; if (r) r.ctl.cancel(); }
  /* Bắt đầu thu. key = chỗ đang thu (nút + dòng trạng thái) · opts {ref câu mẫu ('' = nói tự do), long, max giây} · onDone(lần nói, lần thu)
     Bấm lại đúng nút đang thu: thu liên tục → dừng & chấm; thu 1 câu → huỷ. */
  function startRec(key, opts, onDone) {
    if (V.rec) { var r0 = V.rec; if (r0.key === key) { if (r0.long) r0.ctl.stop(); else { cancelRec(); draw(); } return; } cancelRec(); }
    V.err = null;
    if (!AZ.ready()) { V.azOpen = true; V.err = { key: key, msg: 'Cần nhập key và region của Azure trước — ô ở đầu trang.' }; draw(); return; }
    if (player || synth) stopAudio();
    var tag = opts.tag || opts.ref || key, r = { key: key, long: !!opts.long, max: opts.max || 0, hear: '', sec: 0, id: cur().it.id, tag: tag };
    r.ctl = AZ.assess({ ref: opts.ref || '', long: r.long, maxMs: r.max * 1000, keepAudio: true,
      onAudio: function (url, blob) {
        r.clip = { url: url, blob: blob, s: null, t: new Date().toISOString(), ref: opts.ref || '', fresh: true };
        if (cur().it.id === r.id) addMine(tag, r.clip); keepClip(r); if (V.rec !== r) draw();
      },
      onHear: function (t) { r.hear = t; paintLive(); }, onTick: function (s) { r.sec = s; paintLive(); } });
    V.rec = r; draw();
    r.ctl.done.then(function (at) { r.at = at; keepClip(r); if (V.rec !== r) return; V.rec = null; if (at) onDone(at, r); draw(); },
      function (e) { if (V.rec !== r) return; V.rec = null; V.err = { key: key, msg: e.message }; draw(); });
  }
  function recBtn(key, attr, label) {
    var on = V.rec && V.rec.key === key;
    return '<button class="btn btn-sm ' + (on ? 'btn-neutral' : 'btn-primary') + '" ' + attr + '>' + icon('speaking', 'size-4') + (on ? (V.rec.long ? 'Dừng &amp; chấm' : 'Huỷ') : label) + '</button>';
  }
  function recLine(key, tag) {
    if (V.rec && V.rec.key === key) return '<p id="azLive" class="text-sm text-info">' + liveTxt(V.rec) + '</p>';
    return (V.err && V.err.key === key ? '<p class="text-sm text-error">' + esc(V.err.msg) + '</p>' : '') + mineBtns(key, tag);
  }
  function busy(key) { return V.rec && V.rec.key === key; }
  function badge(v) {
    var g = DS.grade(v), cl = g === 'good' ? 'badge badge-success badge-soft' : g === 'mid' ? 'badge badge-warning badge-soft' : g === 'low' ? 'badge badge-error badge-soft' : 'badge badge-ghost';
    return '<span class="' + cl + '" title="Điểm phát âm (Tổng)">' + (v == null ? '—' : Math.round(v)) + '</span>';
  }
  /* từ nói chưa tốt trong một lần nói: "Sửa: quiet 52 — âm /ə/ 30 · …" */
  function fixList(at, noFix) {
    var xs = DS.issues(at, 3); if (!xs.length) return '';
    var k = noFix ? -1 : ATS.push(at) - 1;
    return '<p class="text-sm text-warning">Sửa: ' + xs.map(function (x) {
      var w = noFix ? '<b>' + esc(x.w) + '</b>' : '<button class="link font-bold" data-fix="' + k + '|' + x.i + '" title="Bấm để luyện sửa từ này">' + esc(x.w) + '</button>';
      return w + ' ' + x.a + (x.note ? ' — ' + esc(x.note) : '');
    }).join(' · ') + '</p>';
  }
  /* Từ cần sửa của khung (đã lưu): từ Azure chấm sai trong các câu bạn nói + từ đã bấm Sửa — bấm để mở hộp Sửa từ */
  function fixPanel(it) {
    var all = FP.fixList(recOf(it.id)), open = all.filter(function (x) { return !x.ok; }), done = all.length - open.length;
    if (!all.length) return '';
    var show = open.slice(0, 14);
    return '<div class="rounded-box border border-warning/40 bg-warning/5 px-4 py-3"><div class="flex flex-wrap items-center gap-2">' +
      '<span class="text-sm font-semibold">Từ cần sửa (' + open.length + ')</span>' +
      '<span class="text-xs text-base-content/55">từ bị chấm sai trong câu bạn nói' + (done ? ' · đã sửa ' + done : '') + ' — bấm từ để luyện</span></div>' +
      (show.length ? '<div class="mt-2 flex flex-wrap gap-1.5">' + show.map(function (x) {
        var g = DS.grade(x.s), c = g === 'low' ? 'border-error/50 text-error' : g === 'mid' ? 'border-warning/60 text-warning' : 'border-base-300';
        return '<button class="btn btn-xs bg-base-100 ' + c + '" data-fixw="' + esc(x.w) + '" title="' + (x.n ? 'Đã luyện sửa ' + x.n + ' lần' : 'Chưa luyện sửa') + '">' + esc(x.w) + ' <span class="opacity-70">' + (x.s == null ? '—' : x.s) + '</span></button>';
      }).join('') + (open.length > show.length ? '<span class="self-center text-xs text-base-content/55">+' + (open.length - show.length) + ' từ</span>' : '') + '</div>'
        : '<p class="mt-1 text-sm text-success">✓ Đã sửa hết các từ bị chấm sai.</p>') + '</div>';
  }
  /* câu đã nói, tô màu từng từ theo điểm Azure: xanh ≥80 · cam 60–79 · đỏ <60 · gạch ngang = bỏ sót · xám nghiêng = đọc thừa */
  var ATS = [];   /* các lần nói đang hiện trên màn hình (vẽ lại thì làm mới) — nút từ trỏ vào đây */
  function colorWords(at, big, noFix) {
    if (!at || !at.w || !at.w.length) return '';
    var k = ATS.push(at) - 1;
    return '<p class="' + (big ? 'text-lg ' : '') + 'leading-relaxed">' + at.w.map(function (w, i) {
      if (w.e === 'Insertion') return '<span class="italic text-base-content/50" title="Đọc thừa — câu mẫu không có">' + esc(w.w) + '<sup>+</sup></span>';
      var g = w.e === 'Omission' ? 'omit' : DS.grade(w.a);
      var c = g === 'omit' ? 'text-error line-through decoration-2 opacity-70' : g === 'good' ? 'text-success' : g === 'mid' ? 'font-medium text-warning' : g === 'low' ? 'font-semibold text-error underline decoration-wavy' : 'text-base-content/60';
      var tip = g === 'omit' ? 'Chưa đọc từ này' : w.a == null ? 'Không có điểm' : 'Điểm ' + Math.round(w.a) + '/100';
      if (noFix || g === 'good' || g === 'na') return '<span class="' + c + '" title="' + tip + '">' + esc(w.w) + '</span>';
      return '<button class="cursor-pointer rounded px-0.5 hover:bg-base-300 ' + c + '" data-fix="' + k + '|' + i + '" title="' + tip + ' — bấm để luyện sửa từ này">' + esc(w.w) + '</button>';
    }).join(' ') + '</p>';
  }
  function colorKey() {
    return '<p class="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-base-content/60"><span><span class="font-semibold text-success">xanh</span> ≥80 tốt</span><span><span class="font-semibold text-warning">cam</span> 60–79 tạm</span>' +
      '<span><span class="font-semibold text-error">đỏ</span> &lt;60 cần sửa</span><span><span class="text-error line-through">gạch</span> bỏ sót</span><span><b>bấm vào từ cam/đỏ</b> để luyện sửa</span></p>';
  }
  function keepWords(at) { var r = DS.wordReport(at, cur().it.w.map(function (w) { return w[0]; })); Object.assign(V.wsc, r); return r; }
  /* Ô nhập key: hiện khi chưa có key hoặc bấm nút Azure ở đầu vòng luyện */
  function azPanel() {
    var s = AZ.settings(), ok = AZ.ready();
    if (ok && !V.azOpen) return '';
    return '<div class="card border border-info/40 bg-info/5"><div class="card-body gap-3 p-4">' +
      '<p class="text-sm"><b>Chấm phát âm bằng Azure.</b> Dùng chung key với trang Speaking; key chỉ lưu trong trình duyệt này. ' +
        (ok ? 'Đang dùng region <b>' + esc(s.region) + '</b> · chấm ' + esc(s.locale) + (s.locale === 'en-US' ? '.' : ' (không có điểm ngữ điệu — Azure chỉ chấm ngữ điệu với en-US).')
          : 'Chưa có key: tạo tài nguyên <b>Speech</b> (gói F0 miễn phí) trên Azure Portal, rồi dán <b>Key 1</b> và <b>Region</b> vào đây.') + '</p>' +
      '<div class="flex flex-wrap items-center gap-2"><input id="azKeyIn" type="password" autocomplete="off" class="input input-sm w-64" placeholder="Key" value="' + esc(s.key) + '">' +
        '<input id="azRegIn" class="input input-sm w-48" placeholder="Region, vd: southeastasia" value="' + esc(s.region) + '">' +
        '<button class="btn btn-primary btn-sm" data-azsave>Lưu</button>' + (ok ? '<button class="btn btn-ghost btn-sm" data-azset>Đóng</button>' : '') + '</div></div></div>';
  }

  function scoreRow(vals) {
    var lbl = ['Chính xác', 'Trôi chảy', 'Ngữ điệu', 'Tổng'];
    return '<div class="grid grid-cols-4 gap-2 text-center">' + vals.map(function (v, i) {
      var g = DS.grade(v), c = g === 'good' ? 'text-success' : g === 'mid' ? 'text-warning' : g === 'low' ? 'text-error' : 'text-base-content/40';
      return '<div class="rounded-box bg-base-200 py-2"><div class="text-xl font-bold ' + c + '">' + (v == null ? '—' : Math.round(v)) + '</div><div class="text-xs text-base-content/60">' + lbl[i] + '</div></div>';
    }).join('') + '</div>';
  }
  function scoreOf(at) { return scoreRow([at.s[0], at.s[1], at.s[3], at.s[4]]); }

  function bestC(id, i) { var r = recOf(id), v = r && r.best && r.best.c && r.best.c[i]; return v != null ? '<span class="badge badge-ghost badge-sm" title="Điểm tốt nhất đã lưu">tốt nhất ' + v + '</span>' : ''; }
  function stepChunks(it, L) {
    var any = Object.keys(V.cs).length;
    return hint('Bước 1 — Nghe cả câu 1 lần để nắm giai điệu (không chấm). Sau đó luyện <b>từng cụm</b>: nghe → nói → Azure chấm từng âm. Cụm nào đạt khoảng 80 thì sang cụm sau.') +
      '<div class="flex flex-wrap items-center gap-2 rounded-box bg-base-200/60 px-4 py-3"><div class="min-w-0 flex-1"><p class="text-lg">' + esc(it.eg) + '</p><p class="text-sm text-base-content/55">' + esc(it.ipa) + '</p></div>' + sayBtn(it.eg, 'Nghe cả câu') + '</div>' +
      '<ol class="space-y-2">' + L.chunks.map(function (g, i) {
        var at = V.cs[i], k = 'c' + i, more = recLine(k, g[0]) + (at && !busy(k) ? colorWords(at) + fixList(at) : '');
        return '<li class="rounded-box border border-base-300 px-3 py-2"><div class="flex flex-wrap items-center gap-2">' +
          '<span class="w-14 shrink-0 text-xs font-semibold text-base-content/55">Cụm ' + (i + 1) + '</span><span class="min-w-0 flex-1">' + esc(g[0]) + '<span class="block text-sm text-base-content/55">' + esc(g[1]) + '</span></span>' +
          sayBtn(g[0]) + recBtn(k, 'data-chunk="' + i + '"', at ? 'Nói lại' : 'Nói') + (at ? badge(at.s[4]) : bestC(it.id, i)) + '</div>' +
          (more ? '<div class="mt-1 space-y-1 pl-16">' + more + '</div>' : '') + '</li>';
      }).join('') + '</ol>' + (any ? colorKey() : '') +
      (any ? '<p class="text-sm text-base-content/65">Điểm từng từ cần học hiện trong bảng "Từ cần học" ở trên. Từ nào cam/đỏ thì bấm vào để luyện sửa riêng từ đó.</p>' : '');
  }
  /* ---------- Sửa từ: hộp nổi, mở từ từ cam/đỏ trong câu đã chấm hoặc nút "Sửa từ này" ở bảng Từ cần học ----------
     Nói lại từ ngắn đến dài: từ đơn → cụm quanh nó → cụm dài trong câu. Đạt khi chính từ đó được 80 trở lên. */
  var FIX_OK = FP.FIX_OK;
  function termIpa(t) { var ws = cur().it.w; for (var i = 0; i < ws.length; i++) if (ws[i][0].toLowerCase() === String(t).toLowerCase()) return ws[i][1]; return ''; }
  function withDrill(p) {     // có mẹo viết tay cho từ này → dùng mẹo + thang của nó
    var d = DRILLS[p.w] || DRILLS[String(p.w).toLowerCase()];
    if (d) { p.tips = d.tips; p.ipa = d.ipa; p.steps = d.ladder.map(function (l) { return [l[0], l[1]]; }); }
    return p;
  }
  function fixFromAt(at, i) {
    var p = window.DrillScore.fixPlan(at, i); if (!p) return null;
    p.ipa = termIpa(p.w) || (p.ph.length ? '/' + p.ph.map(function (x) { return x.p; }).join('') + '/' : '');
    p.steps = p.steps.map(function (t) { return [t, '']; });
    return withDrill(p);
  }
  /* từ ở bảng Từ cần học hoặc ô Từ cần sửa (không có lần nói trong tay): các bậc lấy từ câu mẫu của khung —
     từ → cụm quanh nó → cụm dài hơn; từ không có trong câu mẫu (nói ở bước 3–4) thì lấy cụm có chứa nó, không có thì chỉ từ đơn */
  function fixFromWord(term) {
    var c = cur(), D = window.DrillScore, sv = window.FrameProgress.fixOf(recOf(c.it.id), term);
    var sc = V.wsc[term] || (sv ? [sv.s, ''] : [null, '']), steps = D.phraseSteps(c.it.eg, term);
    if (steps.length < 2) { var chunk = c.L.chunks.filter(function (g) { return D.termsUsed(g[0], [term]).length; })[0]; if (chunk && chunk[0] !== steps[0]) steps.push(chunk[0]); }
    return withDrill({ w: term, a: sc[0], note: sc[1], ph: [], ipa: termIpa(term), steps: steps.map(function (t, i) { return [t, i ? '' : termIpa(term)]; }) });
  }
  function fixModal() {
    var f = V.fix; if (!f) return '';
    /* phần đầu hộp theo LẦN NÓI GẦN NHẤT trong hộp (f.last); chưa nói lần nào thì theo lần bị chấm sai trong câu */
    var lw = f.last ? DS.findWord(f.last.at, f.w) : null;
    var hd = lw ? { a: lw.e === 'Omission' ? 0 : lw.a == null ? null : Math.round(lw.a), note: DS.wordNote(lw), ph: (lw.ph || []).filter(function (p) { return p.p; }),
        lbl: 'Lần vừa nói (bậc ' + (f.last.i + 1) + '): ' }
      : { a: f.a, note: f.note, ph: f.ph || [], lbl: 'Điểm gần nhất: ' };
    var phs = hd.ph.length ? '<div class="flex flex-wrap gap-1.5">' + hd.ph.map(function (p) {
        var g = DS.grade(p.a), c = g === 'good' ? 'border-success/40 bg-success/10' : g === 'mid' ? 'border-warning/50 bg-warning/10' : 'border-error/50 bg-error/10';
        return '<span class="rounded-box border px-2 py-1 text-center text-sm ' + c + '"><b>/' + esc(p.p) + '/</b><span class="block text-xs">' + (p.a == null ? '—' : Math.round(p.a)) + '</span>' +
          (p.alt && p.a != null && p.a < 80 ? '<span class="block text-[11px] text-error">nghe như /' + esc(p.alt) + '/</span>' : '') + '</span>';
      }).join('') + '</div>' : '';
    var sv = FP.fixOf(recOf(cur().it.id), f.w);
    var rows = f.steps.map(function (s, i) {
      var at = V.ds[f.w + '|' + i], k = 'x' + i, v = at ? DS.termScore(at, f.w) : null, ok = v != null && v >= FIX_OK, old = !at && sv && sv.b[i] != null ? sv.b[i] : null;
      var more = recLine(k, f.w.toLowerCase() + '|' + i) + (at && !busy(k) ? colorWords(at, false, true) +
        (v == null ? '' : ok ? '<p class="text-sm font-semibold text-success">✓ “' + esc(f.w) + '” được ' + v + ' — đạt' + (i < f.steps.length - 1 ? ', sang bậc tiếp.' : '. Quay lại nói lại cả cụm/câu.') + '</p>'
          : '<p class="text-sm text-warning">“' + esc(f.w) + '” được ' + v + ' — cần ' + FIX_OK + '. Nghe mẫu rồi nói lại.</p>') + fixList(at, true) : '');
      return '<li class="rounded-box border px-3 py-2 ' + (ok ? 'border-success/40' : 'border-base-300') + '"><div class="flex flex-wrap items-center gap-2"><span class="w-6 text-xs text-base-content/50">' + (i + 1) + '.</span>' +
        '<span class="min-w-0 flex-1"><b>' + esc(s[0]) + '</b>' + (s[1] ? ' <span class="text-sm text-base-content/55">' + esc(s[1]) + '</span>' : '') + '</span>' +
        sayBtn(s[0]) + recBtn(k, 'data-ladder="' + i + '"', at ? 'Nói lại' : 'Nói') + (ok ? '<span class="badge badge-success badge-soft">✓ ' + v + '</span>' : old != null ? '<span class="badge badge-ghost badge-sm" title="Điểm tốt nhất của từ này ở bậc này (đã lưu)">tốt nhất ' + old + '</span>' : '') + '</div>' +
        (more ? '<div class="mt-1 space-y-1 pl-8">' + more + '</div>' : '') + '</li>';
    }).join('');
    /* lớp phủ tự vẽ (không dùng .modal của daisyUI: hộp vẽ lại sau mỗi lần chấm, hiệu ứng mở sẽ nháy) */
    return '<div class="fixed inset-0 z-50 flex items-center justify-center bg-neutral/50 p-3 sm:p-6" data-fixbg role="dialog" aria-modal="true" aria-label="Sửa từ">' +
      '<div class="max-h-[92vh] w-full max-w-2xl space-y-3 overflow-y-auto rounded-box bg-base-100 p-5 shadow-xl sm:p-6">' +
      '<div class="flex items-start justify-between gap-2"><div><p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">Sửa từ</p>' +
        '<p class="text-2xl font-bold">' + esc(f.w) + (f.ipa ? ' <span class="text-base font-normal text-base-content/55">' + esc(f.ipa) + '</span>' : '') + '</p></div>' +
        '<button class="btn btn-ghost btn-sm btn-square" data-undrill aria-label="Đóng">' + icon('x', 'size-4') + '</button></div>' +
      (sv ? '<p class="text-sm ' + (sv.ok ? 'font-semibold text-success' : 'text-base-content/65') + '">' + (sv.ok ? '✓ Đã sửa xong ngày ' + dm(sv.ok) + ' — nói lại bậc cuối để giữ phản xạ.' : (sv.n ? 'Đang sửa · đã luyện ' + sv.n + ' lần — chưa đạt bậc cuối.' : 'Bị chấm sai trong câu bạn nói · chưa luyện sửa.')) + '</p>' : '') +
      (hd.a != null || hd.note ? '<p class="text-sm">' + (hd.a != null ? hd.lbl + badge(hd.a) + ' ' : '') + (hd.note ? '<span class="' + (hd.a != null && hd.a >= FIX_OK ? 'text-success' : 'text-warning') + '">' + esc(hd.note) + '</span>' : hd.a != null && hd.a >= FIX_OK ? '<span class="text-success">tốt</span>' : '') + '</p>' : '') +
      phs + (f.tips ? '<ul class="list-disc space-y-1 pl-5 text-sm">' + f.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="text-sm font-semibold">Nghe mẫu → nói lại, từ ngắn đến dài. Đạt khi “' + esc(f.w) + '” được ' + FIX_OK + ' trở lên.</p>' +
      '<ol class="space-y-2">' + rows + '</ol>' + colorKey().replace('<b>bấm vào từ cam/đỏ</b> để luyện sửa', '') +
      '</div></div>';
  }
  /* bước 2: ghép từ cuối câu lên — lượt k = k cụm cuối, lượt cuối = cả câu */
  function buildLines(L) { var g = L.chunks.map(function (x) { return x[0]; }), out = []; for (var k = 1; k <= g.length; k++) out.push(g.slice(g.length - k).join(' ')); return out; }
  function stepBuild(it, L) {
    var lines = buildLines(L), n = lines.length, full = V.bs[n - 1];
    return hint(n > 1 ? 'Bước 2 — Các cụm đã nói chuẩn, giờ ghép <b>từ cuối câu lên</b>: lần nào cũng kết thúc đúng giọng xuống, và phần sau là phần đã thuộc. Đạt ' + DS.PASS + ' điểm thì sang lượt sau; lượt cuối là cả câu.'
        : 'Bước 2 — Câu này ngắn, chỉ có một cụm: nói cả câu liền một hơi, giọng xuống ở cuối.') +
      '<ol class="space-y-2">' + lines.map(function (t, i) {
        var on = i === V.build, done = i < V.build, at = V.bs[i], last = i === n - 1;
        var more = on ? recLine('b', t) + (at && !busy('b') ? colorWords(at) + '<p class="text-sm text-warning">Chưa đạt ' + DS.PASS + ' — nghe lại rồi nói lại. <button class="btn btn-ghost btn-xs" data-buildskip>Bỏ qua lượt này</button></p>' + fixList(at) + colorKey() : '') : mineBtns('b', t);
        return '<li class="rounded-box border px-3 py-2 ' + (on ? 'border-primary bg-primary/5' : 'border-base-300') + '"><div class="flex flex-wrap items-center gap-2">' +
          '<span class="w-14 shrink-0 text-xs font-semibold text-base-content/55">' + (last ? 'Cả câu' : 'Lượt ' + (i + 1)) + '</span>' +
          '<span class="min-w-0 flex-1 ' + (done ? 'text-base-content/60' : '') + '">' + esc(t) + '</span>' +
          (done ? (at ? badge(at.s[4]) : '<span class="badge badge-ghost badge-sm">bỏ qua</span>') : on ? sayBtn(t) + ' ' + recBtn('b', 'data-build', at ? 'Nói lại' : 'Nói') + (at ? badge(at.s[4]) : '') : '') + '</div>' +
          (more ? '<div class="mt-1 space-y-1 pl-16">' + more + '</div>' : '') + '</li>';
      }).join('') + '</ol>' +
      (V.build >= n && full ? '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">Chấm cả câu · Azure</p>' + '<div class="space-y-2 rounded-box bg-base-200/60 px-4 py-3">' + colorWords(full, true) + colorKey() + mineBtns('b', lines[n - 1]) + '</div>' + scoreOf(full) + fixList(full) : '') +
      (L.links.length ? '<div class="text-sm"><p class="font-semibold">Nối âm khi ghép</p><ul class="mt-1 space-y-0.5 text-base-content/75">' + L.links.map(function (l) { return '<li><b>' + esc(l[0]) + '</b> — ' + esc(l[1]) + '</li>'; }).join('') + '</ul></div>' : '');
  }
  function stepSwap(it, L) {
    if (!L.swaps.length) return hint('Khung này chưa có tình huống thay khung.');
    var si = V.swap % L.swaps.length, sw = L.swaps[si], res = V.sw[si], lead = frameLead(it.id);
    var tc = sw.tag === 'Aptis' ? 'badge badge-primary badge-soft badge-sm' : sw.tag === 'Công việc' ? 'badge badge-secondary badge-soft badge-sm' : 'badge badge-accent badge-soft badge-sm';
    return hint('Bước 3 — Giữ khung, điền <b>từ mới</b> vào. Câu mẫu đã ẩn. Tình huống đổi qua lại giữa công việc, đời sống và đề Aptis — cùng một khung. Dùng ít nhất 2 từ trong kho bên dưới.') +
      '<p class="rounded-box bg-base-200/60 px-4 py-3 text-lg font-semibold">' + esc(it.f) + '</p>' +
      '<div class="space-y-3 rounded-box border border-primary/40 p-4">' +
        '<div class="flex items-center justify-between gap-2"><span class="' + tc + '">' + esc(sw.tag) + '</span><span class="text-xs text-base-content/50">Tình huống ' + (si + 1) + ' / ' + L.swaps.length + '</span></div>' +
        '<p class="text-lg">' + esc(sw.q) + '</p>' +
        '<div><p class="mb-1 text-sm font-semibold">Kho từ để ghép</p>' + wordTable(sw.words, res ? res.used : null) + '</div>' +
        '<div class="flex flex-wrap gap-2">' + recBtn('sw', 'data-swrec', res ? 'Nói lại' : 'Nói câu của bạn') + '<button class="btn btn-sm" data-swap>' + icon('shuffle', 'size-4') + 'Tình huống khác</button></div>' + recLine('sw', 'sw' + si) + '</div>' +
      (res && !busy('sw') ? '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">Câu của bạn · Azure chấm</p>' +
        '<div class="space-y-2 rounded-box bg-base-200/60 px-4 py-3 text-sm"><p class="text-base-content/60">Máy nghe — từng từ tô màu theo điểm phát âm:</p>' + (colorWords(res.at, true) || '<p>“' + esc(res.at.h) + '”</p>') + colorKey() +
          '<p class="font-semibold ' + (res.frame && res.used.length >= 2 ? 'text-success' : 'text-warning') + '">' + (res.frame ? '✓ Đúng khung' : '✗ Chưa nghe thấy khung “' + esc(lead) + '”') +
            ' · dùng ' + res.used.length + '/' + sw.words.length + ' từ mới' + (res.used.length >= 2 ? '' : ' (cần ít nhất 2)') + '</p>' + scoreOf(res.at) + fixList(res.at) + '</div>' : '') +
      '<details class="text-sm"><summary class="cursor-pointer text-base-content/60">Xem một câu ví dụ (câu mẫu, không phải câu của bạn)</summary><p class="mt-1 rounded-box bg-base-200/60 px-3 py-2">' + esc(sw.heard) + '</p></details>';
  }
  /* Ảnh đề Speaking: nạp data/speaking-deck.js khi cần (file lớn, chỉ tải ở bước này) */
  var deckLoading = false;
  function deckPics(f) {
    var D = window.SPEAKING_DATA;
    if (!D) {
      if (!deckLoading) { deckLoading = true; var sc = document.createElement('script'); sc.src = 'data/speaking-deck.js'; sc.onload = function () { if (V.screen === 'loop' && V.step === LAST) draw(); }; document.head.appendChild(sc); }
      return '<div class="grid gap-3 sm:grid-cols-2"><div class="grid aspect-video place-items-center rounded-box bg-base-200 text-sm text-base-content/50">Đang tải ảnh…</div></div>';
    }
    var qd = D.DECK[f.deck].questions[f.qi];
    return '<div class="grid gap-3 sm:grid-cols-2">' + [qd.img, qd.img2].filter(Boolean).map(function (src, i) {
      return '<div class="relative overflow-hidden rounded-box border border-base-300"><img class="block aspect-video w-full object-cover" src="' + src + '" alt="Ảnh ' + (i + 1) + '"><span class="badge badge-neutral badge-sm absolute left-2 top-2">Ảnh ' + (i + 1) + '</span></div>';
    }).join('') + '</div>';
  }
  /* Bảng từ gợi ý: groups [[tên, [[từ, IPA, nghĩa, có trong bài mẫu]]]]; used = các từ máy nghe thấy trong lần nói */
  function picWords(groups, used) {
    return '<div class="grid gap-3 lg:grid-cols-2">' + groups.map(function (g) {
      return '<div><p class="mb-1 text-sm font-semibold">' + esc(g[0]) + '</p><div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + g[1].map(function (w) {
        var on = used.indexOf(w[0]) >= 0;
        return '<div class="flex items-center gap-2 px-2 py-1.5"><button class="btn btn-ghost btn-xs btn-square" data-say="' + esc(w[0]) + '" aria-label="Nghe ' + esc(w[0]) + '">' + icon('listening', 'size-3.5') + '</button>' +
          '<span class="min-w-0 flex-1 text-sm"><b>' + esc(w[0]) + '</b> <span class="text-base-content/55">' + esc(w[1]) + '</span><span class="block text-xs text-base-content/60">' + esc(w[2]) + (w[3] ? ' · <span class="text-primary">có trong bài mẫu</span>' : '') + '</span></span>' +
          (on ? '<span class="badge badge-success badge-xs">✓</span>' : '') + '</div>';
      }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  function stepFree(it, L) {
    if (!L.free.length) return hint('Khung này chưa có câu hỏi để dùng tự do.');
    var fi = V.fq % L.free.length, f = L.free[fi], res = busy('fr') ? null : V.fr[fi], wr = f.kind === 'writing';
    var groups = [[f.img ? 'Từ cho tranh · trong bài mẫu của đề' : 'Từ trong bài mẫu của đề', f.words.map(function (w) { return [w[0], w[1], w[2], 1]; })], ['Từ của khung', it.w.map(function (w) { return [w[0], w[1], w[2], 0]; })]].filter(function (g) { return g[1].length; });
    var used = res ? res.used : [], miss = res ? f.need.filter(function (id, i) { return !res.frames[i]; }) : [];
    var hintBtn = function (lv, label) { return '<button class="btn btn-sm ' + (V.hint >= lv ? 'btn-info btn-soft' : 'btn-outline border-base-300') + '" data-hint="' + lv + '">' + label + '</button>'; };
    return hint(wr ? 'Bước 4 — Đọc đề Writing thật. Nói câu trả lời thành tiếng trước (luyện phản xạ), rồi viết ra; <b>bắt buộc</b> dùng các khung bên dưới. Bí ý hay bí từ thì mở gợi ý — mở càng ít càng tốt.'
        : 'Bước 4 — ' + (f.img ? 'Nhìn tranh, ' : '') + 'trả lời câu hỏi thật trong đề (' + esc(f.time) + ') và <b>bắt buộc</b> dùng các khung bên dưới. Bí ý hay bí từ thì mở gợi ý — mở càng ít càng tốt; lần ôn sau app gợi ý ít dần.') +
      '<div class="flex flex-wrap items-center gap-2"><span class="badge badge-primary badge-soft">' + esc(f.tag) + '</span>' + (f.main ? '<span class="text-xs text-base-content/55">câu hỏi gốc của câu mẫu</span>' : '<span class="text-xs text-base-content/55">đề khác — bài mẫu của bạn cũng dùng khung này</span>') +
        (L.free.length > 1 ? '<button class="btn btn-ghost btn-xs ml-auto" data-fq>' + icon('shuffle', 'size-3.5') + 'Đề khác (' + (V.fq % L.free.length + 1) + '/' + L.free.length + ')</button>' : '') + '</div>' +
      (!wr && f.img ? deckPics(f) : '') +
      (wr ? '<div class="space-y-1 rounded-box bg-base-200/60 px-4 py-3">' + (f.scenario ? '<p class="text-sm text-base-content/70">' + esc(f.scenario) + '</p>' : '') + (f.who ? '<p class="text-xs font-semibold text-base-content/55">' + esc(f.who) + '</p>' : '') + '<p class="text-lg">' + esc(f.q) + '</p>' + (f.meta ? '<p class="text-xs text-base-content/55">' + esc(f.meta) + '</p>' : '') + '</div>'
        : '<div><p class="text-lg">' + esc(f.q) + '</p>' + (f.follow ? '<p class="text-sm text-base-content/65">Câu hỏi tiếp: ' + esc(f.follow) + '</p>' : '') + '</div>') +
      '<div class="flex flex-wrap items-center gap-2"><span class="text-sm text-base-content/60">Phải dùng:</span>' + f.need.map(function (id, i) {
        var ok = res && res.frames[i];
        return '<span class="' + (ok ? 'badge badge-success' : 'badge badge-outline border-base-300') + '">' + (ok ? '✓ ' : '') + esc(frameLead(id)) + '</span>';
      }).join('') + '</div>' +
      '<div class="space-y-3 rounded-box border border-info/30 bg-info/5 p-4"><div class="flex flex-wrap items-center gap-2"><span class="text-sm font-semibold">Cần gợi ý?</span>' +
        hintBtn(1, '1 · Gợi ý ý') + hintBtn(2, f.img ? '2 · Gợi ý từ cho tranh' : '2 · Gợi ý từ') + (V.hint ? '<button class="btn btn-ghost btn-sm" data-hint="0">Ẩn gợi ý</button>' : '') + '</div>' +
        (V.hint >= 1 ? '<p class="text-xs text-base-content/55">Thứ tự khung trong bài mẫu của bạn cho đề này:</p><ol class="space-y-1 text-sm">' + f.outline.map(function (id, i) { var x = FBY[id]; return x ? '<li><b>' + (i + 1) + '. ' + esc(x.vi) + ':</b> <span class="text-base-content/75">' + esc(x.b2) + '</span></li>' : ''; }).join('') + '</ol>' : '') +
        (V.hint >= 2 ? picWords(groups, used) : '') + '</div>' +
      '<div class="flex flex-wrap items-center gap-3">' + recBtn('fr', 'data-free', (res ? 'Nói lại' : wr ? 'Nói trước rồi viết' : 'Bắt đầu nói') + ' · ' + (wr ? clock(freeMax(f)) : esc(f.time))) + '</div>' + recLine('fr', 'fr' + fi) +
      (res ? '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">Bài nói của bạn · ' + clock(res.sec) + ' · Azure chấm</p>' +
        '<div class="space-y-2 rounded-box bg-base-200/60 px-4 py-3 text-sm"><p class="text-base-content/60">Máy nghe — từng từ tô màu theo điểm phát âm:</p>' + (colorWords(res.at, true) || '<p>“' + esc(res.at.h) + '”</p>') + colorKey() +
          '<p class="font-semibold ' + (miss.length ? 'text-warning' : 'text-success') + '">Dùng ' + (f.need.length - miss.length) + '/' + f.need.length + ' khung · ' + used.length + ' từ gợi ý' + (res.hint ? ' · có mở gợi ý mức ' + res.hint : '') + '</p>' +
          (miss.length ? '<p>Chưa nghe thấy: <b>' + miss.map(function (id) { return esc(frameLead(id)); }).join('</b>, <b>') + '</b> — nói lại và thêm khung này vào.</p>' : '') +
          scoreOf(res.at) + fixList(res.at) +
          (res.sched ? (res.sched.pass ? '<p class="font-semibold text-success">✓ Khung đang luyện <b>' + esc(frameLead(it.id)) + '</b> đạt phản xạ — ôn lại ngày ' + dm(res.sched.due) + '.</p>'
            : '<p class="text-base-content/70">Chưa tính là phản xạ (cần dùng khung <b>' + esc(frameLead(it.id)) + '</b> và điểm Tổng từ ' + FP.PASS + ') — ôn lại ngày ' + dm(res.sched.due) + '.</p>') : '') + '</div>' : '');
  }
  /* thời gian tối đa của bước 4: như đề Speaking; Writing nói ý trước khi viết — 2 phút */
  function freeMax(f) { return DS.seconds(f.time) || 120; }
  function c1Panel(it) {
    return '<div class="card border border-secondary/40 bg-secondary/5"><div class="card-body gap-3 p-5">' +
      '<div class="flex items-center justify-between"><p class="font-semibold">Nâng lên C1</p><span class="badge badge-ghost badge-sm">AI · cần đăng nhập</span></div>' +
      '<div class="grid gap-2 sm:grid-cols-2">' +
        '<div class="rounded-box bg-base-100 px-3 py-2"><p class="text-xs font-semibold text-base-content/55">Câu của bạn (B2)</p><p>' + esc(it.eg) + '</p></div>' +
        '<div class="rounded-box bg-base-100 px-3 py-2"><p class="text-xs font-semibold text-secondary">Bản C1</p><p>' + esc(it.c1eg) + '</p><div class="mt-2">' + sayBtn(it.c1eg) + '</div></div></div>' +
      '<table class="table table-sm"><thead><tr><th>Trước</th><th>Sau</th><th>Vì sao</th></tr></thead><tbody>' +
        (it.up || []).map(function (u) { return '<tr><td class="text-base-content/60 line-through">' + esc(u[0]) + '</td><td class="font-semibold text-secondary">' + esc(u[1]) + '</td><td>' + esc(u[2]) + '</td></tr>'; }).join('') +
      '</tbody></table>' +
      (it.c1w && it.c1w.length ? '<p class="text-sm font-semibold">Từ C1 cần học</p>' + wordTable(it.c1w) : '') +
      '<button class="btn btn-sm btn-secondary w-fit">+ Thêm bản C1 vào kho để luyện</button></div></div>';
  }

  /* ---------- vẽ & sự kiện ---------- */
  function draw() {
    ATS = [];
    var html = V.screen === 'unit' ? unitView() : V.screen === 'loop' ? loopView() : V.screen === 'topic' ? topicView() : V.screen === 'egroup' ? egroupView() : home();
    $('vocabApp').innerHTML = '<div class="space-y-6">' + html + '</div>' + (V.screen === 'loop' ? fixModal() : '');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || !$('vocabApp').contains(t)) return;
    if (t.hasAttribute('data-say')) { say(t.getAttribute('data-say')); return; }
    if (t.hasAttribute('data-mine')) { var ml = V.mine[t.getAttribute('data-mine')], mm = ml && ml[+t.getAttribute('data-n') || 0]; if (mm) playURL(urlOf(mm)); return; }
    if (t.hasAttribute('data-cmp')) { var mc = (V.mine[t.getAttribute('data-cmp')] || [])[0]; if (mc) say(mc.ref, function () { setTimeout(function () { playURL(urlOf(mc)); }, 400); }); return; }
    if (t.hasAttribute('data-vclear')) {
      if (!VS || !confirm('Xoá tất cả bản ghi giọng của bạn trên trình duyệt này? Không khôi phục được.')) return;
      VS.clear().then(function () { dropMine(); V.vstat = { n: 0, bytes: 0 }; draw(); }); return;
    }
    if (t.hasAttribute('data-drill')) { cancelRec(); V.fix = fixFromWord(t.getAttribute('data-drill')); draw(); return; }
    if (t.hasAttribute('data-fixw')) { cancelRec(); V.fix = fixFromWord(t.getAttribute('data-fixw')); draw(); return; }
    if (t.hasAttribute('data-fix')) { var fx = t.getAttribute('data-fix').split('|'), fat = ATS[+fx[0]]; cancelRec(); V.fix = fat ? fixFromAt(fat, +fx[1]) : null; draw(); return; }
    if (t.hasAttribute('data-hint')) { V.hint = +t.getAttribute('data-hint'); draw(); return; }
    if (t.hasAttribute('data-azset')) { V.azOpen = !V.azOpen; draw(); return; }
    if (t.hasAttribute('data-azsave')) { AZ.saveKey($('azKeyIn').value, $('azRegIn').value); V.azOpen = !AZ.ready(); V.err = null; draw(); return; }
    if (t.hasAttribute('data-chunk')) { var ci = +t.getAttribute('data-chunk'); startRec('c' + ci, { ref: cur().L.chunks[ci][0] }, function (at) { V.cs[ci] = at; save('c', at, { i: ci, words: keepWords(at) }); }); return; }
    if (t.hasAttribute('data-ladder')) { var fk = V.fix, di = +t.getAttribute('data-ladder'); if (!fk) return; startRec('x' + di, { ref: fk.steps[di][0], tag: fk.w.toLowerCase() + '|' + di }, function (at) { V.ds[fk.w + '|' + di] = at; fk.last = { at: at, i: di }; save('x', at, { w: fk.w, i: di, n: fk.steps.length, ws: DS.termScore(at, fk.w), words: keepWords(at) }); }); return; }
    if (t.hasAttribute('data-build')) {
      var bl = buildLines(cur().L), bi = V.build;
      startRec('b', { ref: bl[bi] }, function (at) { V.bs[bi] = at; save('b', at, { i: bi, n: bl.length, words: keepWords(at) }); if (at.s[4] != null && at.s[4] >= DS.PASS) V.build = Math.min(bl.length, bi + 1); }); return;
    }
    if (t.hasAttribute('data-buildskip')) { cancelRec(); V.build = Math.min(buildLines(cur().L).length, V.build + 1); draw(); return; }
    if (t.hasAttribute('data-swrec')) {
      var c3 = cur(), si = V.swap % c3.L.swaps.length, terms = c3.L.swaps[si].words.map(function (w) { return w[0]; }), lead = frameLead(c3.it.id);
      startRec('sw', { tag: 'sw' + si }, function (at) { var x = V.sw[si] = { at: at, frame: DS.hasFrame(at.h, lead), used: DS.termsUsed(at.h, terms) }; save('sw', at, { frame: x.frame, used: x.used.length }); }); return;
    }
    if (t.hasAttribute('data-free')) {
      var c4 = cur(), fi = V.fq % c4.L.free.length, f = c4.L.free[fi];
      var all = f.words.concat(c4.it.w).map(function (w) { return w[0]; }), hintLv = V.hint;
      startRec('fr', { long: true, max: freeMax(f), tag: 'fr' + fi }, function (at, r) {
        var x = V.fr[fi] = { at: at, sec: r.sec, hint: hintLv, frames: f.need.map(function (id) { return DS.hasFrame(at.h, frameLead(id)); }),
          used: DS.termsUsed(at.h, all).map(function (i) { return all[i]; }) };
        x.sched = save('fr', at, { frames: x.frames });
      }); return;
    }
    if (t.hasAttribute('data-undrill')) { cancelRec(); V.fix = null; draw(); return; }
    if (V.rec && !t.hasAttribute('data-c1')) cancelRec();     // rời chỗ đang thu → huỷ lần thu
    if (t.hasAttribute('data-unit')) { V.screen = 'unit'; V.unit = t.getAttribute('data-unit'); }
    else if (t.hasAttribute('data-topic')) { V.screen = 'topic'; V.topic = t.getAttribute('data-topic'); }
    else if (t.hasAttribute('data-egroup')) { V.screen = 'egroup'; V.egroup = t.getAttribute('data-egroup'); }
    else if (t.hasAttribute('data-next')) { var nx = FP.next(frames(), allIds(), new Date()), ff = nx && findFrame(nx.id); if (!ff) return; openLoop(ff[0], ff[1]); }
    else if (t.hasAttribute('data-go')) { V.screen = t.getAttribute('data-go'); if (V.screen === 'loop') { if (t.hasAttribute('data-i') && V.unit) openLoop(V.unit, +t.getAttribute('data-i')); else openLoop(V.lu, V.li); } }
    else if (t.hasAttribute('data-jump')) { var c = cur(), j = V.li + +t.getAttribute('data-jump'); if (j >= c.u.items.length) { V.screen = 'unit'; V.unit = c.u.id; } else openLoop(c.u.id, Math.max(0, j)); }
    else if (t.hasAttribute('data-fq')) { V.fq++; V.hint = 0; }
    else if (t.hasAttribute('data-step')) { var s = +t.getAttribute('data-step'); if (s > LAST) { V.screen = 'home'; } else V.step = s; }
    else if (t.hasAttribute('data-swap')) V.swap++;
    else if (t.hasAttribute('data-c1')) V.c1 = !V.c1;
    else return;
    draw(); window.scrollTo(0, 0);
  });

  document.addEventListener('mousedown', function (e) { if (V.fix && e.target.hasAttribute && e.target.hasAttribute('data-fixbg')) { cancelRec(); V.fix = null; draw(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && V.fix) { cancelRec(); V.fix = null; draw(); } });
  function render(st) { window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'frames', onIndex: false }); }
  Store.subscribe(render);
  Store.subscribe(function () { draw(); });
  render(Store.state());
  draw();
  if (V.screen === 'loop') loadMine(cur().it.id);
  Store.init({ seedGv: false });
})();
