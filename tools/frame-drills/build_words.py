# Sinh data/frame-words.js: kho từ theo chủ đề Aptis, lấy từ các từ ĐÃ ĐÁNH DẤU (đoạn loại 2) trong câu trả lời Speaking.
# Mỗi từ: en/ipa/vi (B2) + eg = câu thật của người học + src + fr (khung mà câu đó dùng) + c1 [en, ipa, vi] + c1eg (chính câu đó, thay bằng từ C1).
# Chạy: npm run build:frames (từ gốc repo) — hoặc riêng: python build_words.py .build/vocab_uniq.json data/frame-drills.js data/frame-words.js
import json, sys, re

V = json.load(open(sys.argv[1], encoding="utf-8"))

TOPICS = [
  ("work",    "Công việc & nơi làm việc"),
  ("daily",   "Một ngày, thói quen & nghỉ ngơi"),
  ("people",  "Gia đình, bạn bè & cách cư xử"),
  ("home",    "Nhà ở, quê & thành phố"),
  ("travel",  "Đi lại & du lịch"),
  ("nature",  "Thiên nhiên, ngoài trời & thời tiết"),
  ("food",    "Ăn uống"),
  ("shop",    "Mua sắm & quần áo"),
  ("sport",   "Thể thao & trò chơi"),
  ("culture", "Văn hoá, nghệ thuật & học tập"),
  ("tech",    "Công nghệ"),
  ("feel",    "Cảm xúc & trải nghiệm"),
]

# Bổ sung IPA / nghĩa cho từ chưa có trong deck.vocab
FIX = {
  6: ("/brɪŋz ˈpiːpl təˈɡeðə/", "gắn kết mọi người"),
  12: ("/ˈsɪti ˈsentə/", "trung tâm thành phố"),
  17: ("/hæd ə ˈtʃɑːns tə skɔː/", "có cơ hội ghi bàn"),
  29: ("/ˈkʌltʃəz/", "các nền văn hoá"),
  33: ("/mjuːˈziːəm/", "bảo tàng"),
  37: ("/ˈdeɪli ruːˈtiːn/", "thói quen hằng ngày"),
  42: ("/ˈtempl/", "ngôi chùa, đền"),
  44: ("/hɪˈstɒrɪk ˈbɪldɪŋ/", "công trình lịch sử"),
  47: ("/ˈsmɑːtfəʊn/", "điện thoại thông minh"),
  49: ("/ˈvɪdiəʊ ɡeɪm/", "trò chơi điện tử"),
  58: ("/ˈsiːsaɪd/", "bờ biển"),
  66: ("/kjuː/", "hàng người xếp chờ"),
  70: ("/ˈbɪldɪŋ saɪt/", "công trường"),
  72: ("/dɪˈsɪʒn/", "quyết định"),
  74: ("/ˈreɪlweɪ/", "đường ray"),
  78: ("/ˈhelθi miːl/", "bữa ăn lành mạnh"),
  88: ("/ˈæθliːt/", "vận động viên"),
  89: ("/ˈtiːm spɔːt/", "môn thể thao đồng đội"),
  93: ("/skɪl/", "kỹ năng"),
  96: ("/ɪkˈstriːm ɡeɪm/", "trò chơi mạo hiểm"),
  97: ("/ˈrəʊlə ˌkəʊstə/", "tàu lượn siêu tốc"),
  104: ("/ɡɪft/", "món quà"),
  169: ("/ræn aʊt əv ˈmeməri/", "hết bộ nhớ"),
  170: ("/ˈmɒdlz/", "mẫu, đời máy"),
  172: ("/tʊk ə wɔːk əˈraʊnd/", "đi dạo một vòng"),
}
# Gộp bản trùng (giữ bản đầu, cộng nguồn) và bỏ từ không cần học
MERGE = {34: 31, 43: 87, 32: 81, 103: 82, 108: 107, 111: 110, 192: 154, 59: 57, 39: 37, 20: 6}
DROP = {102, 147}

def c(en, ipa, vi, old=None, new=None):
    return dict(en=en, ipa=ipa, vi=vi, old=old, new=new)

