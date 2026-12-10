# Sinh data/frame-drills.js từ danh sách khung bên dưới (JSON để tránh lỗi dấu nháy).
# Chạy: npm run build:frames (từ gốc repo) — hoặc riêng: python build_frames.py .build/src.json unused .build/wsent.json data/frame-drills.js
# Mỗi khung: b2 (khung B2) + eg (câu trả lời THẬT của người học, nguyên văn trong data/speaking-deck.js hoặc data/writing-tests.js) + ipa
#            c1 (khung C1) + c1eg (bản nâng cấp của chính câu đó) + c1ipa
#            w = từ cần học [từ, IPA, nghĩa], gr = ngữ pháp [mẫu, giải thích, sai, đúng], up = vì sao C1 [trước, sau, lý do]
import json, sys

F = []
def f(id, part, b2, c1, vi, eg, ipa, c1eg, c1ipa, w, gr, up):
    F.append(dict(id=id, part=part, b2=b2, c1=c1, vi=vi, eg=eg, ipa=ipa, c1eg=c1eg, c1ipa=c1ipa, w=w, gr=gr, up=up))

# ---------------- PART 1 · Nói về bản thân ----------------
f("p1-work", "P1", "Well, I work as ___ at ___.", "Well, I'm currently ___, based at ___.", "Ừm, tôi làm … ở …",
  "Well, I work as a design engineer at a factory in Ho Chi Minh City.",
  "/wel | aɪ ˈwɜːk əz ə dɪˈzaɪn ˌendʒɪˈnɪər ət ə ˈfæktri ɪn ˌhəʊ tʃiː ˌmɪn ˈsɪti/",
  "Well, I'm currently a design engineer, based at a factory in Ho Chi Minh City.",
  "/wel | aɪm ˈkʌrəntli ə dɪˈzaɪn ˌendʒɪˈnɪə | ˈbeɪst ət ə ˈfæktri ɪn ˌhəʊ tʃiː ˌmɪn ˈsɪti/",
  [["design engineer", "/dɪˈzaɪn ˌendʒɪˈnɪə/", "kỹ sư thiết kế"], ["currently", "/ˈkʌrəntli/", "hiện tại"], ["based at", "/ˈbeɪst ət/", "làm việc tại"]],
  ["work as + a/an + nghề", "Nghề nghiệp số ít luôn có mạo từ a/an.", "I work as design engineer.", "I work as a design engineer."],
  [["I work as", "I'm currently", "Nói thẳng nghề, thêm currently cho tự nhiên"], ["at a factory", "based at a factory", "based at = làm việc tại — cách nói chuyên nghiệp"]])

f("p1-reason", "P1", "The main reason is that ___.", "What I appreciate most is that ___.", "Lý do chính là…",
  "The main reason is that I finally have time to relax with my family.",
  "/ðə ˌmeɪn ˈriːzn ɪz ðət aɪ ˈfaɪnəli hæv ˈtaɪm tə rɪˈlæks wɪð maɪ ˈfæməli/",
  "What I appreciate most is that I finally get some quality time with my family.",
  "/wɒt aɪ əˈpriːʃieɪt ˈməʊst ɪz ðət aɪ ˈfaɪnəli ɡet səm ˌkwɒləti ˈtaɪm wɪð maɪ ˈfæməli/",
  [["reason", "/ˈriːzn/", "lý do"], ["appreciate", "/əˈpriːʃieɪt/", "trân trọng"], ["quality time", "/ˌkwɒləti ˈtaɪm/", "thời gian bên người thân"]],
  ["The main reason is that + S + V", "Sau that là mệnh đề đầy đủ. Không nói \"the reason is because\".", "The main reason is because I …", "The main reason is that I …"],
  [["The main reason is that", "What I appreciate most is that", "Câu chẻ What … is that: nhấn mạnh ý chính"], ["have time to relax", "get some quality time", "Cụm từ cố định tự nhiên hơn"]])

f("p1-chose", "P1", "The main reason I chose ___ is that ___.", "What drew me to ___ was ___.", "Lý do chính tôi chọn … là…",
  "The main reason I chose this job is that I enjoy solving practical problems.",
  "/ðə ˌmeɪn ˈriːzn aɪ ˈtʃəʊz ðɪs ˈdʒɒb ɪz ðət aɪ ɪnˈdʒɔɪ ˈsɒlvɪŋ ˌpræktɪkl ˈprɒbləmz/",
  "What drew me to this job was the chance to solve real-world problems.",
  "/wɒt ˈdruː mi tə ðɪs ˈdʒɒb wəz ðə ˈtʃɑːns tə ˈsɒlv ˌrɪəl ˈwɜːld ˈprɒbləmz/",
  [["practical", "/ˈpræktɪkl/", "thực tế"], ["draw (drew) sb to", "/drɔː, druː/", "thu hút ai đến"], ["real-world", "/ˌrɪəl ˈwɜːld/", "ngoài đời thực"]],
  ["enjoy + V-ing", "enjoy luôn đi với V-ing, không đi với to + V.", "I enjoy to solve problems.", "I enjoy solving problems."],
  [["The main reason I chose this job is that", "What drew me to this job was", "draw sb to = thu hút — nói về động lực hay hơn \"chose\""], ["I enjoy solving", "the chance to solve", "Danh từ hoá (the chance to …) — đặc trưng C1"]])

f("p1-ontop", "P1", "On top of that, ___.", "What's more, ___.", "Thêm vào đó…",
  "On top of that, I get to use modern software and learn something new almost every day.",
  "/ɒn ˈtɒp əv ðæt | aɪ ˈɡet tə ˈjuːz ˈmɒdn ˈsɒftweər ən ˈlɜːn ˈsʌmθɪŋ ˈnjuː ˈɔːlməʊst ˈevri ˈdeɪ/",
  "What's more, I get to work with cutting-edge software, so hardly a day goes by without learning something new.",
  "/wɒts ˈmɔː | aɪ ˈɡet tə ˈwɜːk wɪð ˌkʌtɪŋ ˈedʒ ˈsɒftweə | səʊ ˈhɑːdli ə ˈdeɪ ɡəʊz ˈbaɪ wɪˈðaʊt ˈlɜːnɪŋ ˈsʌmθɪŋ ˈnjuː/",
  [["get to + V", "/ˈɡet tə/", "được dịp làm gì"], ["cutting-edge", "/ˌkʌtɪŋ ˈedʒ/", "tiên tiến nhất"], ["hardly", "/ˈhɑːdli/", "hầu như không"]],
  ["get to + V", "get to + động từ nguyên mẫu = được dịp làm gì (nghĩa tích cực).", "I get to using …", "I get to use …"],
  [["On top of that", "What's more", "Từ nối C1, dùng được cả khi nói và viết"], ["modern", "cutting-edge", "Chính xác hơn: tiên tiến nhất"], ["learn something new almost every day", "hardly a day goes by without learning something new", "Phủ định để nhấn mạnh: hiếm có ngày nào không…"]])

f("p1-honest", "P1", "To be honest, ___, but ___.", "Admittedly, ___, but ___.", "Thành thật mà nói…, nhưng…",
  "To be honest, it can be demanding, but I find it very rewarding.",
  "/tə bi ˈɒnɪst | ɪt kən bi dɪˈmɑːndɪŋ | bət aɪ ˈfaɪnd ɪt ˈveri rɪˈwɔːdɪŋ/",
  "Admittedly, it can be quite demanding at times, but I find it incredibly rewarding.",
  "/ədˈmɪtɪdli | ɪt kən bi ˌkwaɪt dɪˈmɑːndɪŋ ət ˈtaɪmz | bət aɪ ˈfaɪnd ɪt ɪnˈkredəbli rɪˈwɔːdɪŋ/",
  [["demanding", "/dɪˈmɑːndɪŋ/", "vất vả, đòi hỏi cao"], ["rewarding", "/rɪˈwɔːdɪŋ/", "xứng đáng"], ["admittedly", "/ədˈmɪtɪdli/", "phải thừa nhận là"], ["incredibly", "/ɪnˈkredəbli/", "vô cùng"]],
  ["find + it + tính từ", "find it rewarding = thấy việc đó xứng đáng. Cần \"it\" làm tân ngữ.", "I find very rewarding.", "I find it very rewarding."],
  [["To be honest", "Admittedly", "Thừa nhận điểm trừ trước khi nói điểm cộng — lập luận cân bằng"], ["it can be demanding", "it can be quite demanding at times", "at times = đôi khi: nói chính xác, không tuyệt đối"], ["very", "incredibly", "Trạng từ mạnh hơn very"]])

f("p1-example", "P1", "For example, ___.", "Take ___, for instance: ___.", "Ví dụ…",
  "For example, last Sunday I went swimming in the morning, and then I had lunch with my family.",
  "/fər ɪɡˈzɑːmpl | ˌlɑːst ˈsʌndeɪ aɪ ˈwent ˈswɪmɪŋ ɪn ðə ˈmɔːnɪŋ | ən ˈðen aɪ hæd ˈlʌntʃ wɪð maɪ ˈfæməli/",
  "Take last Sunday, for instance: I went for a swim in the morning and then had a long lunch with my family.",
  "/ˈteɪk ˌlɑːst ˈsʌndeɪ | fər ˈɪnstəns | aɪ ˈwent fər ə ˈswɪm ɪn ðə ˈmɔːnɪŋ ən ˈðen hæd ə ˌlɒŋ ˈlʌntʃ wɪð maɪ ˈfæməli/",
  [["go swimming", "/ɡəʊ ˈswɪmɪŋ/", "đi bơi"], ["for instance", "/fər ˈɪnstəns/", "ví dụ như"], ["go for a swim", "/ɡəʊ fər ə ˈswɪm/", "đi bơi một chuyến"]],
  ["go + V-ing (hoạt động)", "go swimming, go hiking: go + V-ing, không có to.", "I went to swim in the morning.", "I went swimming in the morning."],
  [["For example, last Sunday", "Take last Sunday, for instance:", "Đưa ví dụ lên đầu câu — linh hoạt, tự nhiên"], ["went swimming", "went for a swim", "Cụm từ của người bản xứ"], ["and then I had", "and then had", "Bỏ chủ ngữ lặp khi hai động từ cùng chủ ngữ"]])

f("p1-downside", "P1", "However, ___.", "The only downside is that ___.", "Tuy nhiên…",
  "However, it takes me about an hour to ride my motorbike to work.",
  "/haʊˈevə | ɪt ˈteɪks mi əˌbaʊt ən ˈaʊə tə ˈraɪd maɪ ˈməʊtəbaɪk tə ˈwɜːk/",
  "The only downside is that my commute takes about an hour by motorbike.",
  "/ði ˈəʊnli ˈdaʊnsaɪd ɪz ðət maɪ kəˈmjuːt ˈteɪks əˌbaʊt ən ˈaʊə baɪ ˈməʊtəbaɪk/",
  [["it takes me", "/ɪt ˈteɪks mi/", "tôi mất (bao lâu)"], ["downside", "/ˈdaʊnsaɪd/", "điểm trừ"], ["commute", "/kəˈmjuːt/", "quãng đường đi làm"]],
  ["It takes + người + thời gian + to V", "Nói mất bao lâu để làm gì.", "I take about an hour to ride …", "It takes me about an hour to ride …"],
  [["However,", "The only downside is that", "Nêu điểm trừ rõ ràng, có chủ đích"], ["it takes me about an hour to ride my motorbike to work", "my commute takes about an hour by motorbike", "Danh từ commute + by motorbike: gọn hơn"]])

f("p1-friends", "P1", "That's why they're not only ___ but also ___.", "As a result, they've become more than just ___ — they're ___.", "Vì thế họ không chỉ là… mà còn là…",
  "That's why they're not only my colleagues but also my close friends.",
  "/ˈðæts waɪ ðeə ˌnɒt ˈəʊnli maɪ ˈkɒliːɡz bət ˈɔːlsəʊ maɪ ˌkləʊs ˈfrendz/",
  "As a result, they've become more than just colleagues — they're close friends.",
  "/əz ə rɪˈzʌlt | ðeɪv bɪˈkʌm ˈmɔː ðən dʒəst ˈkɒliːɡz | ðeə ˌkləʊs ˈfrendz/",
  [["colleagues", "/ˈkɒliːɡz/", "đồng nghiệp"], ["as a result", "/əz ə rɪˈzʌlt/", "vì thế"], ["more than just", "/ˈmɔː ðən dʒəst/", "hơn cả là…"]],
  ["not only A but also B", "A và B cùng loại từ (my colleagues — my close friends: đều là danh từ).", "not only my colleagues but also we are friends", "not only my colleagues but also my close friends"],
  [["That's why", "As a result,", "Từ nối nguyên nhân – kết quả trang trọng hơn"], ["they're not only … but also …", "they've become more than just …", "Hiện tại hoàn thành: quan hệ đã thay đổi theo thời gian"]])

