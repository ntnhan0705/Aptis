/* BẢN XEM TRƯỚC — trang Frame Drills (Phản xạ khung), thay cho trang Từ vựng cũ. CHỈ giao diện, dữ liệu MẪU ở dưới.
   Chưa có logic thật: không chấm, không lưu tiến độ, không gọi AI. Điểm số hiển thị là số giả để xem bố cục.
   Mỗi cụm = 1 khung + 1 câu mẫu + các từ cần học (có phiên âm). Dùng được ở cả công việc lẫn Aptis nhờ bước Thay khung (tình huống trộn Làm / Thi).
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore;
  var icon = UI.icon, esc = UI.esc, $ = UI.$;

  /* ---------- DỮ LIỆU MẪU ---------- */
  var UNITS = [
    { id: 'email', name: 'Email với khách', work: 'Email với khách hàng', exam: 'Writing Part 4 (email trang trọng)', done: 3, items: [
      { f: "I'm writing to ___.", vi: 'Tôi viết thư này để…', eg: "I'm writing to confirm the changes to the bracket drawing.", ipa: "/aɪm ˈraɪtɪŋ tə kənˈfɜːm ðə ˈtʃeɪndʒɪz tə ðə ˈbrækɪt ˈdrɔːɪŋ/", w: [["confirm", "/kənˈfɜːm/", "xác nhận"], ["bracket", "/ˈbrækɪt/", "giá đỡ"]], gr: ["I'm writing to + V", "to + động từ nguyên mẫu để nói mục đích của email.", "I'm writing for confirm …", "I'm writing to confirm …"], st: 2 },
      { f: 'Just following up on ___.', vi: 'Tôi xin nhắc lại về…', eg: 'Just following up on my email from Monday about the sample parts.', ipa: "/dʒʌst ˈfɒləʊɪŋ ˈʌp ɒn maɪ ˈiːmeɪl frəm ˈmʌndeɪ əˈbaʊt ðə ˈsɑːmpl pɑːts/", w: [["follow up on", "/ˌfɒləʊ ˈʌp ɒn/", "nhắc lại, theo dõi tiếp"], ["sample", "/ˈsɑːmpl/", "mẫu"]], gr: ["follow up on + N / V-ing", "Đi với on khi nói về việc (follow up on sth), with khi nói về người (follow up with sb).", "Just following up my email …", "Just following up on my email …"], st: 1 },
      { f: 'Could you please ___ by ___?', vi: 'Anh/chị vui lòng … trước …', eg: 'Could you please send the updated model by Friday?', ipa: "/kʊd ju ˈpliːz ˈsend ði ʌpˈdeɪtɪd ˈmɒdl baɪ ˈfraɪdeɪ/", w: [["updated", "/ʌpˈdeɪtɪd/", "đã cập nhật"], ["by (Friday)", "/baɪ/", "trước, chậm nhất là"]], gr: ["Could you please + V … by + thời hạn", "by = chậm nhất là (hạn chót); until = kéo dài liên tục đến lúc đó.", "… send it until Friday?", "… send it by Friday?"], st: 1 },
      { f: "I'm afraid ___.", vi: 'Rất tiếc là…', eg: "I'm afraid we won't be able to meet the original deadline.", ipa: "/aɪm əˈfreɪd wi ˈwəʊnt bi ˈeɪbl tə ˈmiːt ði əˈrɪdʒənl ˈdedlaɪn/", w: [["I'm afraid", "/aɪm əˈfreɪd/", "rất tiếc là"], ["original", "/əˈrɪdʒənl/", "ban đầu"], ["deadline", "/ˈdedlaɪn/", "hạn chót"]], gr: ["I'm afraid + mệnh đề", "Báo tin không vui một cách lịch sự. Khác với be afraid of (= sợ).", "I'm afraid of we can't …", "I'm afraid we can't …"], st: 0 },
      { f: 'Please let me know if you have any questions.', vi: 'Nếu có câu hỏi, xin cứ báo tôi.', eg: 'Please let me know if you have any questions about the drawing.', ipa: "/ˈpliːz ˈlet mi ˈnəʊ ɪf ju hæv ˈeni ˈkwestʃənz əˈbaʊt ðə ˈdrɔːɪŋ/", w: [["let me know", "/ˌlet mi ˈnəʊ/", "báo cho tôi biết"]], gr: ["let me know + if / when …", "let + tân ngữ + động từ nguyên mẫu (không có to). any + danh từ số nhiều trong câu điều kiện.", "let me to know … any question", "let me know … any questions"], st: 0 }
    ] },
    { id: 'meet', name: 'Họp online', work: 'Họp online với đồng nghiệp, khách', exam: 'Speaking Part 4 (nêu ý kiến, kinh nghiệm)', done: 2, items: [
      { f: 'From my perspective, ___.', vi: 'Theo góc nhìn của tôi…', eg: 'From my perspective, the second option is easier to produce.', ipa: "/frəm maɪ pəˈspektɪv | ðə ˈsekənd ˈɒpʃn ɪz ˈiːziə tə prəˈdjuːs/", w: [["perspective", "/pəˈspektɪv/", "góc nhìn"], ["option", "/ˈɒpʃn/", "phương án"]], gr: ["From my perspective, + mệnh đề", "Cụm mở đầu, theo sau là dấu phẩy. Giới từ là from.", "In my perspective, …", "From my perspective, …"], st: 2 },
      { f: 'I see your point, but ___.', vi: 'Tôi hiểu ý anh/chị, nhưng…', eg: 'I see your point, but the cost would almost double.', ipa: "/aɪ ˈsiː jɔː ˈpɔɪnt | bət ðə ˈkɒst wʊd ˈɔːlməʊst ˈdʌbl/", w: [["point", "/pɔɪnt/", "ý, luận điểm"], ["double", "/ˈdʌbl/", "tăng gấp đôi"]], gr: ["I see your point, but + mệnh đề", "would + V để nói kết quả giả định (nếu làm theo cách đó).", "I see your point but I'm not agree.", "I see your point, but I don't agree."], st: 1 },
      { f: "We've run into an issue with ___.", vi: 'Chúng tôi gặp vấn đề với…', eg: "We've run into an issue with the assembly of the cover.", ipa: "/wiːv ˈrʌn ˈɪntu ən ˈɪʃuː wɪð ði əˈsembli əv ðə ˈkʌvə/", w: [["run into", "/ˌrʌn ˈɪntuː/", "gặp phải"], ["issue", "/ˈɪʃuː/", "vấn đề"], ["assembly", "/əˈsembli/", "lắp ráp"]], gr: ["have + V3 (hiện tại hoàn thành)", "Dùng hiện tại hoàn thành vì vấn đề vẫn còn ảnh hưởng bây giờ. Có mốc quá khứ (yesterday) thì dùng quá khứ đơn: ran into.", "We've run into an issue yesterday.", "We ran into an issue yesterday."], st: 0 },
      { f: "I'll look into it and get back to you.", vi: 'Tôi sẽ kiểm tra và phản hồi lại.', eg: "I'll look into it and get back to you by tomorrow.", ipa: "/aɪl ˈlʊk ˈɪntu ɪt ən ɡet ˈbæk tə ju baɪ təˈmɒrəʊ/", w: [["look into", "/ˌlʊk ˈɪntuː/", "xem xét, kiểm tra"], ["get back to", "/ˌɡet ˈbæk tə/", "phản hồi lại"]], gr: ["look into + O (không tách)", "look into là cụm động từ không tách: tân ngữ luôn đứng sau into. get back to + người.", "I'll look it into.", "I'll look into it."], st: 0 },
      { f: "We're on track to ___.", vi: 'Chúng tôi đang đúng tiến độ để…', eg: "We're on track to release the drawings next week.", ipa: "/wɪər ɒn ˈtræk tə rɪˈliːs ðə ˈdrɔːɪŋz nekst ˈwiːk/", w: [["on track", "/ɒn ˈtræk/", "đúng tiến độ"], ["release", "/rɪˈliːs/", "phát hành"]], gr: ["be on track to + V", "to + động từ nguyên mẫu, không dùng V-ing.", "We're on track to releasing …", "We're on track to release …"], st: 0 }
    ] },
    { id: 'review', name: 'Review bản vẽ', work: 'Review bản vẽ, so sánh phương án', exam: 'Speaking Part 2–3 (tả ảnh, so sánh 2 ảnh)', done: 1, items: [
      { f: 'What stands out to me is ___.', vi: 'Điều tôi chú ý nhất là…', eg: 'What stands out to me is the tolerance on this hole.', ipa: "/wɒt ˈstændz ˈaʊt tə mi ɪz ðə ˈtɒlərəns ɒn ðɪs ˈhəʊl/", w: [["stand out", "/ˌstænd ˈaʊt/", "nổi bật"], ["tolerance", "/ˈtɒlərəns/", "dung sai"]], gr: ["What + V(s) + is + N (câu chẻ)", "Câu chẻ để nhấn mạnh ý chính. What làm chủ ngữ số ít nên động từ thêm -s.", "What stand out to me is …", "What stands out to me is …"], st: 2 },
      { f: '___, whereas ___.', vi: '…, trong khi đó…', eg: 'Rev B is easier to machine, whereas Rev A is lighter.', ipa: "/ˈrev ˈbiː ɪz ˈiːziə tə məˈʃiːn | weərˈæz ˈrev ˈeɪ ɪz ˈlaɪtə/", w: [["whereas", "/weərˈæz/", "trong khi đó"], ["machine (v)", "/məˈʃiːn/", "gia công"]], gr: ["A …, whereas B …", "whereas nối hai mệnh đề đối lập, thường đặt giữa câu sau dấu phẩy. So sánh hơn của easy là easier (không thêm more).", "… more easier to machine", "… easier to machine"], st: 1 },
      { f: "It's a trade-off between ___ and ___.", vi: 'Phải đánh đổi giữa … và …', eg: "It's a trade-off between cost and strength, so I'd suggest keeping the current design.", ipa: "/ɪts ə ˈtreɪd ɒf bɪˈtwiːn ˈkɒst ən ˈstreŋθ | səʊ aɪd səˈdʒest ˈkiːpɪŋ ðə ˈkʌrənt dɪˈzaɪn/", w: [["I'd","/aɪd/","= I would (tôi sẽ / tôi muốn)"],["trade-off", "/ˈtreɪd ɒf/", "sự đánh đổi"], ["strength", "/streŋθ/", "độ bền"], ["suggest", "/səˈdʒest/", "đề nghị"], ["current", "/ˈkʌrənt/", "hiện tại"]], gr: ["trade-off between A and B · suggest + V-ing", "suggest đi với V-ing (hoặc suggest that + mệnh đề), KHÔNG đi với to + V.", "I'd suggest to keep …", "I'd suggest keeping …"], st: 0 },
      { f: "I'd suggest ___-ing.", vi: 'Tôi đề nghị…', eg: "I'd suggest adding a chamfer here to make assembly easier.", ipa: "/aɪd səˈdʒest ˈædɪŋ ə ˈtʃæmfə ˈhɪə tə meɪk əˈsembli ˈiːziə/", w: [["I'd","/aɪd/","= I would (tôi sẽ / tôi muốn)"],["chamfer", "/ˈtʃæmfə/", "vát mép"], ["assembly", "/əˈsembli/", "lắp ráp"]], gr: ["suggest + V-ing · make + O + tính từ", "to make = để (mục đích). make + tân ngữ + tính từ: make assembly easier.", "… to make assembly more easy", "… to make assembly easier"], st: 0 },
      { f: 'Could you clarify ___?', vi: 'Anh/chị làm rõ giúp…', eg: 'Could you clarify which surface this note refers to?', ipa: "/kʊd ju ˈklærəfaɪ wɪtʃ ˈsɜːfɪs ðɪs ˈnəʊt rɪˈfɜːz tuː/", w: [["clarify", "/ˈklærəfaɪ/", "làm rõ"], ["surface", "/ˈsɜːfɪs/", "bề mặt"], ["refer to", "/rɪˈfɜː tə/", "nói đến"]], gr: ["Could you clarify + câu hỏi gián tiếp", "Câu hỏi nằm trong câu khác thì KHÔNG đảo trợ động từ: giữ trật tự chủ ngữ + động từ.", "… which surface does this note refer to?", "… which surface this note refers to?"], st: 0 }
    ] },
    { id: 'report', name: 'Báo cáo tiến độ & sự cố', work: 'Báo tiến độ, báo lỗi cho sếp và khách', exam: 'Speaking Part 4 · Writing Part 3', done: 0, items: [] },
    { id: 'self', name: 'Nói về bản thân', work: 'Small talk đầu cuộc họp, giới thiệu bản thân', exam: 'Speaking Part 1 · Writing Part 1–2', done: 0, items: [] },
    { id: 'aptis', name: 'Từ trong đề Aptis', work: 'Các cụm hay gặp trong đề', exam: '184 từ cũ, chuyển sang dạng mới', done: 0, items: [], note: 'Chuyển từ trang cũ' },
    { id: 'mine', name: 'Từ của tôi', work: 'Từ, cụm bạn tự thêm khi gặp ở công việc', exam: 'Dùng được cho mọi phần thi', done: 0, items: [], note: 'Bạn tự thêm' }
  ];
  /* Ví dụ cho vòng luyện: 1 câu công việc */
  var LOOP = {
    unit: 'review', idx: 2,
    sentence: "It's a trade-off between cost and strength, so I'd suggest keeping the current design.",
    ipa: '/ɪts ə ˈtreɪd ɒf bɪˈtwiːn ˈkɒst ən ˈstreŋθ | səʊ aɪd səˈdʒest ˈkiːpɪŋ ðə ˈkʌrənt dɪˈzaɪn/',
    groups: [["It's a trade-off between cost and strength,", 84, '', '/ɪts ə ˈtreɪd ɒf bɪˈtwiːn ˈkɒst ən ˈstreŋθ/'],
             ["so I'd suggest keeping", 62, "I'd: mất âm /d/ — máy nghe thành \"so I suggest\"", '/səʊ aɪd səˈdʒest ˈkiːpɪŋ/'],
             ['the current design.', 90, '', '/ðə ˈkʌrənt dɪˈzaɪn/']],
    links: [['trade‿off', 'nối /d/ sang /ɒ/'], ['suggest‿keeping', '/t/ gần như nuốt mất'], ['current‿design', '/t/ rơi, nghe như "curren design"']],
    frame: "It's a trade-off between ___ and ___, so I'd suggest ___.",
    swaps: [
      { tag: 'Công việc', q: 'Giá đỡ bằng thép hay nhôm?', words: [['weight', '/weɪt/', 'trọng lượng'], ['durability', '/ˌdjʊərəˈbɪləti/', 'độ bền lâu'], ['aluminium', '/ˌæljəˈmɪniəm/', 'nhôm']],
        heard: "It's a trade-off between weight and durability, so I'd suggest using aluminium.", used: [0, 1, 2] },
      { tag: 'Aptis', q: 'Sống ở thành phố hay ở quê?', words: [['convenience', '/kənˈviːniəns/', 'sự tiện lợi'], ['peace and quiet', '/ˌpiːs ən ˈkwaɪət/', 'sự yên tĩnh'], ['commute', '/kəˈmjuːt/', 'đi lại (đi làm)']],
        heard: "It's a trade-off between convenience and peace and quiet, so I'd suggest living in the suburbs.", used: [0, 1] },
      { tag: 'Công việc', q: 'Gia công CNC hay đúc khuôn?', words: [['lead time', '/ˈliːd taɪm/', 'thời gian chờ hàng'], ['tooling cost', '/ˈtuːlɪŋ kɒst/', 'chi phí khuôn'], ['volume', '/ˈvɒljuːm/', 'sản lượng']],
        heard: "It's a trade-off between lead time and tooling cost, so I'd suggest CNC machining for small volumes.", used: [0, 1, 2] }
    ],
    /* Ảnh + câu hỏi THẬT: Speaking Đề 1, Part 3 (data/speaking-deck.js). Từ gợi ý lấy từ bài mẫu của đề (deck: true) + vài từ so sánh chung. */
    free: { tag: 'Speaking Part 3 · Đề 1', deck: 0, qi: 6, q: 'Describe the two pictures.', follow: 'What are the differences between living in these two places?',
      need: ['whereas', "it's a trade-off between", 'what stands out to me is'],
      outline: [['Điểm chung', 'Both pictures show …'], ['Tranh 1 ↔ tranh 2', 'In the first picture, …, whereas in the second one, …'],
                ['Cảm nhận', 'The first one looks …, while the second seems …'], ['Bạn chọn gì, vì sao', "It's a trade-off between … and …, so personally I'd prefer …"]],
      groups: [
        ['Tranh 1 · khu yên tĩnh', [['a quiet area', '/ə ˈkwaɪət ˈeəriə/', 'khu yên tĩnh', 1], ['houses and trees', '/ˈhaʊzɪz ən ˈtriːz/', 'nhà và cây xanh', 1], ['peaceful', '/ˈpiːsfl/', 'yên bình', 1], ['calm', '/kɑːm/', 'tĩnh lặng', 1]]],
        ['Tranh 2 · trung tâm thành phố', [['the city centre', '/ðə ˈsɪti ˈsentə/', 'trung tâm thành phố', 1], ['tall buildings', '/ˌtɔːl ˈbɪldɪŋz/', 'nhà cao tầng', 1], ['crowded', '/ˈkraʊdɪd/', 'đông đúc', 1], ['noisy', '/ˈnɔɪzi/', 'ồn ào', 1], ['motorbikes', '/ˈməʊtəbaɪks/', 'xe máy', 0]]],
        ['So sánh & lý do', [['fresh air', '/ˌfreʃ ˈeə/', 'không khí trong lành', 1], ['traffic', '/ˈtræfɪk/', 'xe cộ, giao thông', 1], ['convenient', '/kənˈviːniənt/', 'tiện lợi', 0], ['fast-paced', '/ˌfɑːst ˈpeɪst/', 'nhịp sống nhanh', 0]]]
      ],
      used: ['a quiet area', 'houses and trees', 'the city centre', 'crowded', 'convenient'] },
    b2: 'This design is cheaper but weaker, so I think we should keep the old one.',
    c1: "It's a trade-off between cost and strength, so I'd suggest keeping the current design.",
    ups: [['cheaper but weaker', "a trade-off between cost and strength", 'Gói 2 tính từ thành 1 cụm danh từ — gọn và chuyên nghiệp hơn'],
          ['I think we should', "I'd suggest + V-ing", 'Đề xuất lịch sự, hợp khi nói với khách'],
          ['the old one', 'the current design', 'Từ chính xác hơn']]
  };
  /* Sửa một từ yếu: mẹo + thang từ ngắn đến dài, BẬC CUỐI LUÔN LÀ CỤM TRONG CÂU */
  var DRILLS = {
    "I'd": { word: "I'd", ipa: '/aɪd/', tips: ["Nói \"I\" /aɪ/ rồi chạm đầu lưỡi vào lợi sau răng trên để ra /d/ — chỉ chạm nhẹ, không thêm nguyên âm (đừng thành \"ai-đơ\").",
             "Trước phụ âm (I'd suggest, I'd like) âm /d/ rất ngắn nhưng phải có: nếu bỏ, câu thành \"I suggest\" — nghĩa khác (thẳng thừng hơn).",
             "So sánh: I suggest /aɪ səˈdʒest/ ↔ I'd suggest /aɪd səˈdʒest/ — khác nhau đúng một âm /d/."],
      ladder: [["I'd", '/aɪd/'], ["I'd suggest", '/aɪd səˈdʒest/'], ["so I'd suggest keeping", '/səʊ aɪd səˈdʒest ˈkiːpɪŋ/']] },
    strength: { word: 'strength', ipa: '/streŋθ/', tips: ['Kết thúc bằng /ŋθ/: nói "streng" rồi đưa đầu lưỡi ra giữa hai hàm răng và thổi hơi — không bật /t/.',
             'Kiểm tra: đặt ngón tay trước miệng, /θ/ phải có luồng hơi đều, không có tiếng "bụp" như /t/.'],
      ladder: [['strength', '/streŋθ/'], ['cost and strength', '/ˈkɒst ən ˈstreŋθ/'], ["It's a trade-off between cost and strength,", '/ɪts ə ˈtreɪd ɒf bɪˈtwiːn ˈkɒst ən ˈstreŋθ/']] }
  };
  var STEPS = [['Nói từng cụm', 'listening'], ['Ghép cả câu', 'redo'], ['Thay khung', 'shuffle'], ['Dùng tự do', 'speaking']];
  var LAST = STEPS.length - 1;
  var ST = [['badge badge-ghost badge-sm', 'chưa luyện'], ['badge badge-warning badge-soft badge-sm', 'nói theo được'], ['badge badge-success badge-soft badge-sm', 'phản xạ']];

  var V = { screen: 'home', unit: null, step: 0, build: 0, c1: false, swap: 0, wsc: {}, drill: null, hint: 0, said: false };
  /* Điểm từng từ LẤY TỪ LẦN NÓI CỤM / CẢ CÂU (Azure chấm câu trả về điểm từng từ) — không bắt nói từ đơn.
     Bản xem trước: điểm mẫu sau khi nói các cụm ở bước 1. */
  var WORD_MOCK = { "I'd": [58, 'mất âm /d/ cuối — máy nghe thành "I"'], 'trade-off': [90, ''], strength: [64, '/θ/ cuối đọc thành /t/'], suggest: [86, ''], current: [92, ''] };
  // Mở thẳng một màn hình để xem nhanh: ?screen=loop&step=2&c1=1  hoặc  ?screen=unit&unit=review
  (function () { var q = new URLSearchParams(location.search);
    if (q.get('screen')) V.screen = q.get('screen'); if (q.get('unit')) V.unit = q.get('unit');
    if (q.get('step')) V.step = +q.get('step') || 0; if (q.get('c1')) V.c1 = true; if (q.get('build')) V.build = +q.get('build') || 0; if (q.get('said')) { V.wsc = WORD_MOCK; V.said = true; } if (q.get('hint')) V.hint = +q.get('hint') || 0; if (q.get('drill')) V.drill = q.get('drill'); if (V.screen === 'unit' && !V.unit) V.unit = 'review'; })();

  /* ---------- đọc to (giọng trình duyệt) ---------- */
  var synth = window.speechSynthesis || null;
  function say(t) { if (!synth) return; synth.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.9; synth.speak(u); }
  function sayBtn(t, label) { return '<button class="btn btn-sm" data-say="' + esc(t) + '">' + icon('listening', 'size-4') + (label || 'Nghe') + '</button>'; }
  function unitById(id) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; return null; }
  function mock() { return '<div role="alert" class="alert alert-warning alert-soft text-sm">' + icon('alert', 'size-4') + '<span><b>Bản xem trước giao diện.</b> Dữ liệu và điểm số là mẫu, chưa chấm và chưa lưu thật. Trang Từ vựng cũ vẫn chạy bình thường.</span></div>'; }
  function back(label, act) { return '<button class="btn btn-ghost btn-sm -ml-2 w-fit" data-go="' + act + '">' + icon('back', 'size-4') + label + '</button>'; }

  /* Bảng từ cần học: từ · phiên âm · nghĩa · nút nghe. hit = các chỉ số từ đã dùng (bước Thay khung) */
  function wordTable(ws, hit) {
    return '<div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + ws.map(function (w, i) {
      var used = hit && hit.indexOf(i) >= 0, sc = V.wsc[w[0]];
      return '<div class="px-3 py-1.5"><div class="flex flex-wrap items-center gap-x-3 gap-y-1">' +
        '<button class="btn btn-ghost btn-xs btn-square" data-say="' + esc(w[0].replace(/ \(.*\)$/, '')) + '" aria-label="Nghe ' + esc(w[0]) + '">' + icon('listening', 'size-3.5') + '</button>' +
        '<span class="min-w-0 flex-1"><b>' + esc(w[0]) + '</b> <span class="text-sm text-base-content/55">' + esc(w[1]) + '</span></span>' +
        '<span class="text-sm text-base-content/65">' + esc(w[2]) + '</span>' + wordScore(w[0]) +
        (sc && sc[0] < 80 && DRILLS[w[0]] ? '<button class="btn btn-warning btn-soft btn-xs" data-drill="' + esc(w[0]) + '">' + icon('redo', 'size-3.5') + 'Sửa từ này</button>' : '') +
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
  function wordScore(en) {
    var sc = V.wsc[en]; if (!sc) return '';
    return '<span class="' + (sc[0] >= 80 ? 'badge badge-success badge-soft badge-sm' : 'badge badge-warning badge-soft badge-sm') + '" title="Điểm của từ này khi bạn nói trong câu">' + sc[0] + '</span>';
  }

  /* ---------- TRANG CHÍNH ---------- */
  function home() {
    var total = 0, refl = 0;
    UNITS.forEach(function (u) { u.items.forEach(function (it) { total++; if (it.st === 2) refl++; }); });
    return '<div class="flex items-start gap-4">' +
        '<span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-base-300 bg-base-100 text-primary">' + icon('vocab', 'size-6') + '</span>' +
        '<div><p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">Phản xạ khung · Frame Drills</p>' +
        '<h1 class="text-3xl font-bold tracking-tight">Frame Drills</h1>' +
        '<p class="mt-1 text-base-content/65">Luyện khung câu đến mức nói ra không cần nghĩ — dùng được khi <b>thi Aptis</b> và khi <b>làm việc</b> với đồng nghiệp, khách hàng.</p></div></div>' +
      mock() +
      '<div class="grid grid-cols-3 gap-3">' +
        tile('Cụm đã phản xạ', refl + ' / ' + total, 'nói ra được không nhìn chữ') +
        tile('Cần ôn hôm nay', '4 cụm', 'chỉ ôn bước Thay khung + Dùng tự do') +
        tile('Âm hay sai', '/θ/ · âm cuối /t/', 'lấy từ lịch sử chấm Azure') + '</div>' +
      '<div class="card border border-primary/30 bg-base-100"><div class="card-body gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">' +
        '<div><p class="text-xs font-semibold uppercase tracking-wider text-primary">Hôm nay · khoảng 20 phút</p>' +
          '<p class="text-lg font-semibold">4 cụm cần ôn + 2 cụm mới (Review bản vẽ)</p>' +
          '<p class="text-sm text-base-content/65">Mỗi cụm đi 4 bước: Nói từng cụm → Ghép cả câu → Thay khung → Dùng tự do.</p></div>' +
        '<button class="btn btn-primary shrink-0" data-go="loop">' + icon('play', 'size-4') + 'Bắt đầu vòng luyện</button></div></div>' +
      '<div><h2 class="mb-3 text-lg font-semibold">Nhóm theo tình huống</h2><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">' +
        UNITS.map(unitCard).join('') + '</div></div>';
  }
  function tile(label, value, sub) {
    return '<div class="min-w-0 rounded-box border border-base-300 bg-base-100 p-3 sm:p-4"><div class="truncate text-[11px] font-semibold uppercase tracking-wider text-base-content/55 sm:text-xs">' + label + '</div>' +
      '<div class="mt-1 text-base font-bold leading-tight sm:text-xl">' + value + '</div><div class="hidden text-sm text-base-content/60 sm:block">' + sub + '</div></div>';
  }
  function unitCard(u) {
    var n = u.items.length, pct = n ? Math.round(100 * u.done / n) : 0;
    return '<button class="card border border-base-300 bg-base-100 text-left transition hover:border-primary/50 hover:shadow-sm" data-unit="' + u.id + '"><div class="card-body gap-2 p-4">' +
      '<div class="flex items-start justify-between gap-2"><p class="font-semibold">' + esc(u.name) + '</p>' +
        (u.note || !n ? '<span class="badge badge-ghost badge-sm shrink-0">' + esc(u.note || 'sắp có') + '</span>' : '<span class="text-sm tabular-nums text-base-content/60">' + u.done + '/' + n + '</span>') + '</div>' +
      '<p class="flex gap-2 text-sm"><span class="badge badge-secondary badge-soft badge-sm shrink-0">Làm</span><span class="text-base-content/75">' + esc(u.work) + '</span></p>' +
      '<p class="flex gap-2 text-sm"><span class="badge badge-primary badge-soft badge-sm shrink-0">Thi</span><span class="text-base-content/75">' + esc(u.exam) + '</span></p>' +
      (n ? '<progress class="progress progress-success mt-1 h-1.5" value="' + pct + '" max="100"></progress>' : '') + '</div></button>';
  }

  /* ---------- MỘT NHÓM ---------- */
  function unitView() {
    var u = unitById(V.unit);
    var body = u.items.length ? u.items.map(function (it, i) {
      return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-2 p-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2"><p class="text-lg font-semibold">' + esc(it.f) + '</p><span class="' + ST[it.st][0] + '">' + ST[it.st][1] + '</span></div>' +
        '<p class="text-sm text-base-content/55">' + esc(it.vi) + '</p>' +
        '<div class="rounded-box bg-base-200/60 px-3 py-2"><p>' + esc(it.eg) + '</p>' + (it.ipa ? '<p class="mt-0.5 text-sm text-base-content/55">' + esc(it.ipa) + '</p>' : '') + '</div>' + wordTable(it.w || []) + gramBox(it.gr) +
        '<div class="flex flex-wrap gap-2">' + sayBtn(it.eg, 'Nghe câu') +
          '<button class="btn btn-sm btn-primary" data-go="loop" data-i="' + i + '">' + icon('play', 'size-4') + 'Luyện cụm này</button></div>' +
        '</div></div>';
    }).join('') : '<div class="rounded-box border border-dashed border-base-300 p-8 text-center text-base-content/60">' +
      (u.id === 'mine' ? 'Gặp một từ hay trong email hoặc cuộc họp? Thêm vào đây cùng một câu bạn đã nghe thấy.<br><button class="btn btn-primary btn-sm mt-3">+ Thêm từ / cụm</button>'
        : 'Nhóm này sẽ có khoảng 20–30 cụm. Bản xem trước chỉ có nội dung mẫu cho 3 nhóm đầu.') + '</div>';
    return back('Tất cả nhóm', 'home') +
      '<div><h1 class="text-2xl font-bold">' + esc(u.name) + '</h1>' +
      '<p class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-base-content/70"><span><b>Làm:</b> ' + esc(u.work) + '</span><span><b>Thi:</b> ' + esc(u.exam) + '</span></p></div>' +
      '<div class="space-y-3">' + body + '</div>';
  }

  /* ---------- VÒNG LUYỆN 4 BƯỚC ---------- */
  function loopView() {
    var it = unitById(LOOP.unit).items[LOOP.idx];
    var steps = '<ul class="steps steps-horizontal w-full text-xs sm:text-sm">' + STEPS.map(function (s, i) {
      return '<li class="step ' + (i <= V.step ? 'step-primary' : '') + '"><button class="' + (i === V.step ? 'font-semibold' : 'text-base-content/60') + '" data-step="' + i + '">' + s[0] + '</button></li>';
    }).join('') + '</ul>';
    var body = [stepChunks, stepBuild, stepSwap, stepFree][V.step](it);
    return back('Thoát vòng luyện', 'home') +
      '<div class="flex flex-wrap items-center justify-between gap-2"><div><p class="text-sm text-base-content/60">Cụm 1 / 6 · Review bản vẽ</p><h1 class="text-2xl font-bold">' + esc(it.f) + '</h1></div>' +
        '<button class="btn btn-sm ' + (V.c1 ? 'btn-secondary' : 'btn-outline btn-secondary') + '" data-c1>' + icon('up', 'size-4') + 'Nâng lên C1</button></div>' +
      (V.c1 ? c1Panel() : '') +
      '<details class="collapse collapse-arrow border border-base-300 bg-base-100"' + (V.step === 0 ? ' open' : '') + '><summary class="collapse-title py-3 text-sm font-semibold">Từ cần học (' + it.w.length + ') & ngữ pháp · nghĩa khung: <span class="font-normal text-base-content/60">' + esc(it.vi) + '</span></summary>' +
        '<div class="collapse-content space-y-2">' + wordTable(it.w) + gramBox(it.gr) + '</div></details>' + steps +
      '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' + body + '</div></div>' +
      '<div class="flex gap-3"><button class="btn flex-1" data-step="' + Math.max(0, V.step - 1) + '"' + (V.step === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Bước trước</button>' +
        '<button class="btn btn-secondary flex-1" data-step="' + (V.step + 1) + '">' + (V.step === LAST ? 'Xong cụm này ✓' : 'Bước tiếp' + icon('chevRight', 'size-4')) + '</button></div>';
  }
  function hint(t) { return '<p class="text-sm text-base-content/60">' + t + '</p>'; }
  function scoreRow(vals) {
    var lbl = ['Chính xác', 'Trôi chảy', 'Ngữ điệu', 'Tổng'];
    return '<div class="grid grid-cols-4 gap-2 text-center">' + vals.map(function (v, i) {
      var c = v >= 80 ? 'text-success' : v >= 60 ? 'text-warning' : 'text-error';
      return '<div class="rounded-box bg-base-200 py-2"><div class="text-xl font-bold ' + c + '">' + v + '</div><div class="text-xs text-base-content/60">' + lbl[i] + '</div></div>';
    }).join('') + '</div>';
  }
  function micBtn(label) { return '<button class="btn btn-primary btn-sm">' + icon('speaking', 'size-4') + (label || 'Thu âm & chấm') + '</button>'; }

  function stepChunks() {
    return hint('Bước 1 — Nghe cả câu 1 lần để nắm giai điệu (không chấm). Sau đó luyện <b>từng cụm</b>: nghe → nói → Azure chấm từng âm. Cụm nào đạt khoảng 80 thì sang cụm sau.') +
      '<div class="flex flex-wrap items-center gap-2 rounded-box bg-base-200/60 px-4 py-3"><div class="min-w-0 flex-1"><p class="text-lg">' + esc(LOOP.sentence) + '</p><p class="text-sm text-base-content/55">' + esc(LOOP.ipa) + '</p></div>' + sayBtn(LOOP.sentence, 'Nghe cả câu') + '<button class="btn btn-sm btn-ghost border border-base-300">0.8×</button></div>' +
      '<ol class="space-y-2">' + LOOP.groups.map(function (g, i) {
        var c = g[1] >= 80 ? 'badge badge-success badge-soft' : 'badge badge-warning badge-soft';
        return '<li class="rounded-box border border-base-300 px-3 py-2"><div class="flex flex-wrap items-center gap-2">' +
          '<span class="w-14 shrink-0 text-xs font-semibold text-base-content/55">Cụm ' + (i + 1) + '</span><span class="min-w-0 flex-1">' + esc(g[0]) + '<span class="block text-sm text-base-content/55">' + esc(g[3]) + '</span></span>' +
          sayBtn(g[0]) + '<button class="btn btn-primary btn-sm" data-chunk>' + icon('speaking', 'size-4') + 'Nói</button>' + (V.wsc["I'd"] ? '<span class="' + c + '">' + g[1] + '</span>' : '') + '</div>' +
          (g[2] && V.wsc["I'd"] ? '<p class="mt-1 pl-16 text-sm text-warning">Sửa: ' + esc(g[2]) + '</p>' : '') + '</li>';
      }).join('') + '</ol>' + (V.drill ? drillBox() : V.wsc["I'd"] ? '<p class="text-sm text-base-content/65">Từ điểm thấp hiện nút <b>Sửa từ này</b> trong bảng "Từ cần học" ở trên.</p>' : '') +
      '<p class="text-xs text-base-content/50">Điểm trong bản xem trước là số mẫu.</p>';
  }
  /* Luyện riêng một âm khó (hiện khi chấm thấy lỗi): mẹo + thang từ ngắn đến dài, mỗi bậc có phiên âm */
  function drillBox() {
    var d = DRILLS[V.drill];
    return '<div id="drillBox" class="rounded-box border border-warning/50 bg-warning/5 p-4"><div class="flex items-center justify-between gap-2"><p class="font-semibold">Sửa từ: <span class="text-lg">' + esc(d.word) + '</span> <span class="text-base-content/60">' + esc(d.ipa) + '</span></p>' +
      '<button class="btn btn-ghost btn-xs" data-undrill>' + icon('x', 'size-3.5') + 'Đóng</button></div>' +
      '<ul class="mt-2 list-disc space-y-1 pl-5 text-sm">' + d.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<p class="mt-3 text-sm font-semibold">Nói dần từ ngắn đến dài — bậc cuối là cụm trong câu, nói đạt thì quay lại luyện cụm</p><ol class="mt-1 space-y-1.5">' + d.ladder.map(function (l, i) {
        return '<li class="flex flex-wrap items-center gap-2"><span class="w-6 text-xs text-base-content/50">' + (i + 1) + '.</span><span class="min-w-0 flex-1"><b>' + esc(l[0]) + '</b> <span class="text-sm text-base-content/55">' + esc(l[1]) + '</span></span>' +
          sayBtn(l[0]) + micBtn('Nói') + '</li>';
      }).join('') + '</ol></div>';
  }
  function stepBuild() {
    var g = LOOP.groups.map(function (x) { return x[0]; }), n = g.length, lines = [];
    for (var k = 1; k <= n; k++) lines.push(g.slice(n - k).join(' '));
    return hint('Bước 2 — Các cụm đã nói chuẩn, giờ ghép <b>từ cuối câu lên</b>: lần nào cũng kết thúc đúng giọng xuống, và phần sau là phần đã thuộc. Cuối cùng nói cả câu để chấm.') +
      '<ol class="space-y-2">' + lines.map(function (t, i) {
        var on = i === V.build, done = i < V.build, full = i === n - 1;
        return '<li class="flex flex-wrap items-center gap-2 rounded-box border px-3 py-2 ' + (on ? 'border-primary bg-primary/5' : 'border-base-300') + '">' +
          '<span class="w-14 shrink-0 text-xs font-semibold text-base-content/55">' + (full ? 'Cả câu' : 'Lượt ' + (i + 1)) + '</span>' +
          '<span class="min-w-0 flex-1 ' + (done ? 'text-base-content/60' : '') + '">' + esc(t) + '</span>' +
          (done ? '<span class="badge badge-success badge-soft badge-sm">' + [88, 81, 79][i] + '</span>' : on ? sayBtn(t) + ' <button class="btn btn-primary btn-sm" data-build>' + icon('speaking', 'size-4') + 'Nói</button>' : '') + '</li>';
      }).join('') + '</ol>' +
      (V.build >= n ? '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">Chấm cả câu (mẫu)</p>' + scoreRow([82, 79, 70, 78]) : '') +
      '<div class="text-sm"><p class="font-semibold">Nối âm khi ghép</p><ul class="mt-1 space-y-0.5 text-base-content/75">' + LOOP.links.map(function (l) { return '<li><b>' + esc(l[0]) + '</b> — ' + esc(l[1]) + '</li>'; }).join('') + '</ul></div>';
  }
  function stepSwap() {
    var sw = LOOP.swaps[V.swap % LOOP.swaps.length];
    return hint('Bước 3 — Giữ khung, điền <b>từ mới</b> vào. Câu mẫu đã ẩn. Tình huống đổi qua lại giữa công việc và đề Aptis. Dùng ít nhất 2 từ trong kho bên dưới.') +
      '<p class="rounded-box bg-base-200/60 px-4 py-3 text-lg font-semibold">' + esc(LOOP.frame) + '</p>' +
      '<div class="space-y-3 rounded-box border border-primary/40 p-4">' +
        '<div><span class="' + (sw.tag === 'Aptis' ? 'badge badge-primary badge-soft badge-sm' : 'badge badge-secondary badge-soft badge-sm') + '">' + sw.tag + '</span>' +
        '<p class="mt-2 text-lg">' + esc(sw.q) + '</p></div>' +
        '<div><p class="mb-1 text-sm font-semibold">Kho từ để ghép</p>' + wordTable(sw.words) + '</div>' +
        '<div class="flex flex-wrap gap-2">' + micBtn('Nói câu của bạn') + '<button class="btn btn-sm" data-swap>' + icon('shuffle', 'size-4') + 'Tình huống khác</button></div></div>' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">Kết quả mẫu</p>' +
      '<div class="space-y-2 rounded-box bg-base-200/60 px-4 py-3 text-sm"><p><span class="text-base-content/60">Máy nghe:</span> "' + esc(sw.heard) + '"</p>' +
        '<p class="font-semibold text-success">✓ Đúng khung · dùng ' + sw.used.length + '/' + sw.words.length + ' từ mới · trôi chảy 78</p>' + wordTable(sw.words, sw.used) + '</div>';
  }
  /* Ảnh đề Speaking: nạp data/speaking-deck.js khi cần (file lớn, chỉ tải ở bước này) */
  var deckLoading = false;
  function deckPics(f) {
    var D = window.SPEAKING_DATA;
    if (!D) {
      if (!deckLoading) { deckLoading = true; var sc = document.createElement('script'); sc.src = 'data/speaking-deck.js'; sc.onload = function () { if (V.step === LAST) draw(); }; document.head.appendChild(sc); }
      return '<div class="grid gap-3 sm:grid-cols-2"><div class="grid aspect-video place-items-center rounded-box bg-base-200 text-sm text-base-content/50">Đang tải ảnh…</div><div class="grid aspect-video place-items-center rounded-box bg-base-200 text-sm text-base-content/50">Đang tải ảnh…</div></div>';
    }
    var qd = D.DECK[f.deck].questions[f.qi];
    return '<div class="grid gap-3 sm:grid-cols-2">' + [qd.img, qd.img2].filter(Boolean).map(function (src, i) {
      return '<div class="relative overflow-hidden rounded-box border border-base-300"><img class="block aspect-video w-full object-cover" src="' + src + '" alt="Ảnh ' + (i + 1) + '"><span class="badge badge-neutral badge-sm absolute left-2 top-2">Ảnh ' + (i + 1) + '</span></div>';
    }).join('') + '</div>';
  }
  /* Bảng từ gợi ý cho bức tranh: nhóm theo tranh; sau khi nói đánh dấu từ đã dùng */
  function picWords(f) {
    return '<div class="grid gap-3 lg:grid-cols-3">' + f.groups.map(function (g) {
      return '<div><p class="mb-1 text-sm font-semibold">' + esc(g[0]) + '</p><div class="divide-y divide-base-200 rounded-box border border-base-300 bg-base-100">' + g[1].map(function (w) {
        var used = V.said && f.used.indexOf(w[0]) >= 0;
        return '<div class="flex items-center gap-2 px-2 py-1.5"><button class="btn btn-ghost btn-xs btn-square" data-say="' + esc(w[0]) + '" aria-label="Nghe ' + esc(w[0]) + '">' + icon('listening', 'size-3.5') + '</button>' +
          '<span class="min-w-0 flex-1 text-sm"><b>' + esc(w[0]) + '</b> <span class="text-base-content/55">' + esc(w[1]) + '</span><span class="block text-xs text-base-content/60">' + esc(w[2]) + (w[3] ? ' · <span class="text-primary">có trong bài mẫu</span>' : '') + '</span></span>' +
          (V.said ? (used ? '<span class="badge badge-success badge-xs">✓</span>' : '') : '') + '</div>';
      }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  function stepFree() {
    var f = LOOP.free, said = V.said;
    var hintBtn = function (lv, label) { return '<button class="btn btn-sm ' + (V.hint >= lv ? 'btn-info btn-soft' : 'btn-outline border-base-300') + '" data-hint="' + lv + '">' + label + '</button>'; };
    return hint('Bước 4 — Nhìn tranh, trả lời 30–45 giây và <b>bắt buộc</b> dùng các khung bên dưới. Bí ý hay bí từ thì mở gợi ý — mở càng ít càng tốt; lần ôn sau app gợi ý ít dần.') +
      '<span class="badge badge-primary badge-soft w-fit">' + esc(f.tag) + '</span>' + deckPics(f) +
      '<div><p class="text-lg">' + esc(f.q) + '</p><p class="text-sm text-base-content/65">Câu hỏi tiếp: ' + esc(f.follow) + '</p></div>' +
      '<div class="flex flex-wrap items-center gap-2"><span class="text-sm text-base-content/60">Phải dùng:</span>' + f.need.map(function (x, i) {
        var ok = said && i < 2;
        return '<span class="' + (ok ? 'badge badge-success' : 'badge badge-outline border-base-300') + '">' + (ok ? '✓ ' : '') + esc(x) + '</span>';
      }).join('') + '</div>' +
      '<div class="space-y-3 rounded-box border border-info/30 bg-info/5 p-4"><div class="flex flex-wrap items-center gap-2"><span class="text-sm font-semibold">Cần gợi ý?</span>' +
        hintBtn(1, '1 · Gợi ý ý') + hintBtn(2, '2 · Gợi ý từ cho tranh') + (V.hint ? '<button class="btn btn-ghost btn-sm" data-hint="0">Ẩn gợi ý</button>' : '') + '</div>' +
        (V.hint >= 1 ? '<ol class="space-y-1 text-sm">' + f.outline.map(function (o, i) { return '<li><b>' + (i + 1) + '. ' + esc(o[0]) + ':</b> <span class="text-base-content/75">' + esc(o[1]) + '</span></li>'; }).join('') + '</ol>' : '') +
        (V.hint >= 2 ? picWords(f) : '') + '</div>' +
      '<div class="flex flex-wrap items-center gap-3"><button class="btn btn-primary btn-sm" data-free>' + icon('speaking', 'size-4') + 'Bắt đầu nói · 45 giây</button>' + (said ? '<span class="text-sm tabular-nums text-base-content/60">00:38</span>' : '') + '</div>' +
      (said ? '<p class="text-sm text-base-content/70">Kết quả mẫu: dùng 2/3 khung · ' + f.used.length + ' từ gợi ý · trôi chảy 71' + (V.hint ? ' · có mở gợi ý mức ' + V.hint : '') + '. Khung <b>what stands out to me is</b> sẽ được đưa lên đầu lần ôn sau.</p>' : '');
  }
  function c1Panel() {
    return '<div class="card border border-secondary/40 bg-secondary/5"><div class="card-body gap-3 p-5">' +
      '<div class="flex items-center justify-between"><p class="font-semibold">Nâng lên C1</p><span class="badge badge-ghost badge-sm">AI · cần đăng nhập</span></div>' +
      '<div class="grid gap-2 sm:grid-cols-2">' +
        '<div class="rounded-box bg-base-100 px-3 py-2"><p class="text-xs font-semibold text-base-content/55">Câu của bạn (B2)</p><p>' + esc(LOOP.b2) + '</p></div>' +
        '<div class="rounded-box bg-base-100 px-3 py-2"><p class="text-xs font-semibold text-secondary">Bản C1</p><p>' + esc(LOOP.c1) + '</p><div class="mt-2">' + sayBtn(LOOP.c1) + '</div></div></div>' +
      '<table class="table table-sm"><thead><tr><th>Trước</th><th>Sau</th><th>Vì sao</th></tr></thead><tbody>' +
        LOOP.ups.map(function (u) { return '<tr><td class="text-base-content/60 line-through">' + esc(u[0]) + '</td><td class="font-semibold text-secondary">' + esc(u[1]) + '</td><td>' + esc(u[2]) + '</td></tr>'; }).join('') +
      '</tbody></table>' +
      '<button class="btn btn-sm btn-secondary w-fit">+ Thêm bản C1 vào kho để luyện</button></div></div>';
  }

  /* ---------- vẽ & sự kiện ---------- */
  function draw() {
    var html = V.screen === 'unit' ? unitView() : V.screen === 'loop' ? loopView() : home();
    $('vocabApp').innerHTML = '<div class="space-y-6">' + html + '</div>';
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || !$('vocabApp').contains(t)) return;
    if (t.hasAttribute('data-say')) { say(t.getAttribute('data-say')); return; }
    if (t.hasAttribute('data-drill')) { V.drill = t.getAttribute('data-drill'); draw(); var el = $('drillBox'); if (el) el.scrollIntoView({ block: 'center' }); return; }
    if (t.hasAttribute('data-hint')) { V.hint = +t.getAttribute('data-hint'); draw(); return; }
    if (t.hasAttribute('data-free')) { V.said = true; draw(); return; }
    if (t.hasAttribute('data-undrill')) { V.drill = null; draw(); return; }
    if (t.hasAttribute('data-chunk')) { V.wsc = WORD_MOCK; draw(); return; }
    if (t.hasAttribute('data-unit')) { V.screen = 'unit'; V.unit = t.getAttribute('data-unit'); }
    else if (t.hasAttribute('data-go')) { V.screen = t.getAttribute('data-go'); if (V.screen === 'loop') { V.step = 0; V.build = 0; V.c1 = false; V.wsc = {}; V.drill = null; V.hint = 0; V.said = false; } }
    else if (t.hasAttribute('data-step')) { var s = +t.getAttribute('data-step'); if (s > LAST) { V.screen = 'home'; } else V.step = s; }
    else if (t.hasAttribute('data-build')) V.build = Math.min(LOOP.groups.length, V.build + 1);
    else if (t.hasAttribute('data-swap')) V.swap++;
    else if (t.hasAttribute('data-c1')) V.c1 = !V.c1;
    else return;
    draw(); window.scrollTo(0, 0);
  });

  function render(st) { window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'vocab', onIndex: false }); }
  Store.subscribe(render);
  render(Store.state());
  draw();
  Store.init({ seedGv: false });
})();