# idx: (chủ đề, bản C1 hoặc None). old/new = đoạn thay trong câu (mặc định: từ B2 → từ C1)
W = {
  0: ("work", None),
  1: ("work", c("real-world problems", "/ˌrɪəl wɜːld ˈprɒbləmz/", "vấn đề thực tiễn", "practical problems")),
  2: ("work", c("cutting-edge software", "/ˌkʌtɪŋ ˈedʒ ˈsɒftweə/", "phần mềm tiên tiến nhất", "modern software")),
  3: ("work", c("gruelling", "/ˈɡruːəlɪŋ/", "cực nhọc, vắt kiệt sức", "demanding")),
  4: ("work", c("fulfilling", "/fʊlˈfɪlɪŋ/", "mang lại cảm giác trọn vẹn", "rewarding")),
  5: ("sport", c("hugely popular", "/ˈhjuːdʒli ˈpɒpjələ/", "cực kỳ phổ biến", "very popular")),
  6: ("people", c("foster a sense of community", "/ˈfɒstər ə ˈsens əv kəˈmjuːnəti/", "tạo tinh thần gắn kết cộng đồng", "it brings people together", "it fosters a sense of community")),
  7: ("sport", c("root for", "/ˈruːt fɔː/", "cổ vũ, ủng hộ", "cheer for")),
  8: ("nature", c("trekking", "/ˈtrekɪŋ/", "đi bộ đường dài (đường khó)", "hiking together in a forest", "trekking together through a forest")),
  9: ("nature", c("the great outdoors", "/ðə ˌɡreɪt ˌaʊtˈdɔːz/", "thiên nhiên ngoài trời", "spent time outdoors", "spent time in the great outdoors")),
  10: ("nature", c("outdoor pursuits", "/ˌaʊtdɔː pəˈsjuːts/", "các hoạt động ngoài trời", "outdoor activities")),
  11: ("nature", c("get a breath of fresh air", "/ɡet ə ˈbreθ əv ˌfreʃ ˈeə/", "hít chút không khí trong lành", "breathe fresh air", "get a breath of fresh air")),
  12: ("home", c("a bustling city centre", "/ə ˈbʌslɪŋ ˌsɪti ˈsentə/", "trung tâm thành phố nhộn nhịp", "a busy city centre")),
  13: ("home", c("tranquil", "/ˈtræŋkwɪl/", "thanh bình", "peaceful")),
  14: ("home", c("packed", "/pækt/", "chật kín người", "crowded")),
  15: ("home", c("chaotic", "/keɪˈɒtɪk/", "ồn ào, hỗn loạn", "noisy")),
  16: ("home", None),
  17: ("sport", c("come close to scoring", "/kʌm ˌkləʊs tə ˈskɔːrɪŋ/", "suýt ghi bàn", "had a chance to score", "came close to scoring")),
  18: ("feel", c("on edge", "/ɒn ˈedʒ/", "bồn chồn, căng thẳng", "a bit nervous", "a bit on edge")),
  19: ("feel", c("immensely proud", "/ɪˈmensli ˈpraʊd/", "vô cùng tự hào", "so happy and proud", "elated and immensely proud")),
  21: ("people", c("share a joyful moment", "/ˈʃeər ə ˈdʒɔɪfl ˈməʊmənt/", "chia sẻ khoảnh khắc hạnh phúc", "share a happy moment")),
  22: ("home", c("welcoming", "/ˈwelkəmɪŋ/", "niềm nở, hiếu khách", "very friendly", "really welcoming")),
  23: ("work", None),
  24: ("travel", c("rush-hour gridlock", "/ˈrʌʃ aʊə ˈɡrɪdlɒk/", "kẹt xe giờ cao điểm", "in heavy traffic", "in rush-hour gridlock")),
  25: ("nature", c("lift your spirits", "/ˌlɪft jɔː ˈspɪrɪts/", "làm tinh thần phấn chấn", "lift your mood")),
  26: ("people", c("a visitor from overseas", "/ə ˈvɪzɪtə frəm ˌəʊvəˈsiːz/", "khách nước ngoài", "a foreigner")),
  27: ("feel", c("at ease", "/ət ˈiːz/", "thoải mái, tự tin", "more confident", "more at ease")),
  28: ("culture", c("brush up on my English", "/ˌbrʌʃ ˈʌp ɒn maɪ ˈɪŋɡlɪʃ/", "ôn luyện lại tiếng Anh", "practise English", "brush up on my English")),
  29: ("culture", c("broaden our horizons", "/ˈbrɔːdn ˈaʊə həˈraɪznz/", "mở mang tầm nhìn", "learn about different cultures", "broaden our horizons")),
  30: ("daily", c("unwind", "/ʌnˈwaɪnd/", "xả stress, thư giãn", "reduce stress")),
  31: ("culture", None),
  33: ("culture", None),
  35: ("daily", c("break a bad habit", "/ˌbreɪk ə ˌbæd ˈhæbɪt/", "bỏ một thói quen xấu", "changed a habit", "broke a bad habit")),
  36: ("daily", c("an early riser", "/ən ˈɜːli ˈraɪzə/", "người dậy sớm", "tried to get up early", "tried to become an early riser")),
  37: ("daily", c("second nature", "/ˌsekənd ˈneɪtʃə/", "thành thói quen tự nhiên", "part of my daily routine", "second nature to me")),
  38: ("daily", c("energised", "/ˈenədʒaɪzd/", "tràn đầy sinh lực", "stay healthy and work better", "feel energised and work better")),
  40: ("daily", c("work out on a regular basis", "/ˌwɜːk ˈaʊt ɒn ə ˈreɡjələ ˈbeɪsɪs/", "tập luyện đều đặn", "exercise regularly")),
  41: ("culture", c("delve into history", "/ˌdelv ˈɪntə ˈhɪstri/", "tìm hiểu sâu về lịch sử", "learn about history")),
  42: ("culture", None),
  44: ("culture", c("heritage site", "/ˈherɪtɪdʒ saɪt/", "di tích, di sản", "historic building")),
  45: ("culture", c("cultural heritage", "/ˌkʌltʃərəl ˈherɪtɪdʒ/", "di sản văn hoá", "our local culture", "our cultural heritage")),
  46: ("culture", c("time-honoured", "/ˈtaɪm ˌɒnəd/", "lâu đời", "traditional")),
  47: ("tech", None),
  48: ("tech", None),
  49: ("sport", None),
  50: ("travel", None),
  51: ("tech", None),
  52: ("tech", c("collaboration tools", "/kəˌlæbəˈreɪʃn tuːlz/", "công cụ cộng tác", "online tools", "online collaboration tools")),
  53: ("tech", c("a lifesaver", "/ə ˈlaɪfseɪvə/", "cứu cánh", "very convenient", "a real lifesaver")),
  54: ("tech", c("streamline", "/ˈstriːmlaɪn/", "tinh gọn, làm nhanh hơn", "save time on everyday tasks", "streamline everyday tasks")),
  55: ("people", c("catch up", "/ˌkætʃ ˈʌp/", "gặp gỡ, hàn huyên", "get together")),
  56: ("food", c("local delicacies", "/ˌləʊkl ˈdelɪkəsiz/", "đặc sản địa phương", "local food like", "local delicacies like")),
  57: ("people", c("be in stitches", "/ɪn ˈstɪtʃɪz/", "cười nghiêng ngả", "couldn't stop laughing", "were in stitches")),
  58: ("nature", None),
  60: ("people", c("a hilarious story", "/ə hɪˈleəriəs ˈstɔːri/", "câu chuyện cực buồn cười", "a joke")),
  61: ("people", c("brighten your day", "/ˌbraɪtn jɔː ˈdeɪ/", "làm bạn vui lên", "cheer you up")),
  62: ("shop", None),
  63: ("shop", None),
  64: ("shop", None),
  65: ("people", c("inconsiderate", "/ˌɪnkənˈsɪdərət/", "thiếu ý tứ, không nghĩ cho người khác", "a rude person", "an inconsiderate person")),
  66: ("people", None),
  67: ("people", None),
  68: ("people", c("courteous", "/ˈkɜːtiəs/", "nhã nhặn", "be polite", "be courteous")),
  69: ("people", c("common courtesy", "/ˌkɒmən ˈkɜːtəsi/", "phép lịch sự tối thiểu", "good manners make", "common courtesy makes")),
  70: ("work", None),
  71: ("home", c("mowing the lawn", "/ˈməʊɪŋ ðə ˈlɔːn/", "cắt cỏ (bãi cỏ)", "cutting the grass")),
  72: ("work", c("a tough call", "/ə ˌtʌf ˈkɔːl/", "một quyết định khó", "made the decision hard", "made it a tough call")),
  73: ("people", c("seek advice", "/ˌsiːk ədˈvaɪs/", "tìm lời khuyên", "ask for advice")),
  74: ("travel", None),
  75: ("feel", c("put your heart and soul into", "/ˌpʊt jɔː ˈhɑːt ən ˈsəʊl ˈɪntə/", "dồn hết tâm huyết", "put a lot of effort into it", "put my heart and soul into it")),
  76: ("work", c("absorbed in", "/əbˈzɔːbd ɪn/", "mải mê, chăm chú vào", "very focused", "completely absorbed in her work")),
  77: ("food", None),
  78: ("food", c("a nutritious meal", "/ə njuˈtrɪʃəs ˈmiːl/", "bữa ăn bổ dưỡng", "a healthy meal")),
  79: ("shop", None),
  80: ("shop", c("dress up to the nines", "/ˌdres ˈʌp tə ðə ˈnaɪnz/", "ăn diện thật bảnh", "dress up", "dress up to the nines")),
  81: ("nature", c("breathtaking", "/ˈbreθteɪkɪŋ/", "đẹp ngoạn mục", "unforgettable")),
  82: ("sport", None),
  83: ("food", None),
  84: ("travel", None),
  85: ("daily", c("make good use of", "/ˌmeɪk ˌɡʊd ˈjuːs əv/", "tận dụng tốt", "so I would not waste time", "to make good use of the time")),
  86: ("feel", None),
  87: ("home", None),
  88: ("sport", None),
  89: ("sport", None),
  90: ("culture", c("a masterpiece", "/ə ˈmɑːstəpiːs/", "một kiệt tác", "a work of art")),
  91: ("culture", None),
  92: ("culture", c("imaginative", "/ɪˈmædʒɪnətɪv/", "giàu trí tưởng tượng", "creative")),
  93: ("culture", c("pick up a skill", "/ˌpɪk ˈʌp ə ˈskɪl/", "học được một kỹ năng", "learned a new skill", "picked up a new skill")),
  94: ("food", None),
  95: ("sport", c("go head to head", "/ˌɡəʊ ˌhed tə ˈhed/", "đối đầu trực tiếp", "competing in", "going head to head in")),
  96: ("sport", c("go on a thrill ride", "/ˌɡəʊ ɒn ə ˈθrɪl raɪd/", "chơi trò cảm giác mạnh", "played an extreme game", "went on a thrill ride")),
  97: ("sport", None),
  98: ("people", None),
  99: ("feel", None),
  100: ("work", None),
  101: ("work", c("pull together", "/ˌpʊl təˈɡeðə/", "đồng lòng, chung sức", "working together", "pulling together")),
  104: ("feel", None),
  105: ("feel", c("catch sb off guard", "/ˌkætʃ ... ɒf ˈɡɑːd/", "làm ai bất ngờ", "surprised me", "caught me off guard")),
  106: ("feel", c("deeply grateful", "/ˌdiːpli ˈɡreɪtfl/", "vô cùng biết ơn", "very grateful")),
  107: ("travel", c("a getaway", "/ə ˈɡetəweɪ/", "chuyến đi nghỉ ngắn", "a holiday I took", "a getaway I took")),
  109: ("culture", c("driven", "/ˈdrɪvn/", "có động lực mạnh mẽ", "motivated")),
  110: ("daily", c("pressed for time", "/ˌprest fə ˈtaɪm/", "gấp gáp, không đủ thời gian", "in a hurry", "pressed for time")),
  112: ("sport", None),
  113: ("sport", c("in good shape", "/ɪn ˌɡʊd ˈʃeɪp/", "khoẻ mạnh, cân đối", "fit and healthy", "in good shape")),
  114: ("people", None),
  115: ("work", None),
  116: ("home", c("light and airy", "/ˌlaɪt ən ˈeəri/", "sáng sủa, thoáng đãng", "bright")),
  117: ("home", None),
  118: ("daily", c("clear my head", "/ˌklɪə maɪ ˈhed/", "làm đầu óc thông thoáng", "helps me relax", "helps me clear my head")),
  119: ("culture", None),
  120: ("daily", c("turn in", "/ˌtɜːn ˈɪn/", "đi ngủ (văn nói)", "went to bed", "turned in")),
  121: ("daily", None),
  122: ("travel", c("queue up", "/ˌkjuː ˈʌp/", "xếp hàng", "waiting in line", "queuing up")),
  123: ("travel", c("front desk", "/ˌfrʌnt ˈdesk/", "quầy lễ tân", "a hotel reception", "the hotel front desk")),
  124: ("travel", None),
  125: ("travel", None),
  126: ("travel", None),
  127: ("work", None),
  128: ("shop", c("business attire", "/ˈbɪznəs əˈtaɪə/", "trang phục công sở", "formal clothes", "business attire")),
  129: ("travel", None),
  130: ("feel", c("exasperated", "/ɪɡˈzɑːspəreɪtɪd/", "bực bội, mất kiên nhẫn", "annoyed")),
  131: ("feel", None),
  132: ("feel", c("keep my cool", "/ˌkiːp maɪ ˈkuːl/", "giữ bình tĩnh", "stayed calm", "kept my cool")),
  133: ("work", None),
  134: ("work", None),
  135: ("work", c("hazardous", "/ˈhæzədəs/", "nguy hiểm, độc hại", "dangerous")),
  136: ("work", None),
  137: ("work", c("manual labour", "/ˌmænjuəl ˈleɪbə/", "lao động chân tay", "manual work")),
  138: ("work", None),
  139: ("work", c("physically demanding", "/ˈfɪzɪkli dɪˈmɑːndɪŋ/", "nặng nhọc về thể lực", "is hard work", "is physically demanding")),
  140: ("work", c("drained", "/dreɪnd/", "kiệt quệ", "exhausted")),
  141: ("work", c("technical drawings", "/ˌteknɪkl ˈdrɔːɪŋz/", "bản vẽ kỹ thuật", "my drawings", "my technical drawings")),
  142: ("work", c("a better fit for me", "/ə ˌbetə ˈfɪt fə miː/", "hợp với tôi hơn", "suits me better", "is a better fit for me")),
  143: ("work", c("lucrative", "/ˈluːkrətɪv/", "thu nhập cao", "usually well paid", "usually more lucrative")),
  144: ("work", c("underpaid", "/ˌʌndəˈpeɪd/", "bị trả lương thấp", "often paid less", "often underpaid")),
  145: ("work", c("put in extra hours", "/ˌpʊt ɪn ˌekstrə ˈaʊəz/", "làm thêm giờ", "work overtime", "put in extra hours")),
  146: ("work", None),
  148: ("culture", None),
  149: ("shop", c("fit like a glove", "/ˌfɪt laɪk ə ˈɡlʌv/", "vừa như in", "fit me really well", "fitted like a glove")),
  150: ("shop", None),
  151: ("feel", c("mean the world to", "/ˌmiːn ðə ˈwɜːld tə/", "vô cùng ý nghĩa với", "meant a lot to me", "meant the world to me")),
  152: ("feel", c("deeply moved", "/ˌdiːpli ˈmuːvd/", "vô cùng xúc động", "really touched", "deeply moved")),
  153: ("people", None),
  154: ("people", None),
  155: ("people", c("it's the thought that counts", "/ɪts ðə ˈθɔːt ðət ˈkaʊnts/", "quý ở tấm lòng", "the most important thing is the love behind the gift, not the price", "it's the thought that counts, not the price")),
  156: ("people", None),
  157: ("people", c("heartfelt", "/ˈhɑːtfelt/", "chân thành", "a small gift from the heart", "a small, heartfelt gift")),
  158: ("daily", c("recharge", "/ˌriːˈtʃɑːdʒ/", "nạp lại năng lượng", "a great way to relax", "the perfect way to recharge")),
  159: ("sport", None),
  160: ("people", c("fiercely loyal", "/ˌfɪəsli ˈlɔɪəl/", "cực kỳ trung thành", "loyal and friendly", "fiercely loyal and friendly")),
  161: ("people", None),
  162: ("daily", None),
  163: ("people", None),
  164: ("shop", None),
  165: ("shop", None),
  166: ("shop", None),
  167: ("shop", None),
  168: ("shop", c("a clearance sale", "/ə ˈklɪərəns seɪl/", "đợt xả hàng", "a big sale")),
  169: ("tech", None),
  170: ("shop", None),
  171: ("shop", c("heavily discounted", "/ˌhevɪli ˈdɪskaʊntɪd/", "giảm giá mạnh", "on sale", "heavily discounted")),
  172: ("shop", c("go for a stroll", "/ˌɡəʊ fər ə ˈstrəʊl/", "đi tản bộ", "took a walk around", "went for a stroll around")),
  173: ("feel", None),
  174: ("shop", None),
  175: ("shop", c("get a second opinion", "/ˌɡet ə ˌsekənd əˈpɪnjən/", "hỏi thêm ý kiến", "ask a friend for advice", "get a second opinion from a friend")),
  176: ("shop", c("a rare treat", "/ə ˌreə ˈtriːt/", "dịp hiếm có, đáng quý", "is rare for me", "is a rare treat for me")),
  177: ("nature", c("snow-capped", "/ˈsnəʊ kæpt/", "phủ tuyết trên đỉnh", "snowy mountain", "snow-capped mountain")),
  178: ("nature", None),
  179: ("nature", c("exhilarating", "/ɪɡˈzɪləreɪtɪŋ/", "đầy phấn khích", "adventurous")),
  180: ("nature", c("gesture towards", "/ˈdʒestʃə təˈwɔːdz/", "ra hiệu về phía", "pointing at", "gesturing towards")),
  181: ("nature", c("bitterly cold", "/ˌbɪtəli ˈkəʊld/", "lạnh buốt", "is freezing", "is bitterly cold")),
  182: ("food", None),
  183: ("nature", c("have an impact on", "/ˌhæv ən ˈɪmpækt ɒn/", "có ảnh hưởng đến", "really affects", "has a real impact on")),
  184: ("nature", c("upbeat", "/ˈʌpbiːt/", "vui vẻ, hứng khởi", "happy and energetic", "upbeat and full of energy")),
  185: ("nature", c("vary from person to person", "/ˌveəri frəm ˈpɜːsn tə ˈpɜːsn/", "mỗi người mỗi khác", "it depends on the person", "it varies from person to person")),
  186: ("feel", None),
  187: ("culture", None),
  188: ("shop", None),
  189: ("feel", None),
  190: ("feel", c("a sense of relief", "/ə ˌsens əv rɪˈliːf/", "cảm giác nhẹ nhõm", "I felt relieved", "I felt a huge sense of relief")),
  191: ("feel", c("carefree", "/ˈkeəfriː/", "thảnh thơi, vô tư", "really relaxed", "completely carefree")),
  193: ("people", c("aspirations", "/ˌæspəˈreɪʃnz/", "hoài bão", "goals")),
  194: ("people", None),
}