f("p1-enjoy", "P1", "Yes, I really enjoy ___, especially ___, which ___.", "Absolutely — I'm a big fan of ___, particularly ___, which ___.", "Có, tôi rất thích…, đặc biệt là…, thứ mà…",
  "Yes, I really enjoy watching sports, especially football, which is very popular in my country.",
  "/jes | aɪ ˈrɪəli ɪnˈdʒɔɪ ˈwɒtʃɪŋ ˈspɔːts | ɪˈspeʃəli ˈfʊtbɔːl | wɪtʃ ɪz ˈveri ˈpɒpjələr ɪn maɪ ˈkʌntri/",
  "Absolutely — I'm a big fan of sports, particularly football, which is hugely popular in Vietnam.",
  "/ˌæbsəˈluːtli | aɪm ə ˌbɪɡ ˈfæn əv ˈspɔːts | pəˈtɪkjələli ˈfʊtbɔːl | wɪtʃ ɪz ˈhjuːdʒli ˈpɒpjələr ɪn ˌvjetˈnæm/",
  [["especially", "/ɪˈspeʃəli/", "đặc biệt là"], ["particularly", "/pəˈtɪkjələli/", "nhất là"], ["hugely popular", "/ˌhjuːdʒli ˈpɒpjələ/", "cực kỳ phổ biến"]],
  [", which + V", "which bổ sung thông tin cho danh từ ngay trước; có dấu phẩy trước which. Không nối hai câu chỉ bằng dấu phẩy.", "…, especially football, it is very popular in my country.", "…, especially football, which is very popular in my country."],
  [["Yes, I really enjoy", "Absolutely — I'm a big fan of", "Trả lời nhiệt tình, tự nhiên"], ["especially", "particularly", "Đổi từ cho đa dạng"], ["very popular in my country", "hugely popular in Vietnam", "Trạng từ mạnh + nêu tên cụ thể"]])

# ---------------- PART 2 · Tả tranh & kể lại ----------------
f("p2-see", "P2", "In this picture, I can see ___.", "The picture captures ___.", "Trong bức tranh này, tôi thấy…",
  "In this picture, I can see three people hiking together in a forest.",
  "/ɪn ðɪs ˈpɪktʃə | aɪ kən ˈsiː ˈθriː ˈpiːpl ˈhaɪkɪŋ təˈɡeðər ɪn ə ˈfɒrɪst/",
  "The picture captures three people hiking together through a forest.",
  "/ðə ˈpɪktʃə ˈkæptʃəz ˈθriː ˈpiːpl ˈhaɪkɪŋ təˈɡeðə θruː ə ˈfɒrɪst/",
  [["hiking", "/ˈhaɪkɪŋ/", "đi bộ đường dài"], ["forest", "/ˈfɒrɪst/", "khu rừng"], ["capture", "/ˈkæptʃə/", "ghi lại (khoảnh khắc)"], ["through", "/θruː/", "xuyên qua"]],
  ["see + người + V-ing", "Tả việc đang diễn ra: I can see people hiking (không cần \"are\").", "I can see three people are hiking.", "I can see three people hiking."],
  [["In this picture, I can see", "The picture captures", "Động từ chính xác thay cho \"I can see\""], ["in a forest", "through a forest", "Giới từ chỉ chuyển động — chính xác hơn"]])

f("p2-foreground", "P2", "In the foreground, ___, and ___.", "In the foreground, ___, each ___.", "Ở phía trước…, và…",
  "In the foreground, two women are walking side by side, and they're carrying backpacks.",
  "/ɪn ðə ˈfɔːɡraʊnd | ˈtuː ˈwɪmɪn ə ˈwɔːkɪŋ ˌsaɪd baɪ ˈsaɪd | ən ðeə ˈkæriɪŋ ˈbækpæks/",
  "In the foreground, two women are walking side by side, each carrying a backpack.",
  "/ɪn ðə ˈfɔːɡraʊnd | ˈtuː ˈwɪmɪn ə ˈwɔːkɪŋ ˌsaɪd baɪ ˈsaɪd | ˈiːtʃ ˈkæriɪŋ ə ˈbækpæk/",
  [["foreground", "/ˈfɔːɡraʊnd/", "phía trước"], ["side by side", "/ˌsaɪd baɪ ˈsaɪd/", "sát cạnh nhau"], ["women", "/ˈwɪmɪn/", "những người phụ nữ"]],
  ["woman → women", "Số nhiều đổi cả cách đọc: woman /ˈwʊmən/ → women /ˈwɪmɪn/.", "two woman", "two women"],
  [["and they're carrying backpacks", "each carrying a backpack", "Mệnh đề phân từ (V-ing) thay cho \"and they're …\" — gọn, đúng chất C1"]])

f("p2-background", "P2", "In the background, there are ___, and it looks like ___.", "In the background, there are ___, and ___ suggests ___.", "Ở phía sau có…, và trông như…",
  "In the background, there are lots of tall trees, and it looks like a sunny morning.",
  "/ɪn ðə ˈbækɡraʊnd | ðər ə ˈlɒts əv ˈtɔːl ˈtriːz | ən ɪt ˈlʊks laɪk ə ˈsʌni ˈmɔːnɪŋ/",
  "In the background, there are plenty of tall trees, and the bright sunlight suggests it's a sunny morning.",
  "/ɪn ðə ˈbækɡraʊnd | ðər ə ˈplenti əv ˈtɔːl ˈtriːz | ən ðə ˌbraɪt ˈsʌnlaɪt səˈdʒests ɪts ə ˈsʌni ˈmɔːnɪŋ/",
  [["background", "/ˈbækɡraʊnd/", "phía sau"], ["plenty of", "/ˈplenti əv/", "rất nhiều"], ["suggest", "/səˈdʒest/", "cho thấy"]],
  ["look like + danh từ · look + tính từ", "it looks like a sunny morning (danh từ) — it looks sunny (tính từ).", "It looks like sunny.", "It looks sunny. / It looks like a sunny morning."],
  [["lots of", "plenty of", "Đổi từ cho đa dạng"], ["it looks like", "the bright sunlight suggests", "Suy luận có căn cứ từ chi tiết trong tranh"]])

f("p2-might", "P2", "I think they might be ___, because ___.", "They're probably ___, judging by ___.", "Tôi nghĩ họ có thể là…, vì…",
  "I think they might be close friends, because they're smiling at each other.",
  "/aɪ ˈθɪŋk ðeɪ maɪt bi ˌkləʊs ˈfrendz | bɪˈkɒz ðeə ˈsmaɪlɪŋ ət iːtʃ ˈʌðə/",
  "They're probably close friends, judging by the way they're smiling at each other.",
  "/ðeə ˈprɒbəbli ˌkləʊs ˈfrendz | ˈdʒʌdʒɪŋ baɪ ðə ˈweɪ ðeə ˈsmaɪlɪŋ ət iːtʃ ˈʌðə/",
  [["might be", "/maɪt bi/", "có thể là (đoán)"], ["judging by", "/ˈdʒʌdʒɪŋ baɪ/", "dựa vào … mà đoán"], ["each other", "/iːtʃ ˈʌðə/", "nhau"]],
  ["might + V nguyên mẫu", "Dùng để đoán, không chắc chắn. Sau might là động từ nguyên mẫu.", "They might are friends.", "They might be friends."],
  [["I think they might be … because", "They're probably …, judging by", "judging by: đoán có căn cứ, ngắn gọn"], ["because they're smiling", "the way they're smiling", "the way + mệnh đề: tả cách thức"]])

f("p2-must", "P2", "They all look ___, so they must be ___.", "They all seem to be ___, so they must be ___.", "Họ trông đều…, nên chắc hẳn họ đang…",
  "They all look happy, so they must be having a great day.",
  "/ðeɪ ˈɔːl lʊk ˈhæpi | səʊ ðeɪ məst bi ˈhævɪŋ ə ˌɡreɪt ˈdeɪ/",
  "They all seem to be in high spirits, so they must be having a wonderful day.",
  "/ðeɪ ˈɔːl ˈsiːm tə bi ɪn ˌhaɪ ˈspɪrɪts | səʊ ðeɪ məst bi ˈhævɪŋ ə ˈwʌndəfl ˈdeɪ/",
  [["must be + V-ing", "/məst bi/", "chắc hẳn đang…"], ["in high spirits", "/ɪn ˌhaɪ ˈspɪrɪts/", "rất vui vẻ, phấn chấn"]],
  ["must be + V-ing", "Suy luận chắc chắn về việc đang diễn ra.", "they must having a great day", "they must be having a great day"],
  [["look happy", "seem to be in high spirits", "Thành ngữ C1 thay cho tính từ đơn giản"], ["great", "wonderful", "Đổi từ cho đa dạng"]])

f("p2-lasttime", "P2", "The last time I ___ was ___, when ___.", "Just ___, I ___, ___.", "Lần gần nhất tôi … là…, khi…",
  "The last time I spent time outdoors with friends was last month, when we went to a mountain near Da Lat.",
  "/ðə ˈlɑːst ˈtaɪm aɪ ˈspent ˈtaɪm ˌaʊtˈdɔːz wɪð ˈfrendz wəz ˌlɑːst ˈmʌnθ | wen wi ˈwent tʊ ə ˈmaʊntɪn nɪə ˌdɑː ˈlɑːt/",
  "Just last month, my friends and I spent a day outdoors, climbing a mountain near Da Lat.",
  "/dʒəst ˌlɑːst ˈmʌnθ | maɪ ˈfrendz ənd ˈaɪ ˈspent ə ˈdeɪ ˌaʊtˈdɔːz | ˈklaɪmɪŋ ə ˈmaʊntɪn nɪə ˌdɑː ˈlɑːt/",
  [["outdoors", "/ˌaʊtˈdɔːz/", "ngoài trời"], ["mountain", "/ˈmaʊntɪn/", "ngọn núi"], ["climb", "/klaɪm/", "leo (chữ b câm)"]],
  ["The last time I + quá khứ đơn", "Kể việc đã xong → quá khứ đơn (spent, went).", "The last time I spend …", "The last time I spent …"],
  [["The last time I … was last month", "Just last month,", "Đưa thời gian lên đầu câu — kể chuyện tự nhiên hơn"], ["when we went to a mountain", "climbing a mountain", "Mệnh đề phân từ thay cho mệnh đề when"]])

f("p2-atfirst", "P2", "At first, ___, but ___.", "Initially, ___, but ___.", "Lúc đầu…, nhưng…",
  "At first, the forest path was quite steep, but we walked slowly and chatted.",
  "/ət ˈfɜːst | ðə ˈfɒrɪst ˈpɑːθ wəz ˌkwaɪt ˈstiːp | bət wi ˈwɔːkt ˈsləʊli ən ˈtʃætɪd/",
  "Initially, the forest path was fairly steep, but we took our time and chatted along the way.",
  "/ɪˈnɪʃəli | ðə ˈfɒrɪst ˈpɑːθ wəz ˌfeəli ˈstiːp | bət wi ˈtʊk aʊə ˈtaɪm ən ˈtʃætɪd əˌlɒŋ ðə ˈweɪ/",
  [["steep", "/stiːp/", "dốc"], ["path", "/pɑːθ/", "đường mòn"], ["initially", "/ɪˈnɪʃəli/", "ban đầu"], ["take our time", "/ˌteɪk aʊə ˈtaɪm/", "cứ thong thả"]],
  ["Đuôi -ed của quá khứ", "walked đọc /wɔːkt/ (sau âm vô thanh → /t/); chatted đọc /ˈtʃætɪd/ (sau t, d → /ɪd/).", "walked đọc thành \"walk-ed\"", "walked /wɔːkt/"],
  [["At first", "Initially", "Từ trang trọng hơn"], ["quite steep", "fairly steep", "fairly: mức độ vừa phải, chính xác"], ["walked slowly", "took our time", "Cụm từ tự nhiên: cứ thong thả"], ["chatted", "chatted along the way", "along the way = dọc đường: thêm chi tiết"]])

f("p2-end", "P2", "In the end, ___, and ___.", "Eventually, ___, where ___.", "Cuối cùng…, và…",
  "In the end, we reached the top, and we took lots of photos.",
  "/ɪn ði ˈend | wi ˈriːtʃt ðə ˈtɒp | ən wi ˈtʊk ˈlɒts əv ˈfəʊtəʊz/",
  "Eventually, we made it to the top, where we took loads of photos.",
  "/ɪˈventʃuəli | wi ˈmeɪd ɪt tə ðə ˈtɒp | weə wi ˈtʊk ˈləʊdz əv ˈfəʊtəʊz/",
  [["reach", "/riːtʃ/", "đến nơi"], ["eventually", "/ɪˈventʃuəli/", "cuối cùng (sau nhiều cố gắng)"], ["make it to", "/ˈmeɪk ɪt tə/", "đến được (vượt khó)"]],
  ["reach + nơi chốn (không có to)", "reach the top — không nói \"reach to the top\".", "We reached to the top.", "We reached the top."],
  [["In the end", "Eventually", "Nhấn mạnh kết quả sau một quá trình"], ["reached the top", "made it to the top", "Cụm tự nhiên, có ý vượt khó"], ["and we took", "where we took", "Mệnh đề quan hệ chỉ nơi chốn — nối câu chặt hơn"]])