# ---- khung (để biết câu của từ dùng khung nào) ----
fsrc = open(sys.argv[2], encoding="utf-8").read()
FR = json.loads(re.search(r"const FRAMES = (\[.*?\n\]);", fsrc, re.S).group(1))
LEADS = []
for f in FR:
    if f["part"] in ("WS", "WE"): continue     # kho từ lấy từ câu Speaking → chỉ gắn khung Speaking
    lead = f["b2"].split("___")[0].strip().rstrip(",").strip().lower()
    if len(lead) >= 5: LEADS.append((lead, f["id"]))
def frame_of(eg):
    e = eg.lower(); best = ("", "")
    for lead, fid in LEADS:
        if lead in e and len(lead) > len(best[0]): best = (lead, fid)
    return best[1]

errs = []
missing = [i for i in range(len(V)) if i not in W and i not in MERGE and i not in DROP]
if missing: errs.append("chưa phân loại: %s" % [(i, V[i]["en"]) for i in missing])
out = {}
for i, x in enumerate(V):
    if i in DROP or i in MERGE: continue
    t, c1 = W[i]
    ipa, vi = x["ipa"], x["vi"]
    if i in FIX: ipa, vi = FIX[i]
    if not ipa or not vi: errs.append("thiếu ipa/vi: %d %s" % (i, x["en"]))
    en = x["en"]
    w = dict(en=en, ipa=ipa, vi=vi, t=t, eg=x["eg"], src=list(x["src"]), fr=frame_of(x["eg"]))
    if c1:
        old = c1["old"] or en; new = c1["new"] or c1["en"]
        if x["eg"].count(old) != 1: errs.append("không thay được '%s' trong: %s" % (old, x["eg"]))
        w["c1"] = [c1["en"], c1["ipa"], c1["vi"]]
        w["c1eg"] = x["eg"].replace(old, new, 1)
        w["c1hl"] = new          # đoạn C1 trong câu (để tô đậm)
    w["hl"] = c1["old"] if c1 and c1["old"] else en   # đoạn B2 trong câu
    if x["eg"].find(w["hl"]) < 0: errs.append("không thấy '%s' trong câu" % w["hl"])
    out[i] = w