f("p2-lookback", "P2", "Looking back, it was not only ___ but also ___.", "Looking back, it turned out to be both ___ and ___.", "Nhìn lại, việc đó không chỉ… mà còn…",
  "Looking back, it was not only relaxing but also fun.",
  "/ˈlʊkɪŋ ˈbæk | ɪt wəz ˌnɒt ˈəʊnli rɪˈlæksɪŋ bət ˈɔːlsəʊ ˈfʌn/",
  "Looking back, it turned out to be both relaxing and genuinely fun.",
  "/ˈlʊkɪŋ ˈbæk | ɪt ˈtɜːnd ˈaʊt tə bi ˈbəʊθ rɪˈlæksɪŋ ən ˈdʒenjuɪnli ˈfʌn/",
  [["looking back", "/ˌlʊkɪŋ ˈbæk/", "nhìn lại"], ["turn out to be", "/ˌtɜːn ˈaʊt tə bi/", "hoá ra là"], ["genuinely", "/ˈdʒenjuɪnli/", "thật sự"]],
  ["not only A but also B", "A và B cùng loại từ (relaxing — fun đều là tính từ).", "not only relaxing but also I had fun", "not only relaxing but also fun"],
  [["it was", "it turned out to be", "Kết quả tốt hơn mong đợi"], ["not only … but also", "both … and", "Đổi cấu trúc cho đa dạng"], ["fun", "genuinely fun", "Trạng từ nhấn mạnh"]])

f("p2-firstly", "P2", "Firstly, ___, because ___.", "First and foremost, ___, since ___.", "Thứ nhất…, vì…",
  "Firstly, outdoor activities keep us healthy, because we can breathe fresh air.",
  "/ˈfɜːstli | ˌaʊtdɔːr ækˈtɪvətiz kiːp əs ˈhelθi | bɪˈkɒz wi kən ˈbriːð ˌfreʃ ˈeə/",
  "First and foremost, outdoor activities keep us in good shape, since we get plenty of fresh air.",
  "/ˌfɜːst ən ˈfɔːməʊst | ˌaʊtdɔːr ækˈtɪvətiz kiːp əs ɪn ˌɡʊd ˈʃeɪp | sɪns wi ɡet ˈplenti əv ˌfreʃ ˈeə/",
  [["breathe", "/briːð/", "hít thở (động từ)"], ["first and foremost", "/ˌfɜːst ən ˈfɔːməʊst/", "trước hết và quan trọng nhất"], ["in good shape", "/ɪn ˌɡʊd ˈʃeɪp/", "khoẻ mạnh, cân đối"]],
  ["keep + tân ngữ + tính từ", "keep us healthy: sau tân ngữ là tính từ.", "keep us health", "keep us healthy"],
  [["Firstly", "First and foremost", "Nhấn mạnh lý do quan trọng nhất"], ["healthy", "in good shape", "Cụm từ cố định"], ["because we can breathe", "since we get plenty of", "since thay because cho đa dạng"]])

f("p2-if", "P2", "If ___, we often ___.", "If ___, we tend to ___.", "Nếu…, chúng ta thường…",
  "If we stay at home all day, we often feel tired and bored.",
  "/ɪf wi ˈsteɪ ət ˈhəʊm ɔːl ˈdeɪ | wi ˈɒfn fiːl ˈtaɪəd ən ˈbɔːd/",
  "If we stay indoors all day, we tend to feel drained and restless.",
  "/ɪf wi ˈsteɪ ˌɪnˈdɔːz ɔːl ˈdeɪ | wi ˈtend tə fiːl ˈdreɪnd ən ˈrestləs/",
  [["bored", "/bɔːd/", "chán"], ["tend to", "/ˈtend tə/", "thường có xu hướng"], ["drained", "/dreɪnd/", "kiệt sức"], ["restless", "/ˈrestləs/", "bồn chồn"]],
  ["If + hiện tại, hiện tại (sự thật chung)", "Nói điều luôn đúng: cả hai vế đều ở hiện tại đơn.", "If we will stay at home …", "If we stay at home …"],
  [["at home", "indoors", "Đối lập trực tiếp với outdoors"], ["often feel", "tend to feel", "tend to: nói xu hướng chung"], ["tired and bored", "drained and restless", "Tính từ chính xác hơn"]])

f("p2-believe", "P2", "That's why I believe ___.", "That's why I'm convinced that ___.", "Đó là lý do tôi tin rằng…",
  "That's why I believe outdoor activities are not only healthy but also fun.",
  "/ˈðæts waɪ aɪ bɪˈliːv ˌaʊtdɔːr ækˈtɪvətiz ə ˌnɒt ˈəʊnli ˈhelθi bət ˈɔːlsəʊ ˈfʌn/",
  "That's why I'm convinced that outdoor activities are as enjoyable as they are healthy.",
  "/ˈðæts waɪ aɪm kənˈvɪnst ðət ˌaʊtdɔːr ækˈtɪvətiz ər əz ɪnˈdʒɔɪəbl əz ðeɪ ˈɑː ˈhelθi/",
  [["believe", "/bɪˈliːv/", "tin rằng"], ["convinced", "/kənˈvɪnst/", "tin chắc"], ["enjoyable", "/ɪnˈdʒɔɪəbl/", "thú vị"]],
  ["Chủ ngữ số nhiều + are", "outdoor activities (số nhiều) → are.", "outdoor activities is fun", "outdoor activities are fun"],
  [["I believe", "I'm convinced that", "Quan điểm mạnh, chắc chắn"], ["not only healthy but also fun", "as enjoyable as they are healthy", "Cấu trúc as … as they are …: nhấn mạnh cả hai mặt"]])

# ---------------- PART 3 · So sánh ----------------
f("p3-both", "P3", "Both pictures show ___.", "What the two pictures have in common is that ___.", "Cả hai bức tranh đều cho thấy…",
  "Both pictures show places where people live.",
  "/ˈbəʊθ ˈpɪktʃəz ˈʃəʊ ˈpleɪsɪz weə ˈpiːpl ˈlɪv/",
  "What the two pictures have in common is that they both show places where people live.",
  "/wɒt ðə ˈtuː ˈpɪktʃəz həv ɪn ˈkɒmən ɪz ðət ðeɪ ˈbəʊθ ˈʃəʊ ˈpleɪsɪz weə ˈpiːpl ˈlɪv/",
  [["both", "/bəʊθ/", "cả hai"], ["have in common", "/həv ɪn ˈkɒmən/", "có điểm chung"]],
  ["Both + danh từ số nhiều + V", "Chủ ngữ số nhiều → động từ không thêm -s.", "Both pictures shows …", "Both pictures show …"],
  [["Both pictures show", "What the two pictures have in common is that", "Câu chẻ: mở đầu bằng điểm chung — bố cục rõ ràng"]])

f("p3-whereas", "P3", "In the first picture, ___, whereas in the second one, ___.", "While the first picture shows ___, the second one depicts ___.", "Ở tranh thứ nhất…, trong khi ở tranh thứ hai…",
  "However, in the first picture, there's a quiet area with houses and trees, whereas in the second one, there's a busy city centre with tall buildings.",
  "/haʊˈevə | ɪn ðə ˈfɜːst ˈpɪktʃə | ðeəz ə ˈkwaɪət ˈeəriə wɪð ˈhaʊzɪz ən ˈtriːz | weərˈæz ɪn ðə ˈsekənd wʌn | ðeəz ə ˈbɪzi ˈsɪti ˈsentə wɪð ˌtɔːl ˈbɪldɪŋz/",
  "While the first picture shows a quiet residential street lined with trees, the second one depicts a bustling city centre full of tall buildings.",
  "/waɪl ðə ˈfɜːst ˈpɪktʃə ʃəʊz ə ˈkwaɪət ˌrezɪˈdenʃl ˈstriːt ˈlaɪnd wɪð ˈtriːz | ðə ˈsekənd wʌn dɪˈpɪkts ə ˈbʌslɪŋ ˌsɪti ˈsentə ˌfʊl əv ˌtɔːl ˈbɪldɪŋz/",
  [["whereas", "/weərˈæz/", "trong khi đó"], ["residential", "/ˌrezɪˈdenʃl/", "(khu) dân cư"], ["lined with", "/ˈlaɪnd wɪð/", "có hàng … dọc hai bên"], ["depict", "/dɪˈpɪkt/", "miêu tả"], ["bustling", "/ˈbʌslɪŋ/", "nhộn nhịp"]],
  ["…, whereas …", "whereas nối hai mệnh đề đối lập trong CÙNG một câu, thường sau dấu phẩy.", "The first picture is quiet. Whereas the second is busy.", "The first picture is quiet, whereas the second is busy."],
  [["However, in the first picture, … whereas in the second one", "While the first picture shows …, the second one depicts …", "While ở đầu câu: đối chiếu rõ, không cần However"], ["a quiet area with houses and trees", "a quiet residential street lined with trees", "Danh từ chính xác + cụm lined with"], ["busy", "bustling", "Tính từ sinh động hơn"]])

f("p3-looks", "P3", "The first one looks ___, while the second seems more ___.", "The first one has a ___ feel to it, whereas the second comes across as ___.", "Tranh thứ nhất trông…, còn tranh thứ hai có vẻ … hơn",
  "The first one looks calm and peaceful, while the second seems more crowded and noisy.",
  "/ðə ˈfɜːst wʌn lʊks ˈkɑːm ən ˈpiːsfl | waɪl ðə ˈsekənd ˈsiːmz mɔː ˈkraʊdɪd ən ˈnɔɪzi/",
  "The first one has a calm, peaceful feel to it, whereas the second comes across as far more hectic and noisy.",
  "/ðə ˈfɜːst wʌn həz ə ˈkɑːm ˈpiːsfl ˈfiːl tʊ ɪt | weərˈæz ðə ˈsekənd kʌmz əˈkrɒs əz ˌfɑː mɔː ˈhektɪk ən ˈnɔɪzi/",
  [["calm", "/kɑːm/", "tĩnh lặng (chữ l câm)"], ["crowded", "/ˈkraʊdɪd/", "đông đúc"], ["come across as", "/kʌm əˈkrɒs əz/", "tạo cảm giác là"], ["hectic", "/ˈhektɪk/", "hối hả"]],
  ["look / seem + tính từ", "Sau look, seem là tính từ (calm), không phải trạng từ (calmly).", "It looks calmly.", "It looks calm."],
  [["looks calm and peaceful", "has a calm, peaceful feel to it", "have a … feel to it: tả không khí"], ["seems more crowded", "comes across as far more hectic", "come across as + far more: so sánh mạnh hơn"]])

f("p3-diff1", "P3", "Firstly, ___, whereas ___.", "The most striking difference is that ___, whereas ___.", "(Sau: There are two main differences.) Thứ nhất…, trong khi…",
  "Firstly, the quiet area is green and calm, whereas the city centre is crowded and noisy.",
  "/ˈfɜːstli | ðə ˈkwaɪət ˈeəriə z ˈɡriːn ən ˈkɑːm | weərˈæz ðə ˌsɪti ˈsentər ɪz ˈkraʊdɪd ən ˈnɔɪzi/",
  "The most striking difference is that the quiet area is green and calm, whereas the city centre is packed and noisy.",
  "/ðə ˌməʊst ˈstraɪkɪŋ ˈdɪfrəns ɪz ðət ðə ˈkwaɪət ˈeəriə z ˈɡriːn ən ˈkɑːm | weərˈæz ðə ˌsɪti ˈsentər ɪz ˈpækt ən ˈnɔɪzi/",
  [["differences", "/ˈdɪfrənsɪz/", "điểm khác nhau"], ["striking", "/ˈstraɪkɪŋ/", "nổi bật, rõ rệt"], ["packed", "/pækt/", "chật kín người"]],
  ["There are + số nhiều", "There are two differences (số nhiều) — There is a difference (số ít).", "There is two main differences.", "There are two main differences."],
  [["Firstly,", "The most striking difference is that", "Gọi tên điểm khác quan trọng nhất"], ["crowded", "packed", "Từ mạnh hơn, tự nhiên khi nói"]])

f("p3-diff2", "P3", "Secondly, ___, while ___.", "Another key difference lies in ___: ___.", "Thứ hai…, trong khi…",
  "Secondly, life outside the city is slow, while life in the city is fast and busy.",
  "/ˈsekəndli | ˈlaɪf ˌaʊtsaɪd ðə ˈsɪti z ˈsləʊ | waɪl ˈlaɪf ɪn ðə ˈsɪti z ˈfɑːst ən ˈbɪzi/",
  "Another key difference lies in the pace of life: it's slow outside the city, while in the centre it's fast and hectic.",
  "/əˈnʌðə ˌkiː ˈdɪfrəns ˈlaɪz ɪn ðə ˌpeɪs əv ˈlaɪf | ɪts ˈsləʊ ˌaʊtsaɪd ðə ˈsɪti | waɪl ɪn ðə ˈsentər ɪts ˈfɑːst ən ˈhektɪk/",
  [["while", "/waɪl/", "trong khi"], ["lie in", "/ˈlaɪ ɪn/", "nằm ở"], ["pace of life", "/ˌpeɪs əv ˈlaɪf/", "nhịp sống"]],
  ["while = whereas (đối lập)", "while nối hai mệnh đề đối lập trong cùng một câu.", "Life outside the city is slow. While life in the city is fast.", "Life outside the city is slow, while life in the city is fast."],
  [["Secondly,", "Another key difference lies in", "Gọi tên tiêu chí so sánh (the pace of life)"], ["busy", "hectic", "Tránh lặp busy"]])

f("p3-prefer", "P3", "Personally, I'd prefer ___, because ___.", "Personally, I'd much rather ___, since ___.", "Cá nhân tôi thích … hơn, vì…",
  "Personally, I'd prefer the first one, because I like fresh air and quiet evenings.",
  "/ˈpɜːsənəli aɪd prɪˈfɜː ðə ˈfɜːst wʌn | bɪˈkɒz aɪ ˈlaɪk ˌfreʃ ˈeər ən ˈkwaɪət ˈiːvnɪŋz/",
  "Personally, I'd much rather live somewhere like the first place, since I value fresh air and peaceful evenings.",
  "/ˈpɜːsənəli aɪd ˌmʌtʃ ˈrɑːðə ˈlɪv ˈsʌmweə laɪk ðə ˈfɜːst ˈpleɪs | sɪns aɪ ˈvæljuː ˌfreʃ ˈeər ən ˈpiːsfl ˈiːvnɪŋz/",
  [["I'd", "/aɪd/", "= I would"], ["prefer", "/prɪˈfɜː/", "thích hơn"], ["quiet", "/ˈkwaɪət/", "yên tĩnh (2 âm tiết)"], ["would rather", "/wʊd ˈrɑːðə/", "thà, thích … hơn"], ["value", "/ˈvæljuː/", "coi trọng"]],
  ["I'd prefer A (to B)", "So sánh hai thứ dùng prefer A to B, không dùng \"than\".", "I'd prefer the first one than the second.", "I'd prefer the first one to the second."],
  [["I'd prefer the first one", "I'd much rather live somewhere like the first place", "would rather + V: nói sở thích tự nhiên; much để nhấn mạnh"], ["because", "since", "Đổi từ nối cho đa dạng"], ["I like", "I value", "value = coi trọng: chính xác hơn like"], ["quiet evenings", "peaceful evenings", "Tránh lặp quiet"]])

f("p3-choice", "P3", "If I had the choice, I would ___, because ___.", "Given the choice, I'd ___, mainly because ___.", "Nếu được chọn, tôi sẽ…, vì…",
  "If I had the choice, I would live in the quiet area, because it's better for families.",
  "/ɪf aɪ ˈhæd ðə ˈtʃɔɪs | aɪ wəd ˈlɪv ɪn ðə ˈkwaɪət ˈeəriə | bɪˈkɒz ɪts ˈbetə fə ˈfæməliz/",
  "Given the choice, I'd live in the quiet area, mainly because it's a far better environment for families.",
  "/ˈɡɪvn ðə ˈtʃɔɪs | aɪd ˈlɪv ɪn ðə ˈkwaɪət ˈeəriə | ˈmeɪnli bɪˈkɒz ɪts ə ˌfɑː ˈbetər ɪnˈvaɪrənmənt fə ˈfæməliz/",
  [["choice", "/tʃɔɪs/", "lựa chọn"], ["given the choice", "/ˈɡɪvn ðə ˈtʃɔɪs/", "nếu được chọn"], ["environment", "/ɪnˈvaɪrənmənt/", "môi trường"]],
  ["Câu điều kiện loại 2", "If + quá khứ, would + V: giả định không có thật ở hiện tại.", "If I have the choice, I would live …", "If I had the choice, I would live …"],
  [["If I had the choice, I would", "Given the choice, I'd", "Rút gọn mệnh đề If — gọn, tự nhiên"], ["because", "mainly because", "Nói rõ đây là lý do chính"], ["better for families", "a far better environment for families", "far + so sánh hơn để nhấn mạnh"]])

f("p3-experience", "P3", "For example, I ___.", "Speaking from experience, ___.", "Ví dụ, tôi…",
  "For example, I live in the countryside in Dong Nai, and I sleep really well there.",
  "/fər ɪɡˈzɑːmpl | aɪ ˈlɪv ɪn ðə ˈkʌntrisaɪd ɪn ˌdɒŋ ˈnaɪ | ən aɪ ˈsliːp ˈrɪəli ˈwel ðeə/",
  "Speaking from experience, I live in the countryside in Dong Nai, and I always sleep soundly there.",
  "/ˈspiːkɪŋ frəm ɪkˈspɪəriəns | aɪ ˈlɪv ɪn ðə ˈkʌntrisaɪd ɪn ˌdɒŋ ˈnaɪ | ən aɪ ˈɔːlweɪz ˈsliːp ˈsaʊndli ðeə/",
  [["countryside", "/ˈkʌntrisaɪd/", "vùng quê"], ["speaking from experience", "/ˈspiːkɪŋ frəm ɪkˈspɪəriəns/", "nói từ trải nghiệm"], ["sleep soundly", "/ˈsliːp ˈsaʊndli/", "ngủ ngon, ngủ sâu"]],
  ["in the countryside", "Luôn có the: in the countryside.", "I live in countryside.", "I live in the countryside."],
  [["For example,", "Speaking from experience,", "Dẫn chứng bằng trải nghiệm thật — thuyết phục hơn"], ["sleep really well", "always sleep soundly", "Cụm từ cố định sleep soundly"]])

# ---------------- PART 4 · Kể trải nghiệm & nêu ý kiến ----------------
f("p4-talk", "P4", "Well, I'd like to talk about a time when ___.", "One experience that springs to mind is ___.", "Tôi muốn kể về một lần…",
  "Well, I'd like to talk about a time when I watched a football match with my colleagues.",
  "/wel | aɪd ˈlaɪk tə ˈtɔːk əˈbaʊt ə ˈtaɪm wen aɪ ˈwɒtʃt ə ˈfʊtbɔːl ˌmætʃ wɪð maɪ ˈkɒliːɡz/",
  "One experience that springs to mind is watching a football match with my colleagues.",
  "/ˈwʌn ɪkˈspɪəriəns ðət ˈsprɪŋz tə ˈmaɪnd ɪz ˈwɒtʃɪŋ ə ˈfʊtbɔːl ˌmætʃ wɪð maɪ ˈkɒliːɡz/",
  [["I'd like to", "/aɪd ˈlaɪk tə/", "tôi muốn"], ["colleagues", "/ˈkɒliːɡz/", "đồng nghiệp"], ["spring to mind", "/ˌsprɪŋ tə ˈmaɪnd/", "chợt nghĩ đến"]],
  ["I'd like to + V", "would like + to + động từ nguyên mẫu.", "I'd like talk about …", "I'd like to talk about …"],
  [["I'd like to talk about a time when I watched", "One experience that springs to mind is watching", "Thành ngữ spring to mind — mở bài tự nhiên"]])

f("p4-happened", "P4", "It happened ___, when ___.", "It took place ___, during ___.", "Chuyện xảy ra…, khi…",
  "It happened last year, when a client from Japan visited our factory.",
  "/ɪt ˈhæpənd ˌlɑːst ˈjɪə | wen ə ˈklaɪənt frəm dʒəˈpæn ˈvɪzɪtɪd aʊə ˈfæktri/",
  "It took place last year, during a visit from a Japanese client to our factory.",
  "/ɪt ˈtʊk ˈpleɪs ˌlɑːst ˈjɪə | ˈdjʊərɪŋ ə ˈvɪzɪt frəm ə ˌdʒæpəˈniːz ˈklaɪənt tʊ aʊə ˈfæktri/",
  [["happen", "/ˈhæpən/", "xảy ra"], ["client", "/ˈklaɪənt/", "khách hàng"], ["take place", "/ˌteɪk ˈpleɪs/", "diễn ra"]],
  ["happen: không dùng bị động", "Không nói \"was happened\".", "It was happened last year.", "It happened last year."],
  [["It happened", "It took place", "Đổi từ cho đa dạng"], ["when a client from Japan visited our factory", "during a visit from a Japanese client", "Danh từ hoá (a visit from …) — đặc trưng C1"]])

f("p4-during", "P4", "During the ___, I had to ___, which ___.", "During the ___, I had to ___, which was ___.", "Trong lúc…, tôi phải…, điều đó…",
  "During the visit, I had to explain our design in English, which made me quite nervous.",
  "/ˈdjʊərɪŋ ðə ˈvɪzɪt | aɪ ˈhæd tə ɪkˈspleɪn aʊə dɪˈzaɪn ɪn ˈɪŋɡlɪʃ | wɪtʃ ˈmeɪd mi ˌkwaɪt ˈnɜːvəs/",
  "During the visit, I had to walk him through our design in English, which was quite nerve-racking.",
  "/ˈdjʊərɪŋ ðə ˈvɪzɪt | aɪ ˈhæd tə ˈwɔːk ɪm θruː aʊə dɪˈzaɪn ɪn ˈɪŋɡlɪʃ | wɪtʃ wəz ˌkwaɪt ˈnɜːv ˌrækɪŋ/",
  [["explain", "/ɪkˈspleɪn/", "giải thích"], ["walk sb through", "/ˈwɔːk … θruː/", "giải thích từng bước cho ai"], ["nerve-racking", "/ˈnɜːv ˌrækɪŋ/", "căng thẳng, hồi hộp"]],
  [", which (thay cho cả mệnh đề trước)", "which ở đây thay cho cả việc \"phải giải thích bằng tiếng Anh\"; không dùng that sau dấu phẩy.", "…, that made me quite nervous.", "…, which made me quite nervous."],
  [["explain our design", "walk him through our design", "walk sb through: giải thích từng bước — rất hay dùng khi làm việc"], ["made me quite nervous", "was quite nerve-racking", "Tính từ C1 tả trải nghiệm"]])

f("p4-felt", "P4", "As for how I felt, ___.", "As for my feelings, it was a mix of ___ and ___.", "Còn về cảm giác của tôi…",
  "As for how I felt, I was nervous but excited at the same time.",
  "/əz fə ˈhaʊ aɪ ˈfelt | aɪ wəz ˈnɜːvəs bət ɪkˈsaɪtɪd ət ðə ˌseɪm ˈtaɪm/",
  "As for my feelings, it was a mix of nerves and excitement.",
  "/əz fə maɪ ˈfiːlɪŋz | ɪt wəz ə ˈmɪks əv ˈnɜːvz ən ɪkˈsaɪtmənt/",
  [["nervous", "/ˈnɜːvəs/", "hồi hộp"], ["excited", "/ɪkˈsaɪtɪd/", "háo hức"], ["a mix of", "/ə ˈmɪks əv/", "sự pha trộn giữa"]],
  ["-ed (cảm xúc của mình) · -ing (tính chất của việc)", "I was excited (tôi háo hức) — the match was exciting (trận đấu hấp dẫn).", "I was exciting.", "I was excited."],
  [["I was nervous but excited at the same time", "it was a mix of nerves and excitement", "Danh từ hoá cảm xúc (nerves, excitement) — gọn, C1"]])

f("p4-moment", "P4", "But when ___, I felt ___.", "The moment ___, I was ___.", "Nhưng khi…, tôi cảm thấy…",
  "But when our team finally scored, I felt so happy and proud.",
  "/bət wen aʊə ˈtiːm ˈfaɪnəli ˈskɔːd | aɪ ˈfelt ˌsəʊ ˈhæpi ən ˈpraʊd/",
  "The moment our team finally scored, I was overjoyed and incredibly proud.",
  "/ðə ˈməʊmənt aʊə ˈtiːm ˈfaɪnəli ˈskɔːd | aɪ wəz ˌəʊvəˈdʒɔɪd ən ɪnˈkredəbli ˈpraʊd/",
  [["score", "/skɔː/", "ghi bàn"], ["proud", "/praʊd/", "tự hào"], ["the moment", "/ðə ˈməʊmənt/", "ngay khi"], ["overjoyed", "/ˌəʊvəˈdʒɔɪd/", "vui sướng tột độ"]],
  ["feel + tính từ", "felt happy (tính từ), không dùng trạng từ happily.", "I felt so happily.", "I felt so happy."],
  [["But when", "The moment", "The moment + mệnh đề = ngay khi: kể chuyện kịch tính hơn"], ["so happy", "overjoyed", "Tính từ mạnh thay cho so + tính từ"]])

f("p4-reminded", "P4", "It reminded me that ___.", "It made me realise just how ___.", "Nó nhắc tôi rằng…",
  "It reminded me that sports can bring people together.",
  "/ɪt rɪˈmaɪndɪd mi ðət ˈspɔːts kən ˈbrɪŋ ˈpiːpl təˈɡeðə/",
  "It made me realise just how much sport can bring people together.",
  "/ɪt ˈmeɪd mi ˈrɪəlaɪz dʒəst ˌhaʊ ˈmʌtʃ ˈspɔːt kən ˈbrɪŋ ˈpiːpl təˈɡeðə/",
  [["remind", "/rɪˈmaɪnd/", "nhắc nhở"], ["bring together", "/ˌbrɪŋ təˈɡeðə/", "gắn kết"], ["realise", "/ˈrɪəlaɪz/", "nhận ra"]],
  ["remind + người + that …", "remind luôn có tân ngữ chỉ người: remind me that …", "It reminded that sports …", "It reminded me that sports …"],
  [["It reminded me that", "It made me realise just how much", "make sb realise + just how much: nhấn mạnh mức độ"], ["sports", "sport", "Tiếng Anh-Anh: sport (không đếm được) chỉ thể thao nói chung"]])