for a, b in MERGE.items():
    for s in V[a]["src"]:
        if s not in out[b]["src"]: out[b]["src"].append(s)
if errs:
    print("\n".join(errs)); sys.exit(1)

WORDS = list(out.values())
topics = []
for tid, name in TOPICS:
    ws = [w for w in WORDS if w["t"] == tid]
    qs = []
    for w in ws:
        for s in w["src"]:
            if s not in qs: qs.append(s)
    topics.append(dict(id=tid, name=name, n=len(ws), c1=sum(1 for w in ws if "c1" in w)))
head = """/* Kho từ Frame Drills theo chủ đề Aptis — SINH TỰ ĐỘNG (tools/frame-drills/build_words.py, chạy npm run build:frames) từ các từ đã đánh dấu trong câu trả lời Speaking (data/speaking-deck.js).
   Mỗi từ: en/ipa/vi (B2) · t = chủ đề · eg = câu THẬT của người học (nguyên văn) · hl = đoạn tô đậm · src = đề + câu hỏi
           fr = khung mà câu đó dùng (id trong data/frame-drills.js)
           c1 = [từ C1, IPA, nghĩa] · c1eg = chính câu đó sau khi thay bằng từ C1 · c1hl = đoạn C1 trong câu.
   Test: tests/frame-drills.test.cjs. Gắn vào globalThis.FRAME_WORDS. */
(function (root) {
"""
body = "const TOPICS = " + json.dumps(topics, ensure_ascii=False) + ";\nconst WORDS = [\n" + ",\n".join(json.dumps(w, ensure_ascii=False) for w in WORDS) + "\n];\n"
tail = "root.FRAME_WORDS = { TOPICS: TOPICS, WORDS: WORDS };\n})(typeof globalThis !== 'undefined' ? globalThis : this);\n"
open(sys.argv[3], "w", encoding="utf-8").write(head + body + tail)
print(len(WORDS), "từ,", sum(1 for w in WORDS if "c1" in w), "có bản C1,", sum(1 for w in WORDS if w["fr"]), "gắn được khung ->", sys.argv[3])
for t in topics: print(" ", t["id"], t["n"], "từ /", t["c1"], "C1")