f("p4-whether", "P4", "Finally, as for whether ___, I really think ___.", "Finally, as to whether ___, I'd say ___.", "Cuối cùng, về việc liệu … có …, tôi thật sự nghĩ…",
  "Finally, as for whether watching sports events is important, I really think it is.",
  "/ˈfaɪnəli | əz fə ˈweðə ˈwɒtʃɪŋ ˈspɔːts ɪˌvents ɪz ɪmˈpɔːtnt | aɪ ˈrɪəli ˈθɪŋk ɪt ˈɪz/",
  "Finally, as to whether watching sports events matters, I'd say it definitely does.",
  "/ˈfaɪnəli | əz tə ˈweðə ˈwɒtʃɪŋ ˈspɔːts ɪˌvents ˈmætəz | aɪd ˈseɪ ɪt ˈdefɪnətli ˈdʌz/",
  [["whether", "/ˈweðə/", "liệu … có … không"], ["matter (v)", "/ˈmætə/", "quan trọng, có ý nghĩa"], ["definitely", "/ˈdefɪnətli/", "chắc chắn"]],
  ["Trả lời gọn bằng trợ động từ", "I think it is / it does — không lặp lại cả câu.", "I really think it is important watching sports.", "I really think it is."],
  [["as for whether", "as to whether", "Cách nói trang trọng hơn"], ["is important", "matters", "Động từ matter thay cho be important"], ["I really think it is", "I'd say it definitely does", "I'd say: nêu ý kiến mềm mỏng nhưng chắc chắn"]])

# ---------------- WRITING · Email & trả lời ngắn (câu mẫu = câu trả lời THẬT trong data/writing-tests.js) ----------------
def fw(id, b2, c1, vi, eg, ipa, c1eg, c1ipa, w, c1w, gr, up):
    F.append(dict(id=id, part="WS" if id.startswith("w-") else "WE", b2=b2, c1=c1, vi=vi, eg=eg, ipa=ipa, c1eg=c1eg, c1ipa=c1ipa, w=w, c1w=c1w, gr=gr, up=up))

# Q3 · trả lời ngắn: khuyên (A), ý kiến (O), lý do (R) · Q2 · thói quen
fw("w-ifiwere", "If I were you, I'd ___, because ___.", "If I were in your shoes, I'd ___, as ___.", "Nếu tôi là bạn, tôi sẽ…, vì…",
  "If I were you, I'd prepare carefully and practise every day, because it'll make you more confident.",
  "/ɪf aɪ wə ˈjuː | aɪd prɪˈpeə ˈkeəfəli ən ˈpræktɪs ˈevri ˈdeɪ | bɪˈkɒz ɪtl ˈmeɪk ju ˌmɔː ˈkɒnfɪdənt/",
  "If I were in your shoes, I'd prepare thoroughly and practise daily, as it'll really boost your confidence.",
  "/ɪf aɪ wər ɪn jɔː ˈʃuːz | aɪd prɪˈpeə ˈθʌrəli ən ˈpræktɪs ˈdeɪli | əz ɪtl ˈrɪəli ˌbuːst jɔː ˈkɒnfɪdəns/",
  [["If I were you", "/ɪf aɪ wə ˈjuː/", "nếu tôi là bạn"], ["prepare", "/prɪˈpeə/", "chuẩn bị"], ["confident", "/ˈkɒnfɪdənt/", "tự tin"]],
  [["in your shoes", "/ɪn jɔː ˈʃuːz/", "ở vào hoàn cảnh của bạn"], ["thoroughly", "/ˈθʌrəli/", "kỹ lưỡng"], ["boost your confidence", "/ˌbuːst jɔː ˈkɒnfɪdəns/", "tăng sự tự tin"]],
  ["If I were you, I'd + V", "Câu điều kiện loại 2 để khuyên: dùng were cho mọi ngôi, sau I'd là động từ nguyên mẫu.", "If I was you, I'd to prepare …", "If I were you, I'd prepare …"],
  [["If I were you", "If I were in your shoes", "Thành ngữ quen thuộc, tự nhiên hơn"], ["carefully … every day", "thoroughly … daily", "Từ chính xác, gọn hơn"], ["make you more confident", "really boost your confidence", "Collocation: boost your confidence"]])

fw("w-couldalso", "You could also ___, which ___.", "It might also be worth ___, which ___.", "Bạn cũng có thể…, điều này…",
  "You could also practise in front of a few friends, which really works.",
  "/ju kəd ˈɔːlsəʊ ˈpræktɪs ɪn ˈfrʌnt əv ə ˈfjuː ˈfrendz | wɪtʃ ˈrɪəli ˈwɜːks/",
  "It might also be worth rehearsing in front of a few friends, which really pays off.",
  "/ɪt maɪt ˈɔːlsəʊ bi ˈwɜːθ rɪˈhɜːsɪŋ ɪn ˈfrʌnt əv ə ˈfjuː ˈfrendz | wɪtʃ ˈrɪəli ˈpeɪz ˈɒf/",
  [["could also", "/kəd ˈɔːlsəʊ/", "cũng có thể"], ["in front of", "/ɪn ˈfrʌnt əv/", "trước mặt"], ["work (v)", "/wɜːk/", "có hiệu quả"]],
  [["be worth + V-ing", "/bi ˈwɜːθ/", "đáng để làm gì"], ["rehearse", "/rɪˈhɜːs/", "tập dượt"], ["pay off", "/ˌpeɪ ˈɒf/", "mang lại kết quả"]],
  ["You could + V", "could + động từ nguyên mẫu: gợi ý nhẹ nhàng.", "You could also practising …", "You could also practise …"],
  [["You could also practise", "It might also be worth rehearsing", "be worth + V-ing: gợi ý lịch sự, khéo"], ["really works", "really pays off", "pay off: mang lại kết quả xứng đáng"]])

fw("w-partly", "I partly agree.", "I agree up to a point.", "Tôi đồng ý một phần.",
  "I partly agree.", "/aɪ ˈpɑːtli əˈɡriː/",
  "I agree up to a point.", "/aɪ əˈɡriː ˌʌp tʊ ə ˈpɔɪnt/",
  [["partly", "/ˈpɑːtli/", "một phần"], ["agree", "/əˈɡriː/", "đồng ý"]],
  [["up to a point", "/ˌʌp tʊ ə ˈpɔɪnt/", "ở một mức độ nào đó"]],
  ["agree là động từ", "Nói I agree — không nói \"I am agree\".", "I am partly agree.", "I partly agree."],
  [["I partly agree", "I agree up to a point", "Thành ngữ nêu sự đồng ý có giới hạn"]])

fw("w-onehand", "On the one hand, ___, which is great.", "On the one hand, ___, which is a real plus.", "Một mặt…, điều này rất tốt.",
  "On the one hand, technology helps us work and learn, which is great.",
  "/ɒn ðə ˈwʌn ˈhænd | tekˈnɒlədʒi ˈhelps əs ˈwɜːk ən ˈlɜːn | wɪtʃ ɪz ˈɡreɪt/",
  "On the one hand, technology enables us to work and learn more efficiently, which is a real plus.",
  "/ɒn ðə ˈwʌn ˈhænd | tekˈnɒlədʒi ɪˈneɪblz əs tə ˈwɜːk ən ˈlɜːn ˌmɔːr ɪˈfɪʃntli | wɪtʃ ɪz ə ˈrɪəl ˈplʌs/",
  [["on the one hand", "/ɒn ðə ˈwʌn ˈhænd/", "một mặt"], ["technology", "/tekˈnɒlədʒi/", "công nghệ"]],
  [["enable sb to", "/ɪˈneɪbl/", "giúp ai có thể"], ["efficiently", "/ɪˈfɪʃntli/", "một cách hiệu quả"], ["a real plus", "/ə ˈrɪəl ˈplʌs/", "một điểm cộng lớn"]],
  ["help + người + V", "help us work (to có thể bỏ) — không dùng V-ing.", "technology helps us working", "technology helps us work"],
  [["helps us work and learn", "enables us to work and learn more efficiently", "enable sb to + V: trang trọng, chính xác"], ["which is great", "which is a real plus", "Cụm danh từ thay cho tính từ đơn giản"]])

fw("w-otherhand", "On the other hand, ___.", "That said, ___.", "Mặt khác…",
  "On the other hand, too much screen time is bad for us.",
  "/ɒn ði ˈʌðə ˈhænd | ˌtuː ˈmʌtʃ ˈskriːn taɪm ɪz ˈbæd fər ʌs/",
  "That said, excessive screen time can take a toll on our health.",
  "/ˈðæt ˈsed | ɪkˈsesɪv ˈskriːn taɪm kən ˌteɪk ə ˈtəʊl ɒn aʊə ˈhelθ/",
  [["on the other hand", "/ɒn ði ˈʌðə ˈhænd/", "mặt khác"], ["too much", "/ˌtuː ˈmʌtʃ/", "quá nhiều"], ["screen time", "/ˈskriːn taɪm/", "thời gian dùng màn hình"]],
  [["that said", "/ˈðæt ˈsed/", "dù vậy"], ["excessive", "/ɪkˈsesɪv/", "quá mức"], ["take a toll on", "/ˌteɪk ə ˈtəʊl ɒn/", "gây hại cho"]],
  ["too much + không đếm được · too many + đếm được", "too much screen time — too many apps.", "too many screen time", "too much screen time"],
  [["On the other hand", "That said", "Từ nối gọn, tự nhiên khi chuyển ý"], ["too much", "excessive", "Tính từ trang trọng"], ["is bad for us", "can take a toll on our health", "Thành ngữ C1: take a toll on"]])

fw("w-balance", "So balance is the key.", "Ultimately, it's all about striking the right balance.", "Vì vậy cân bằng là điều then chốt.",
  "So balance is the key.", "/səʊ ˈbæləns ɪz ðə ˈkiː/",
  "Ultimately, it's all about striking the right balance.", "/ˈʌltɪmətli | ɪts ˈɔːl əˌbaʊt ˈstraɪkɪŋ ðə ˌraɪt ˈbæləns/",
  [["balance", "/ˈbæləns/", "sự cân bằng"], ["the key", "/ðə ˈkiː/", "điều then chốt"]],
  [["ultimately", "/ˈʌltɪmətli/", "suy cho cùng"], ["strike the right balance", "/ˌstraɪk ðə ˌraɪt ˈbæləns/", "giữ được sự cân bằng hợp lý"]],
  ["balance nói chung: không có a", "Nói chung chung: balance is the key — không thêm a.", "So a balance is the key.", "So balance is the key."],
  [["So", "Ultimately,", "Từ nối chốt ý trang trọng hơn"], ["balance is the key", "it's all about striking the right balance", "Collocation: strike a balance"]])

fw("w-reasons", "Yes, I think it's ___, for two main reasons.", "Yes, I'd say it's ___, for two key reasons.", "Vâng, tôi nghĩ việc đó…, vì hai lý do chính.",
  "Yes, I think it's really important, for two main reasons.",
  "/jes | aɪ ˈθɪŋk ɪts ˈrɪəli ɪmˈpɔːtnt | fə ˈtuː ˌmeɪn ˈriːznz/",
  "Yes, I'd say it's absolutely essential, for two key reasons.",
  "/jes | aɪd ˈseɪ ɪts ˌæbsəluːtli ɪˈsenʃl | fə ˈtuː ˌkiː ˈriːznz/",
  [["important", "/ɪmˈpɔːtnt/", "quan trọng"], ["two main reasons", "/ˌtuː ˌmeɪn ˈriːznz/", "hai lý do chính"]],
  [["I'd say", "/aɪd ˈseɪ/", "tôi cho rằng"], ["absolutely essential", "/ˌæbsəluːtli ɪˈsenʃl/", "hết sức cần thiết"], ["key", "/kiː/", "then chốt, chính"]],
  ["for + số + reasons", "Nêu số lý do: for two main reasons (danh từ số nhiều).", "for two main reason", "for two main reasons"],
  [["I think", "I'd say", "Nêu ý kiến tự tin mà vẫn mềm"], ["really important", "absolutely essential", "Trạng từ + tính từ mạnh"], ["main", "key", "Đổi từ cho đa dạng"]])

fw("w-usually", "I usually ___, because it helps me ___.", "I tend to ___, as it helps me ___.", "Tôi thường…, vì nó giúp tôi…",
  "I usually read books at home in the evening, because it helps me relax after work.",
  "/aɪ ˈjuːʒuəli ˈriːd ˈbʊks ət ˈhəʊm ɪn ði ˈiːvnɪŋ | bɪˈkɒz ɪt ˈhelps mi rɪˈlæks ˌɑːftə ˈwɜːk/",
  "I tend to curl up with a book at home in the evening, as it helps me unwind after work.",
  "/aɪ ˈtend tə ˌkɜːl ˈʌp wɪð ə ˈbʊk ət ˈhəʊm ɪn ði ˈiːvnɪŋ | əz ɪt ˈhelps mi ʌnˈwaɪnd ˌɑːftə ˈwɜːk/",
  [["usually", "/ˈjuːʒuəli/", "thường"], ["relax", "/rɪˈlæks/", "thư giãn"], ["after work", "/ˌɑːftə ˈwɜːk/", "sau giờ làm"]],
  [["tend to", "/ˈtend tə/", "thường có xu hướng"], ["curl up with a book", "/ˌkɜːl ˈʌp wɪð ə ˈbʊk/", "cuộn mình đọc sách"], ["unwind", "/ʌnˈwaɪnd/", "xả stress, thư giãn"]],
  ["Trạng từ tần suất đứng trước động từ thường", "I usually read — usually đứng giữa chủ ngữ và động từ.", "I read usually books …", "I usually read books …"],
  [["I usually", "I tend to", "Nói thói quen tự nhiên hơn"], ["read books", "curl up with a book", "Cụm sinh động, gợi hình"], ["because … relax", "as … unwind", "as thay because; unwind thay relax"]])

fw("w-thatswhy", "That's why ___.", "That's precisely why ___.", "Đó là lý do…",
  "That's why I still love science.", "/ˈðæts waɪ aɪ ˈstɪl ˈlʌv ˈsaɪəns/",
  "That's precisely why I've never lost my passion for science.", "/ˈðæts prɪˈsaɪsli waɪ aɪv ˈnevə ˈlɒst maɪ ˈpæʃn fə ˈsaɪəns/",
  [["that's why", "/ˈðæts waɪ/", "đó là lý do"], ["still", "/stɪl/", "vẫn"]],
  [["precisely", "/prɪˈsaɪsli/", "chính xác là"], ["lose your passion for", "/ˌluːz jɔː ˈpæʃn fə/", "mất niềm say mê với"]],
  ["That's why (kết quả) · That's because (nguyên nhân)", "That's why + mệnh đề: nói KẾT QUẢ. That's because + mệnh đề: nói NGUYÊN NHÂN. Không ghép hai từ với nhau.", "That's why because I love science.", "That's why I still love science."],
  [["That's why", "That's precisely why", "Trạng từ nhấn mạnh — chốt ý mạnh hơn"], ["I still love science", "I've never lost my passion for science", "Hiện tại hoàn thành + cụm danh từ: diễn đạt sâu hơn"]])

fw("w-tworeasons", "I think there are two main reasons.", "I'd put it down to two main factors.", "Tôi nghĩ có hai lý do chính.",
  "I think there are two main reasons.", "/aɪ ˈθɪŋk ðər ə ˈtuː ˌmeɪn ˈriːznz/",
  "I'd put it down to two main factors.", "/aɪd ˌpʊt ɪt ˈdaʊn tə ˈtuː ˌmeɪn ˈfæktəz/",
  [["there are", "/ðər ˈɑː/", "có (số nhiều)"], ["reasons", "/ˈriːznz/", "lý do"]],
  [["put sth down to", "/ˌpʊt … ˈdaʊn tə/", "cho rằng là do"], ["factors", "/ˈfæktəz/", "yếu tố"]],
  ["There are + danh từ số nhiều", "two main reasons (số nhiều) → there are.", "I think there is two main reasons.", "I think there are two main reasons."],
  [["I think there are two main reasons", "I'd put it down to two main factors", "put sth down to: giải thích nguyên nhân kiểu C1"]])

# Q4 · email thân mật (4a)
fw("e-heard", "Have you heard about ___?", "Did you catch the news about ___?", "Cậu đã nghe tin về … chưa?",
  "Have you heard about the club's plan to attract more young members?",
  "/həv ju ˈhɜːd əˌbaʊt ðə ˈklʌbz ˈplæn tʊ əˈtrækt ˌmɔː ˌjʌŋ ˈmembəz/",
  "Did you catch the news about the club's plan to attract more young members?",
  "/dɪd ju ˈkætʃ ðə ˈnjuːz əˌbaʊt ðə ˈklʌbz ˈplæn tʊ əˈtrækt ˌmɔː ˌjʌŋ ˈmembəz/",
  [["hear about", "/ˈhɪər əˌbaʊt/", "nghe tin về"], ["attract", "/əˈtrækt/", "thu hút"], ["members", "/ˈmembəz/", "thành viên"]],
  [["catch the news", "/ˌkætʃ ðə ˈnjuːz/", "nghe được tin"]],
  ["Have you + V3 (heard)?", "Hiện tại hoàn thành để hỏi về tin vừa có: heard là quá khứ phân từ của hear.", "Have you hear about …?", "Have you heard about …?"],
  [["Have you heard about", "Did you catch the news about", "Cách mở thư thân mật, tự nhiên của người bản xứ"]])

fw("e-excited", "I'm quite excited about it, because ___.", "I'm really thrilled about it, as ___.", "Mình khá háo hức về chuyện này, vì…",
  "I'm quite excited about it, because we really need some new faces.",
  "/aɪm ˌkwaɪt ɪkˈsaɪtɪd əˈbaʊt ɪt | bɪˈkɒz wi ˈrɪəli ˈniːd səm ˌnjuː ˈfeɪsɪz/",
  "I'm really thrilled about it, as we could really do with some new faces.",
  "/aɪm ˈrɪəli ˈθrɪld əˈbaʊt ɪt | əz wi kəd ˈrɪəli ˈduː wɪð səm ˌnjuː ˈfeɪsɪz/",
  [["excited about", "/ɪkˈsaɪtɪd əˈbaʊt/", "háo hức về"], ["new faces", "/ˌnjuː ˈfeɪsɪz/", "gương mặt mới"]],
  [["thrilled", "/θrɪld/", "rất phấn khởi"], ["could do with", "/kəd ˈduː wɪð/", "đang cần, rất muốn có"]],
  ["-ed tả cảm xúc của mình", "I'm excited (tôi háo hức) — không nói I'm exciting (tôi gây hào hứng).", "I'm quite exciting about it.", "I'm quite excited about it."],
  [["quite excited", "really thrilled", "Tính từ mạnh hơn"], ["because", "as", "Đổi từ nối"], ["we really need", "we could really do with", "could do with: cách nói thân mật, tự nhiên"]])

fw("e-worried", "I'm a bit worried about it, because ___.", "I have mixed feelings about it, since ___.", "Mình hơi lo về chuyện này, vì…",
  "I'm a bit worried about it, because many members cannot pay that much.",
  "/aɪm ə ˈbɪt ˈwʌrid əˈbaʊt ɪt | bɪˈkɒz ˈmeni ˈmembəz ˈkænɒt ˈpeɪ ˈðæt ˈmʌtʃ/",
  "I have mixed feelings about it, since many members simply can't afford that much.",
  "/aɪ həv ˌmɪkst ˈfiːlɪŋz əˈbaʊt ɪt | sɪns ˈmeni ˈmembəz ˈsɪmpli ˈkɑːnt əˈfɔːd ˈðæt ˈmʌtʃ/",
  [["worried about", "/ˈwʌrid əˈbaʊt/", "lo lắng về"], ["a bit", "/ə ˈbɪt/", "hơi"], ["that much", "/ˈðæt ˈmʌtʃ/", "nhiều đến thế"]],
  [["mixed feelings", "/ˌmɪkst ˈfiːlɪŋz/", "cảm xúc lẫn lộn"], ["afford", "/əˈfɔːd/", "đủ tiền chi trả"], ["simply", "/ˈsɪmpli/", "đơn giản là"]],
  ["worried about + danh từ", "worried đi với about.", "I'm a bit worried for it.", "I'm a bit worried about it."],
  [["I'm a bit worried", "I have mixed feelings", "Nêu lo ngại khéo léo, không tiêu cực"], ["cannot pay", "simply can't afford", "afford = đủ tiền chi trả: chính xác hơn pay"]])

fw("e-should", "I think we should ___.", "Wouldn't it be better to ___?", "Mình nghĩ chúng ta nên…",
  "I think we should hold a sponsor event instead.",
  "/aɪ ˈθɪŋk wi ʃəd ˈhəʊld ə ˈspɒnsər ɪˌvent ɪnˈsted/",
  "Wouldn't it be better to hold a sponsor event instead?",
  "/ˈwʊdnt ɪt bi ˈbetə tə ˈhəʊld ə ˈspɒnsər ɪˌvent ɪnˈsted/",
  [["should", "/ʃʊd/", "nên"], ["hold an event", "/ˌhəʊld ən ɪˈvent/", "tổ chức sự kiện"], ["sponsor", "/ˈspɒnsə/", "nhà tài trợ"], ["instead", "/ɪnˈsted/", "thay vào đó"]],
  [["Wouldn't it be better to", "/ˈwʊdnt ɪt bi ˈbetə tə/", "chẳng phải sẽ tốt hơn nếu"]],
  ["should + V nguyên mẫu", "Sau should là động từ nguyên mẫu, không có to.", "we should to hold …", "we should hold …"],
  [["I think we should", "Wouldn't it be better to", "Câu hỏi phủ định để đề xuất — lịch sự, thuyết phục"]])

fw("e-thatway", "That way, ___.", "That way, nobody would miss out on ___.", "Như vậy thì…",
  "That way, everyone can still enjoy the club.",
  "/ˈðæt ˈweɪ | ˈevriwʌn kən ˈstɪl ɪnˈdʒɔɪ ðə ˈklʌb/",
  "That way, nobody would miss out on what the club has to offer.",
  "/ˈðæt ˈweɪ | ˈnəʊbədi wəd ˌmɪs ˈaʊt ɒn ˈwɒt ðə ˈklʌb həz tʊ ˈɒfə/",
  [["that way", "/ˈðæt ˈweɪ/", "như vậy thì"], ["still", "/stɪl/", "vẫn"], ["enjoy", "/ɪnˈdʒɔɪ/", "tận hưởng, vui với"]],
  [["miss out on", "/ˌmɪs ˈaʊt ɒn/", "bỏ lỡ"], ["what … has to offer", "/wɒt … həz tʊ ˈɒfə/", "những gì … mang lại"]],
  ["enjoy + tân ngữ", "enjoy luôn cần tân ngữ: enjoy the club / enjoy it — không dừng ở enjoy.", "everyone can still enjoy.", "everyone can still enjoy the club."],
  [["everyone can still enjoy the club", "nobody would miss out on what the club has to offer", "Đảo góc nhìn bằng phủ định — nhấn mạnh lợi ích"]])

fw("e-writeback", "Write back soon!", "Drop me a line when you get a chance!", "Nhớ trả lời mình sớm nhé!",
  "Write back soon!", "/ˌraɪt ˈbæk ˈsuːn/",
  "Drop me a line when you get a chance!", "/ˌdrɒp mi ə ˈlaɪn wen ju ˌɡet ə ˈtʃɑːns/",
  [["write back", "/ˌraɪt ˈbæk/", "viết thư trả lời"]],
  [["drop sb a line", "/ˌdrɒp … ə ˈlaɪn/", "nhắn vài dòng cho ai"], ["when you get a chance", "/wen ju ˌɡet ə ˈtʃɑːns/", "khi nào bạn rảnh"]],
  ["Câu mệnh lệnh thân mật", "Kết thư bạn bè: động từ nguyên mẫu đứng đầu. Thư trang trọng thì dùng I look forward to hearing from you.", "Please you write back soon!", "Write back soon!"],
  [["Write back soon!", "Drop me a line when you get a chance!", "Thành ngữ thân mật, nhẹ nhàng hơn"]])

# Q4 · email trang trọng (4b) — dùng được ngay cho email với khách hàng
fw("f-respond", "I am writing in response to your recent email about ___.", "I am writing with regard to your recent email concerning ___.", "Tôi viết thư này để phản hồi email gần đây của anh/chị về…",
  "I am writing in response to your recent email about attracting more young members to our debate club.",
  "/aɪ əm ˈraɪtɪŋ ɪn rɪˈspɒns tə jɔː ˈriːsnt ˈiːmeɪl əˌbaʊt əˈtræktɪŋ ˌmɔː ˌjʌŋ ˈmembəz tʊ aʊə dɪˈbeɪt ˌklʌb/",
  "I am writing with regard to your recent email concerning the plan to attract more young members to our debate club.",
  "/aɪ əm ˈraɪtɪŋ wɪð rɪˈɡɑːd tə jɔː ˈriːsnt ˈiːmeɪl kənˈsɜːnɪŋ ðə ˈplæn tʊ əˈtrækt ˌmɔː ˌjʌŋ ˈmembəz tʊ aʊə dɪˈbeɪt ˌklʌb/",
  [["in response to", "/ɪn rɪˈspɒns tə/", "để phản hồi"], ["recent", "/ˈriːsnt/", "gần đây"], ["attract", "/əˈtrækt/", "thu hút"]],
  [["with regard to", "/wɪð rɪˈɡɑːd tə/", "liên quan đến (trang trọng)"], ["concerning", "/kənˈsɜːnɪŋ/", "về việc"]],
  ["in response to + danh từ", "to ở đây là giới từ, nên sau nó là danh từ (your email), không phải động từ.", "in response to reply your email", "in response to your recent email"],
  [["in response to", "with regard to", "Cụm trang trọng mở đầu thư"], ["about attracting", "concerning the plan to attract", "concerning + danh từ: văn phong công việc"]])

fw("f-share", "I was really excited to hear about ___, so I would like to share a few thoughts.", "I was delighted to learn of ___, and I would welcome the chance to share a few thoughts.", "Tôi rất hào hứng khi nghe về…, nên tôi muốn chia sẻ vài suy nghĩ.",
  "I was really excited to hear about this plan, so I would like to share a few thoughts.",
  "/aɪ wəz ˈrɪəli ɪkˈsaɪtɪd tə ˈhɪər əˌbaʊt ðɪs ˈplæn | səʊ aɪ wəd ˈlaɪk tə ˈʃeər ə ˈfjuː ˈθɔːts/",
  "I was delighted to learn of this plan, and I would welcome the chance to share a few thoughts.",
  "/aɪ wəz dɪˈlaɪtɪd tə ˈlɜːn əv ðɪs ˈplæn | ən aɪ wəd ˈwelkəm ðə ˈtʃɑːns tə ˈʃeər ə ˈfjuː ˈθɔːts/",
  [["share", "/ʃeə/", "chia sẻ"], ["a few thoughts", "/ə ˈfjuː ˈθɔːts/", "vài suy nghĩ"], ["would like to", "/wəd ˈlaɪk tə/", "muốn (lịch sự)"]],
  [["delighted", "/dɪˈlaɪtɪd/", "rất vui mừng"], ["learn of", "/ˈlɜːn əv/", "biết tin về"], ["welcome the chance", "/ˈwelkəm ðə ˈtʃɑːns/", "rất mong có dịp"]],
  ["a few + danh từ số nhiều", "a few thoughts (vài, đếm được) — a little + không đếm được.", "a few thought", "a few thoughts"],
  [["really excited", "delighted", "Tính từ trang trọng cho thư công việc"], ["hear about", "learn of", "Văn phong trang trọng"], ["so I would like to", "and I would welcome the chance to", "Lịch sự, khiêm tốn hơn"]])

fw("f-although", "Although I understand ___, I feel a little worried, so ___.", "While I fully appreciate ___, I do have some concerns, so ___.", "Mặc dù tôi hiểu…, tôi hơi lo, nên…",
  "Although I understand why this change is being made, I feel a little worried, so I would like to share a few thoughts.",
  "/ɔːlˈðəʊ aɪ ˌʌndəˈstænd waɪ ðɪs ˈtʃeɪndʒ ɪz ˈbiːɪŋ ˈmeɪd | aɪ fiːl ə ˈlɪtl ˈwʌrid | səʊ aɪ wəd ˈlaɪk tə ˈʃeər ə ˈfjuː ˈθɔːts/",
  "While I fully appreciate why this change is being made, I do have some concerns, so I would like to share a few thoughts.",
  "/waɪl aɪ ˌfʊli əˈpriːʃieɪt waɪ ðɪs ˈtʃeɪndʒ ɪz ˈbiːɪŋ ˈmeɪd | aɪ ˈduː həv səm kənˈsɜːnz | səʊ aɪ wəd ˈlaɪk tə ˈʃeər ə ˈfjuː ˈθɔːts/",
  [["although", "/ɔːlˈðəʊ/", "mặc dù"], ["understand", "/ˌʌndəˈstænd/", "hiểu"], ["is being made", "/ɪz ˈbiːɪŋ ˈmeɪd/", "đang được thực hiện"]],
  [["fully appreciate", "/ˌfʊli əˈpriːʃieɪt/", "hoàn toàn thấu hiểu"], ["concerns", "/kənˈsɜːnz/", "mối lo ngại"], ["I do have", "/aɪ ˈduː hæv/", "tôi thật sự có (nhấn mạnh)"]],
  ["Although …, … (không thêm but)", "Although đã nối hai vế, không dùng thêm but.", "Although I understand …, but I feel worried.", "Although I understand …, I feel worried."],
  [["Although I understand", "While I fully appreciate", "Thấu hiểu trước khi phản đối — rất khéo trong thư công việc"], ["I feel a little worried", "I do have some concerns", "do để nhấn mạnh; concerns trang trọng hơn worried"]])

fw("f-benefits", "In my opinion, ___ has two main benefits.", "In my view, ___ would offer two key benefits.", "Theo tôi, … có hai lợi ích chính.",
  "In my opinion, a sponsor event has two main benefits.",
  "/ɪn maɪ əˈpɪnjən | ə ˈspɒnsər ɪˌvent həz ˈtuː ˌmeɪn ˈbenɪfɪts/",
  "In my view, a sponsor event would offer two key benefits.",
  "/ɪn maɪ ˈvjuː | ə ˈspɒnsər ɪˌvent wəd ˈɒfə ˈtuː ˌkiː ˈbenɪfɪts/",
  [["in my opinion", "/ɪn maɪ əˈpɪnjən/", "theo tôi"], ["benefits", "/ˈbenɪfɪts/", "lợi ích"], ["sponsor event", "/ˈspɒnsər ɪˌvent/", "sự kiện tài trợ"]],
  [["in my view", "/ɪn maɪ ˈvjuː/", "theo quan điểm của tôi"], ["offer", "/ˈɒfə/", "mang lại"], ["key", "/kiː/", "then chốt"]],
  ["Chủ ngữ số ít + has", "a sponsor event (số ít) → has, không phải have.", "a sponsor event have two main benefits", "a sponsor event has two main benefits"],
  [["In my opinion", "In my view", "Đổi cụm cho đa dạng"], ["has", "would offer", "would: đề xuất chưa xảy ra — chính xác hơn"], ["main", "key", "Đổi từ"]])

fw("f-firstly", "Firstly, it ___, which is good for the whole club.", "First of all, it ___, which benefits the club as a whole.", "Thứ nhất, nó…, điều này tốt cho cả câu lạc bộ.",
  "Firstly, it helps members learn new things, which is good for the whole club.",
  "/ˈfɜːstli | ɪt ˈhelps ˈmembəz ˈlɜːn ˌnjuː ˈθɪŋz | wɪtʃ ɪz ˈɡʊd fə ðə ˌhəʊl ˈklʌb/",
  "First of all, it enables members to broaden their knowledge, which benefits the club as a whole.",
  "/ˌfɜːst əv ˈɔːl | ɪt ɪˈneɪblz ˈmembəz tə ˈbrɔːdn ðeə ˈnɒlɪdʒ | wɪtʃ ˈbenɪfɪts ðə ˈklʌb əz ə ˈhəʊl/",
  [["firstly", "/ˈfɜːstli/", "thứ nhất"], ["the whole", "/ðə ˈhəʊl/", "toàn bộ"]],
  [["broaden their knowledge", "/ˈbrɔːdn ðeə ˈnɒlɪdʒ/", "mở rộng kiến thức"], ["benefit (v)", "/ˈbenɪfɪt/", "có lợi cho"], ["as a whole", "/əz ə ˈhəʊl/", "nói chung, cả tập thể"]],
  [", which (thay cả mệnh đề)", "which thay cho cả ý trước (việc giúp thành viên học điều mới); không dùng that sau dấu phẩy.", "…, that is good for the whole club.", "…, which is good for the whole club."],
  [["helps members learn new things", "enables members to broaden their knowledge", "Cụm động từ + danh từ trang trọng"], ["which is good for the whole club", "which benefits the club as a whole", "Động từ benefit thay cho is good for"]])

fw("f-secondly", "Secondly, it ___, so nobody feels left out.", "Secondly, it ___, ensuring that nobody feels left out.", "Thứ hai, nó…, nên không ai cảm thấy bị bỏ rơi.",
  "Secondly, it brings members closer together, so nobody feels left out.",
  "/ˈsekəndli | ɪt ˈbrɪŋz ˈmembəz ˌkləʊsə təˈɡeðə | səʊ ˈnəʊbədi ˈfiːlz ˌleft ˈaʊt/",
  "Secondly, it strengthens the bonds between members, ensuring that nobody feels left out.",
  "/ˈsekəndli | ɪt ˈstreŋθənz ðə ˈbɒndz bɪˈtwiːn ˈmembəz | ɪnˈʃʊərɪŋ ðət ˈnəʊbədi ˈfiːlz ˌleft ˈaʊt/",
  [["closer together", "/ˌkləʊsə təˈɡeðə/", "gắn bó hơn"], ["feel left out", "/ˌfiːl ˌleft ˈaʊt/", "cảm thấy bị bỏ rơi"]],
  [["strengthen the bonds", "/ˌstreŋθən ðə ˈbɒndz/", "thắt chặt sự gắn kết"], ["ensure", "/ɪnˈʃʊə/", "đảm bảo"]],
  ["nobody + động từ số ít", "nobody là số ít → feels (thêm -s).", "nobody feel left out", "nobody feels left out"],
  [["brings members closer together", "strengthens the bonds between members", "Collocation trang trọng"], ["so nobody feels", "ensuring that nobody feels", "Mệnh đề phân từ (V-ing) nối kết quả — đặc trưng C1"]])

fw("f-suggest", "Therefore, I would suggest ___.", "I would therefore recommend ___.", "Vì vậy, tôi đề xuất…",
  "Therefore, I would suggest organising short, fun debates on popular topics.",
  "/ˈðeəfɔː | aɪ wəd səˈdʒest ˈɔːɡənaɪzɪŋ ˈʃɔːt ˈfʌn dɪˈbeɪts ɒn ˈpɒpjələ ˈtɒpɪks/",
  "I would therefore recommend organising short, engaging debates on topical issues.",
  "/aɪ wəd ˈðeəfɔː ˌrekəˈmend ˈɔːɡənaɪzɪŋ ˈʃɔːt ɪnˈɡeɪdʒɪŋ dɪˈbeɪts ɒn ˈtɒpɪkl ˈɪʃuːz/",
  [["therefore", "/ˈðeəfɔː/", "vì vậy"], ["suggest + V-ing", "/səˈdʒest/", "đề xuất làm gì"], ["organise", "/ˈɔːɡənaɪz/", "tổ chức"]],
  [["recommend", "/ˌrekəˈmend/", "khuyến nghị"], ["engaging", "/ɪnˈɡeɪdʒɪŋ/", "lôi cuốn"], ["topical issues", "/ˈtɒpɪkl ˈɪʃuːz/", "vấn đề thời sự"]],
  ["suggest + V-ing", "suggest đi với V-ing (hoặc that + S + V), không đi với to + V.", "I would suggest to organise …", "I would suggest organising …"],
  [["Therefore, I would suggest", "I would therefore recommend", "Đặt therefore giữa câu — văn viết trang trọng"], ["fun", "engaging", "Tính từ trang trọng"], ["popular topics", "topical issues", "Cụm chính xác: vấn đề thời sự"]])

fw("f-worth", "Although ___, I believe it is worth it.", "Although ___, I am confident it will pay off in the long run.", "Mặc dù…, tôi tin là xứng đáng.",
  "Although this may take some time, I believe it is worth it.",
  "/ɔːlˈðəʊ ðɪs meɪ ˈteɪk səm ˈtaɪm | aɪ bɪˈliːv ɪt ɪz ˈwɜːθ ɪt/",
  "Although this may take some time, I am confident it will pay off in the long run.",
  "/ɔːlˈðəʊ ðɪs meɪ ˈteɪk səm ˈtaɪm | aɪ əm ˈkɒnfɪdənt ɪt wl ˌpeɪ ˈɒf ɪn ðə ˌlɒŋ ˈrʌn/",
  [["take some time", "/ˌteɪk səm ˈtaɪm/", "mất chút thời gian"], ["worth it", "/ˈwɜːθ ɪt/", "đáng công"]],
  [["confident", "/ˈkɒnfɪdənt/", "tin chắc"], ["pay off", "/ˌpeɪ ˈɒf/", "mang lại kết quả"], ["in the long run", "/ɪn ðə ˌlɒŋ ˈrʌn/", "về lâu dài"]],
  ["may + V nguyên mẫu", "may take (có thể mất) — sau may là động từ nguyên mẫu.", "this may takes some time", "this may take some time"],
  [["I believe it is worth it", "I am confident it will pay off in the long run", "Thể hiện tầm nhìn dài hạn — thuyết phục người đọc"]])

fw("f-ifdone", "If this is done, ___.", "Should this be implemented, ___.", "Nếu làm được như vậy, …",
  "If this is done, more people will be able to join our activities, and everyone will feel that their opinions are valued.",
  "/ɪf ðɪs ɪz ˈdʌn | ˌmɔː ˈpiːpl wl bi ˈeɪbl tə ˈdʒɔɪn aʊər ækˈtɪvətiz | ənd ˈevriwʌn wl ˈfiːl ðət ðeər əˈpɪnjənz ə ˈvæljuːd/",
  "Should this be implemented, more people will be able to join our activities, and everyone will feel that their opinions are valued.",
  "/ʃʊd ðɪs bi ˈɪmplɪmentɪd | ˌmɔː ˈpiːpl wl bi ˈeɪbl tə ˈdʒɔɪn aʊər ækˈtɪvətiz | ənd ˈevriwʌn wl ˈfiːl ðət ðeər əˈpɪnjənz ə ˈvæljuːd/",
  [["be able to", "/bi ˈeɪbl tə/", "có thể"], ["activities", "/ækˈtɪvətiz/", "hoạt động"], ["valued", "/ˈvæljuːd/", "được coi trọng"]],
  [["Should this be …", "/ʃʊd ðɪs bi/", "nếu việc này được … (đảo ngữ)"], ["implement", "/ˈɪmplɪment/", "triển khai"]],
  ["If + hiện tại, will + V (điều kiện loại 1)", "Vế If dùng hiện tại (is done), vế kết quả dùng will.", "If this will be done, …", "If this is done, …"],
  [["If this is done", "Should this be implemented", "Đảo ngữ điều kiện — dấu hiệu C1 trong thư trang trọng"]])

fw("f-thanks", "Thank you for ___.", "Thank you for taking the time to ___.", "Cảm ơn anh/chị đã…",
  "Thank you for reading my email.", "/ˈθæŋk ju fə ˈriːdɪŋ maɪ ˈiːmeɪl/",
  "Thank you for taking the time to read my email.", "/ˈθæŋk ju fə ˈteɪkɪŋ ðə ˈtaɪm tə ˈriːd maɪ ˈiːmeɪl/",
  [["thank you for + V-ing", "/ˈθæŋk ju fə/", "cảm ơn vì đã…"]],
  [["take the time to", "/ˌteɪk ðə ˈtaɪm tə/", "dành thời gian để"]],
  ["Thank you for + V-ing", "for là giới từ → động từ thêm -ing.", "Thank you for read my email.", "Thank you for reading my email."],
  [["Thank you for reading", "Thank you for taking the time to read", "Lịch sự, ghi nhận công sức người đọc"]])

fw("f-lookforward", "I look forward to ___.", "I look forward to ___ at your earliest convenience.", "Tôi mong nhận được…",
  "I look forward to hearing from you.", "/aɪ ˈlʊk ˈfɔːwəd tə ˈhɪərɪŋ frəm ju/",
  "I look forward to hearing from you at your earliest convenience.", "/aɪ ˈlʊk ˈfɔːwəd tə ˈhɪərɪŋ frəm ju ət jɔːr ˌɜːliɪst kənˈviːniəns/",
  [["look forward to", "/ˌlʊk ˈfɔːwəd tə/", "mong đợi"], ["hear from", "/ˈhɪə frəm/", "nhận tin từ"]],
  [["at your earliest convenience", "/ət jɔːr ˌɜːliɪst kənˈviːniəns/", "sớm nhất khi anh/chị thuận tiện"]],
  ["look forward to + V-ing", "to ở đây là giới từ → V-ing. Lỗi rất hay gặp.", "I look forward to hear from you.", "I look forward to hearing from you."],
  [["I look forward to hearing from you", "… at your earliest convenience", "Giục phản hồi một cách lịch sự — dùng nhiều trong email công việc"]])

# ---------- tách từ C1: w = từ của câu B2, c1w = từ C1 (nằm trong câu C1), cộng thêm từ C1 còn thiếu ----------
C1MOVE = {
  "p1-work": ["currently", "based at"], "p1-reason": ["appreciate", "quality time"], "p1-chose": ["draw (drew) sb to", "real-world"],
  "p1-ontop": ["cutting-edge", "hardly"], "p1-honest": ["admittedly", "incredibly"], "p1-example": ["for instance", "go for a swim"],
  "p1-downside": ["downside", "commute"], "p1-friends": ["as a result", "more than just"], "p1-enjoy": ["particularly", "hugely popular"],
  "p2-see": ["capture", "through"], "p2-background": ["plenty of", "suggest"], "p2-might": ["judging by"], "p2-must": ["in high spirits"],
  "p2-lasttime": ["climb"], "p2-atfirst": ["initially", "take our time"], "p2-end": ["eventually", "make it to"],
  "p2-lookback": ["turn out to be", "genuinely"], "p2-firstly": ["first and foremost", "in good shape"], "p2-if": ["tend to", "drained", "restless"],
  "p2-believe": ["convinced", "enjoyable"], "p3-both": ["have in common"], "p3-whereas": ["residential", "lined with", "depict", "bustling"],
  "p3-looks": ["come across as", "hectic"], "p3-diff1": ["striking", "packed"], "p3-diff2": ["lie in", "pace of life"],
  "p3-prefer": ["would rather", "value"], "p3-choice": ["given the choice", "environment"], "p3-experience": ["speaking from experience", "sleep soundly"],
  "p4-talk": ["spring to mind"], "p4-happened": ["take place"], "p4-during": ["walk sb through", "nerve-racking"], "p4-felt": ["a mix of"],
  "p4-moment": ["the moment", "overjoyed"], "p4-reminded": ["realise"], "p4-whether": ["matter (v)", "definitely"],
}
C1ADD = {
  "p1-friends": [["become", "/bɪˈkʌm/", "trở thành"]],
  "p2-foreground": [["each + V-ing", "/iːtʃ/", "mỗi người đều đang…"], ["backpack", "/ˈbækpæk/", "ba lô"]],
  "p2-must": [["seem to be", "/ˈsiːm tə bi/", "có vẻ như"], ["wonderful", "/ˈwʌndəfl/", "tuyệt vời"]],
  "p2-lasttime": [["just last month", "/dʒəst ˌlɑːst ˈmʌnθ/", "mới tháng trước thôi"]],
  "p2-atfirst": [["fairly", "/ˈfeəli/", "khá, tương đối"], ["along the way", "/əˌlɒŋ ðə ˈweɪ/", "dọc đường"]],
  "p2-end": [["loads of", "/ˈləʊdz əv/", "rất nhiều (văn nói)"]],
  "p2-if": [["indoors", "/ˌɪnˈdɔːz/", "trong nhà"]],
  "p2-believe": [["as … as they are …", "/əz … əz ðeɪ ˈɑː/", "vừa … lại vừa …"]],
  "p3-both": [["what … is that", "/wɒt … ɪz ðət/", "điều … là (câu chẻ)"]],
  "p3-looks": [["have a … feel to it", "/hæv ə … ˈfiːl tʊ ɪt/", "mang không khí …"], ["far more", "/ˌfɑː ˈmɔː/", "… hơn nhiều"]],
  "p3-diff2": [["another key difference", "/əˌnʌðə ˌkiː ˈdɪfrəns/", "một điểm khác quan trọng nữa"]],
  "p3-prefer": [["much rather", "/ˌmʌtʃ ˈrɑːðə/", "thích … hơn nhiều"]],
  "p3-choice": [["mainly", "/ˈmeɪnli/", "chủ yếu"], ["a far better", "/ə ˌfɑː ˈbetə/", "tốt hơn nhiều"]],
  "p4-talk": [["experience", "/ɪkˈspɪəriəns/", "trải nghiệm"]],
  "p4-happened": [["a visit from", "/ə ˈvɪzɪt frəm/", "chuyến thăm của"]],
  "p4-felt": [["nerves", "/nɜːvz/", "sự hồi hộp"], ["excitement", "/ɪkˈsaɪtmənt/", "sự háo hức"]],
  "p4-moment": [["incredibly", "/ɪnˈkredəbli/", "vô cùng"]],
  "p4-reminded": [["just how much", "/dʒəst ˌhaʊ ˈmʌtʃ/", "… đến mức nào"], ["make sb realise", "/ˌmeɪk … ˈrɪəlaɪz/", "khiến ai nhận ra"]],
  "p4-whether": [["as to whether", "/əz tə ˈweðə/", "về việc liệu"], ["I'd say", "/aɪd ˈseɪ/", "tôi cho rằng"]],
}
for x in F:
    if x["part"] in ("WS", "WE"): continue   # khung Writing đã khai báo w / c1w riêng
    mv = C1MOVE.get(x["id"], [])
    have = [w[0] for w in x["w"]]
    bad = [m for m in mv if m not in have]
    if bad: print("C1MOVE sai:", x["id"], bad); sys.exit(1)
    x["c1w"] = [w for w in x["w"] if w[0] in mv] + C1ADD.get(x["id"], [])
    x["w"] = [w for w in x["w"] if w[0] not in mv]
    if not x["c1w"] or not x["w"]: print("thiếu từ B2 hoặc C1:", x["id"]); sys.exit(1)

# ---------- tìm nguồn (đề + câu hỏi) cho từng câu mẫu, theo số đề hiển thị ở trang Speaking ----------
src = json.load(open(sys.argv[1], encoding="utf-8"))   # {câu: "Đề X · PnQm"}
wsrc = json.load(open(sys.argv[3], encoding="utf-8"))  # {câu: ["Đề X · Q4 email …", …]} — Writing
isW = lambda x: x["part"] in ("WS", "WE")
missing = [x["eg"] for x in F if (x["eg"] not in wsrc if isW(x) else x["eg"] not in src)]
if missing:
    print("KHONG THAY TRONG DE:", *missing, sep="\n  "); sys.exit(1)
for x in F: x["src"] = "Writing " + wsrc[x["eg"]][0] if isW(x) else src[x["eg"]]

# ---------- dùng chung Speaking ↔ Writing trả lời ngắn ----------
# wuse: câu trả lời ngắn Writing (Q2, Q3) mở đầu bằng khung này → {n, ex: [[câu, nguồn], …]}
# spn: số câu Speaking mở đầu bằng khung này · sp: nói khung Writing ở đâu trong Speaking
lead = lambda t: t.split("___")[0].strip().rstrip(",:").strip().lower()
ALIAS = {"also,": "p1-ontop"}          # Writing hay mở bằng "Also," → khung Speaking "On top of that"
cand = [(lead(x["b2"]), x["id"]) for x in F if x["part"] != "WE" and len(lead(x["b2"])) >= 4] + list(ALIAS.items())
def best(sent):
    t = sent.lower(); b = ("", "")
    for L, fid in cand:
        if t.startswith(L) and len(L) > len(b[0]): b = (L, fid)
    return b[1]
short = [(t, v[0]) for t, v in wsrc.items() if any("Q4" not in l for l in v)]
byid = {x["id"]: x for x in F}
for t, where in short:
    fid = best(t)
    if not fid: continue
    u = byid[fid].setdefault("wuse", {"n": 0, "ex": []})
    u["n"] += 1
    if len(u["ex"]) < 2 and t != byid[fid]["eg"]: u["ex"].append([t, "Writing " + where])
for x in F:
    if x["part"] == "WS":
        L = lead(x["b2"]).rstrip(".")
        x["spn"] = sum(1 for t in src if t.lower().startswith(L) and best(t) == x["id"])
SP_ADVICE = "Speaking Part 4 câu 3 khi đề xin lời khuyên — ví dụ Đề 8: “Can you give some advice for people who have to make a choice?”"
SP_OPINION = "Speaking Part 4 câu 3 khi đề hỏi ý kiến — ví dụ Đề 7: “Do you think technology makes life easier? Why?”"
SP = {
  "w-ifiwere": SP_ADVICE, "w-couldalso": SP_ADVICE,
  "w-partly": SP_OPINION, "w-onehand": SP_OPINION, "w-otherhand": SP_OPINION, "w-balance": SP_OPINION,
  "w-reasons": "Speaking Part 3–4 câu 3: “Do you think …? Why?” — mở đầu rồi nêu 2 lý do.",
  "w-tworeasons": "Speaking câu 3 dạng “Why do people …?” — ví dụ Đề 8 Part 2: “Why do some people find travelling stressful?”",
  "w-usually": "Speaking Part 1 khi đề hỏi thói quen — ví dụ Đề 3: “How do you usually spend your weekends?”",
  "w-thatswhy": "Speaking: câu chốt cuối mỗi câu trả lời.",
}
for x in F:
    if x["part"] == "WS": x["sp"] = SP[x["id"]]
ids = [x["id"] for x in F]
assert len(set(ids)) == len(ids), "id trùng"

PARTS = [
  {"id": "P1", "name": "Part 1 · Nói về bản thân", "life": "Giới thiệu bản thân, small talk đầu cuộc họp, nói về công việc", "exam": "Speaking Part 1 · Writing Part 1–2"},
  {"id": "P2", "name": "Part 2 · Tả tranh & kể lại", "life": "Mô tả bản vẽ, ảnh sản phẩm, hiện trường lỗi; kể lại một việc đã xảy ra", "exam": "Speaking Part 2"},
  {"id": "P3", "name": "Part 3 · So sánh", "life": "So sánh phương án, Rev A với Rev B, chọn nhà cung cấp", "exam": "Speaking Part 3"},
  {"id": "P4", "name": "Part 4 · Kể trải nghiệm & nêu ý kiến", "life": "Kể lại sự cố, báo cáo một dự án, nêu quan điểm khi họp", "exam": "Speaking Part 4 · Writing Part 3"},
  {"id": "WS", "name": "Writing · Trả lời ngắn", "life": "Trả lời tin nhắn, chat với đồng nghiệp: nêu ý kiến, khuyên, giải thích lý do", "exam": "Writing Part 2–3 · dùng chung khung Speaking"},
  {"id": "WE", "name": "Writing · Email", "life": "Email với khách hàng, đồng nghiệp: phản hồi, nêu lo ngại, đề xuất, kết thư lịch sự", "exam": "Writing Part 4"},
]
head = """/* Dữ liệu Frame Drills (Phản xạ khung) — SINH TỰ ĐỘNG bởi tools/frame-drills/build_frames.py — đừng sửa tay: sửa ở đó rồi chạy npm run build:frames.
   Mỗi khung có 2 bậc:
     B2: b2 (khung) + eg (câu trả lời THẬT của người học, nguyên văn trong data/speaking-deck.js hoặc data/writing-tests.js) + ipa
     C1: c1 (khung nâng cấp) + c1eg (bản nâng cấp của chính câu đó) + c1ipa + up (trước → sau → vì sao)
   w = từ của câu B2 · c1w = từ C1 (trong câu C1) [từ, IPA, nghĩa] · gr = ngữ pháp [mẫu, giải thích, sai, đúng] · src = đề + câu hỏi (số đề như trang Speaking / Writing; khung Writing ghi Writing ở đầu).
   wuse = câu trả lời ngắn Writing dùng lại khung này {n, ex} · spn / sp = khung Writing dùng ở Speaking (số câu / nói ở đâu).
   Test: tests/frame-drills.test.cjs (câu mẫu phải có nguyên văn trong đề, khung phải khớp câu). Gắn vào globalThis.FRAME_DATA. */
(function (root) {
"""
body = "const PARTS = " + json.dumps(PARTS, ensure_ascii=False, indent=1) + ";\nconst FRAMES = [\n" + ",\n".join(json.dumps(x, ensure_ascii=False) for x in F) + "\n];\n"
tail = "root.FRAME_DATA = { PARTS: PARTS, FRAMES: FRAMES };\n})(typeof globalThis !== 'undefined' ? globalThis : this);\n"
open(sys.argv[4], "w", encoding="utf-8").write(head + body + tail)
print(len(F), "khung ->", sys.argv[4])
