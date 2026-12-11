// Bước 3 "Thay khung": mỗi khung 2–3 tình huống (Công việc / Đời sống / Aptis).
// Tình huống Aptis thêm 12/2026: đưa 6 từ chủ động (gặp ở đề Speaking/Writing) từ trang Từ vựng cũ sang Frame Drills —
// promote, annual, a historic building, platform, identify, individual.
// [tag, câu hỏi/tình huống, [[từ, IPA, nghĩa] ×3], câu mẫu (mở đầu bằng khung), [chỉ số từ đã dùng]]
// Câu mẫu là VÍ DỤ minh hoạ (hiện ở "Kết quả mẫu"), không phải câu trả lời thật của người học.
const W = 'Công việc', L = 'Đời sống', A = 'Aptis';
module.exports.SWAPS = {
  'p1-work': [
    [W, 'Khách hàng mới hỏi: "What do you do?"', [['in charge of', '/ɪn ˈtʃɑːdʒ əv/', 'phụ trách'], ['product design', '/ˈprɒdʌkt dɪˌzaɪn/', 'thiết kế sản phẩm'], ['department', '/dɪˈpɑːtmənt/', 'phòng, bộ phận']],
      "Well, I work as a design engineer at a factory, and I'm in charge of product design.", [0, 1]],
    [A, '"Tell me about your job." — nói thêm công ty làm gì', [['company', '/ˈkʌmpəni/', 'công ty'], ['makes machines', '/ˌmeɪks məˈʃiːnz/', 'sản xuất máy móc'], ['small team', '/ˌsmɔːl ˈtiːm/', 'nhóm nhỏ']],
      'Well, I work as an engineer at a company that makes machines, in a small team.', [0, 1, 2]]
  ],
  'p1-reason': [
    [L, 'Vì sao bạn thích sống ở quê?', [['peaceful', '/ˈpiːsfl/', 'yên bình'], ['fresh air', '/ˌfreʃ ˈeə/', 'không khí trong lành'], ['traffic jams', '/ˈtræfɪk dʒæmz/', 'kẹt xe']],
      "The main reason is that it's peaceful and there are no traffic jams.", [0, 2]],
    [W, 'Sếp hỏi: vì sao bản vẽ bị trễ?', [['the customer', '/ðə ˈkʌstəmə/', 'khách hàng'], ['changed the requirements', '/ˌtʃeɪndʒd ðə rɪˈkwaɪəmənts/', 'đổi yêu cầu'], ['at the last minute', '/ət ðə ˌlɑːst ˈmɪnɪt/', 'vào phút chót']],
      'The main reason is that the customer changed the requirements at the last minute.', [0, 1, 2]]
  ],
  'p1-chose': [
    [W, 'Khách hỏi: vì sao chọn vật liệu này cho chi tiết?', [['stainless steel', '/ˌsteɪnləs ˈstiːl/', 'thép không gỉ'], ['rust', '/rʌst/', 'gỉ sét'], ['cost-effective', '/ˌkɒst ɪˈfektɪv/', 'tiết kiệm chi phí']],
      "The main reason I chose stainless steel is that it doesn't rust.", [0, 1]],
    [L, 'Vì sao bạn chọn chiếc điện thoại đang dùng?', [['battery', '/ˈbætri/', 'pin'], ['last', '/lɑːst/', 'dùng được lâu'], ['reasonable price', '/ˌriːznəbl ˈpraɪs/', 'giá hợp lý']],
      'The main reason I chose this phone is that the battery lasts all day.', [0, 1]]
  ],
  'p1-ontop': [
    [W, 'Thêm một lợi ích của phần mềm CAD mới', [['3D models', '/ˌθriː diː ˈmɒdlz/', 'mô hình 3D'], ['check clashes', '/ˌtʃek ˈklæʃɪz/', 'kiểm tra va chạm'], ['automatically', '/ˌɔːtəˈmætɪkli/', 'tự động']],
      'On top of that, it can check clashes in 3D models automatically.', [0, 1, 2]],
    [L, 'Thêm một điểm hay của cuối tuần', [['sleep in', '/ˌsliːp ˈɪn/', 'ngủ nướng'], ['catch up with', '/ˌkætʃ ˈʌp wɪð/', 'gặp lại, hàn huyên'], ['old friends', '/ˌəʊld ˈfrendz/', 'bạn cũ']],
      'On top of that, I can catch up with old friends.', [1, 2]]
  ],
  'p1-honest': [
    [W, 'Đồng nghiệp hỏi: dự án mới thế nào?', [['tight deadline', '/ˌtaɪt ˈdedlaɪn/', 'hạn chót gấp'], ['stressful', '/ˈstresfl/', 'căng thẳng'], ['worth it', '/ˈwɜːθ ɪt/', 'đáng công']],
      "To be honest, the tight deadline is stressful, but it's worth it.", [0, 1, 2]],
    [L, 'Bạn có thích nấu ăn không?', [['time-consuming', '/ˈtaɪm kənˌsjuːmɪŋ/', 'tốn thời gian'], ['healthier', '/ˈhelθiə/', 'tốt cho sức khoẻ hơn'], ['save money', '/ˌseɪv ˈmʌni/', 'tiết kiệm tiền']],
      "To be honest, cooking is time-consuming, but it's healthier and I save money.", [0, 1, 2]]
  ],
  'p1-example': [
    [W, 'Cho ví dụ về một vấn đề thực tế bạn đã giải quyết', [['redesigned', '/ˌriːdɪˈzaɪnd/', 'thiết kế lại'], ['bracket', '/ˈbrækɪt/', 'giá đỡ'], ['vibration', '/vaɪˈbreɪʃn/', 'rung động']],
      'For example, I redesigned a bracket to reduce vibration.', [0, 1, 2]],
    [L, 'Ví dụ về một ngày nghỉ thư giãn', [['went for a walk', '/ˌwent fər ə ˈwɔːk/', 'đi dạo'], ['nearby park', '/ˌnɪəbaɪ ˈpɑːk/', 'công viên gần nhà'], ['cooked dinner', '/ˌkʊkt ˈdɪnə/', 'nấu bữa tối']],
      'For example, I went for a walk in a nearby park, and then I cooked dinner.', [0, 1, 2]]
  ],
  'p1-downside': [
    [W, 'Nói một điểm bất lợi khi làm ở nhà máy', [['noisy', '/ˈnɔɪzi/', 'ồn'], ['workshop', '/ˈwɜːkʃɒp/', 'xưởng'], ['safety shoes', '/ˈseɪfti ʃuːz/', 'giày bảo hộ']],
      'However, the workshop is quite noisy, and we have to wear safety shoes.', [0, 1, 2]],
    [L, 'Điểm bất lợi của sống ở thành phố', [['expensive', '/ɪkˈspensɪv/', 'đắt đỏ'], ['rent', '/rent/', 'tiền thuê nhà'], ['pollution', '/pəˈluːʃn/', 'ô nhiễm']],
      "However, the rent is expensive, and there's a lot of pollution.", [0, 1, 2]]
  ],
  'p1-friends': [
    [W, 'Nói về nhà cung cấp làm việc lâu năm', [['suppliers', '/səˈplaɪəz/', 'nhà cung cấp'], ['reliable', '/rɪˈlaɪəbl/', 'đáng tin cậy'], ['partners', '/ˈpɑːtnəz/', 'đối tác']],
      "That's why they're not only our suppliers but also reliable partners.", [0, 1, 2]],
    [L, 'Nói về hàng xóm', [['neighbours', '/ˈneɪbəz/', 'hàng xóm'], ['helpful', '/ˈhelpfl/', 'hay giúp đỡ'], ['like family', '/laɪk ˈfæməli/', 'như người nhà']],
      "That's why they're not only my neighbours but also like family.", [0, 2]]
  ],
  'p1-enjoy': [
    [L, 'Bạn có thích nghe nhạc không?', [['listening to music', '/ˈlɪsnɪŋ tə ˈmjuːzɪk/', 'nghe nhạc'], ['on the way to work', '/ɒn ðə ˌweɪ tə ˈwɜːk/', 'trên đường đi làm'], ['cheers me up', '/ˌtʃɪəz mi ˈʌp/', 'làm tôi vui lên']],
      'Yes, I really enjoy listening to music, especially on the way to work, which cheers me up.', [0, 1, 2]],
    [W, 'Bạn thích phần việc nào nhất?', [['3D modelling', '/ˌθriː diː ˈmɒdəlɪŋ/', 'dựng mô hình 3D'], ['complex parts', '/ˌkɒmpleks ˈpɑːts/', 'chi tiết phức tạp'], ['challenging', '/ˈtʃælɪndʒɪŋ/', 'thử thách']],
      'Yes, I really enjoy 3D modelling, especially complex parts, which are quite challenging.', [0, 1, 2]]
  ],
  'p2-see': [
    [A, 'Ảnh: một gia đình đang ăn tối', [['a family', '/ə ˈfæməli/', 'một gia đình'], ['having dinner', '/ˌhævɪŋ ˈdɪnə/', 'đang ăn tối'], ['dining table', '/ˈdaɪnɪŋ ˌteɪbl/', 'bàn ăn']],
      'In this picture, I can see a family having dinner at a dining table.', [0, 1, 2]],
    [W, 'Họp online: mô tả ảnh lỗi gửi khách', [['scratch', '/skrætʃ/', 'vết xước'], ['surface', '/ˈsɜːfɪs/', 'bề mặt'], ['near the edge', '/ˌnɪə ðə ˈedʒ/', 'gần mép']],
      'In this picture, I can see a small scratch on the surface, near the edge.', [0, 1, 2]]
  ],
  'p2-foreground': [
    [A, 'Ảnh: một khu chợ đông người', [['stall', '/stɔːl/', 'sạp hàng'], ['vegetables', '/ˈvedʒtəblz/', 'rau củ'], ['bargaining', '/ˈbɑːɡənɪŋ/', 'mặc cả']],
      'In the foreground, a woman is selling vegetables at a stall, and a man is bargaining.', [0, 1, 2]],
    [W, 'Mô tả ảnh dây chuyền lắp ráp cho khách', [['operator', '/ˈɒpəreɪtə/', 'công nhân vận hành'], ['assembling', '/əˈsemblɪŋ/', 'đang lắp ráp'], ['safety gloves', '/ˈseɪfti ɡlʌvz/', 'găng tay bảo hộ']],
      "In the foreground, an operator is assembling a part, and she's wearing safety gloves.", [0, 1, 2]]
  ],
  'p2-background': [
    [A, 'Ảnh: một bãi biển', [['palm trees', '/ˈpɑːm triːz/', 'cây dừa, cây cọ'], ['waves', '/weɪvz/', 'sóng'], ['a hot afternoon', '/ə ˌhɒt ˌɑːftəˈnuːn/', 'buổi chiều nóng']],
      'In the background, there are some palm trees, and it looks like a hot afternoon.', [0, 2]],
    [W, 'Mô tả ảnh nhà kho gửi khách', [['shelves', '/ʃelvz/', 'kệ'], ['boxes', '/ˈbɒksɪz/', 'thùng hàng'], ['a busy warehouse', '/ə ˌbɪzi ˈweəhaʊs/', 'kho hàng bận rộn']],
      'In the background, there are shelves full of boxes, and it looks like a busy warehouse.', [0, 1, 2]],
    [A, 'Speaking Part 2: tả ảnh một khu phố cổ', [['a historic building', '/ə hɪˈstɒrɪk ˈbɪldɪŋ/', 'công trình lịch sử'], ['tourists', '/ˈtʊərɪsts/', 'khách du lịch'], ['a famous old town', '/ə ˌfeɪməs ˌəʊld ˈtaʊn/', 'khu phố cổ nổi tiếng']],
      'In the background, there are some tourists in front of a historic building, and it looks like a famous old town.', [0, 1, 2]]
  ],
  'p2-might': [
    [A, 'Ảnh: hai người đứng ở sân bay', [['travelling', '/ˈtrævəlɪŋ/', 'đi du lịch'], ['suitcases', '/ˈsuːtkeɪsɪz/', 'vali'], ['on holiday', '/ɒn ˈhɒlədeɪ/', 'đi nghỉ']],
      "I think they might be going on holiday, because they're carrying suitcases.", [1, 2]],
    [W, 'Họp với khách: đoán vì sao các chi tiết bị nứt', [['too thin', '/ˌtuː ˈθɪn/', 'quá mỏng'], ['crack', '/kræk/', 'nứt'], ['under load', '/ˌʌndə ˈləʊd/', 'khi chịu tải']],
      'I think they might be too thin, because they crack under load.', [0, 1, 2]]
  ],
  'p2-must': [
    [A, 'Ảnh: học sinh trong phòng thi', [['focused', '/ˈfəʊkəst/', 'tập trung'], ['taking an exam', '/ˌteɪkɪŋ ən ɪɡˈzæm/', 'đang làm bài thi'], ['serious', '/ˈsɪəriəs/', 'nghiêm túc']],
      'They all look serious, so they must be taking an exam.', [1, 2]],
    [W, 'Ảnh: đồng nghiệp trong phòng họp lúc tối', [['tired', '/ˈtaɪəd/', 'mệt'], ['working overtime', '/ˌwɜːkɪŋ ˈəʊvətaɪm/', 'làm thêm giờ'], ['deadline', '/ˈdedlaɪn/', 'hạn chót']],
      'They all look tired, so they must be working overtime before the deadline.', [0, 1, 2]]
  ],
  'p2-lasttime': [
    [L, 'Lần gần nhất bạn đi ăn ngoài', [['ate out', '/ˌeɪt ˈaʊt/', 'ăn ngoài'], ['last weekend', '/ˌlɑːst ˌwiːkˈend/', 'cuối tuần trước'], ['celebrated', '/ˈselɪbreɪtɪd/', 'ăn mừng']],
      "The last time I ate out was last weekend, when we celebrated a friend's birthday.", [0, 1, 2]],
    [W, 'Lần gần nhất bạn đi gặp khách hàng', [['visited a customer', '/ˈvɪzɪtɪd ə ˈkʌstəmə/', 'đi gặp khách hàng'], ['on site', '/ɒn ˈsaɪt/', 'tại chỗ, tại nhà máy khách'], ['installation', '/ˌɪnstəˈleɪʃn/', 'lắp đặt']],
      'The last time I visited a customer was in March, when we checked the installation on site.', [0, 1, 2]]
  ],
  'p2-atfirst': [
    [W, 'Kể lại lần đầu dùng phần mềm mới', [['confusing', '/kənˈfjuːzɪŋ/', 'khó hiểu'], ['got used to it', '/ˌɡɒt ˈjuːst tʊ ɪt/', 'quen dần'], ['tutorials', '/tjuːˈtɔːriəlz/', 'video hướng dẫn']],
      'At first, the software was confusing, but I watched some tutorials and got used to it.', [0, 1, 2]],
    [L, 'Kể lại một chuyến đi gặp mưa', [['exhausted', '/ɪɡˈzɔːstɪd/', 'kiệt sức'], ['kept going', '/ˌkept ˈɡəʊɪŋ/', 'vẫn đi tiếp'], ['heavy rain', '/ˌhevi ˈreɪn/', 'mưa to']],
      'At first, there was heavy rain, but we kept going.', [1, 2]]
  ],
  'p2-end': [
    [W, 'Kết quả của một dự án khó', [['solved the problem', '/ˌsɒlvd ðə ˈprɒbləm/', 'giải quyết vấn đề'], ['on time', '/ɒn ˈtaɪm/', 'đúng hạn'], ['satisfied', '/ˈsætɪsfaɪd/', 'hài lòng']],
      'In the end, we solved the problem, and the customer was satisfied.', [0, 2]],
    [L, 'Kết thúc một chuyến đi xa', [['arrived', '/əˈraɪvd/', 'đến nơi'], ['safely', '/ˈseɪfli/', 'an toàn'], ['went straight to bed', '/ˌwent ˈstreɪt tə ˈbed/', 'đi ngủ ngay']],
      'In the end, we arrived home safely, and I went straight to bed.', [0, 1, 2]]
  ],
  'p2-lookback': [
    [W, 'Nhìn lại dự án đầu tiên của bạn', [['challenging', '/ˈtʃælɪndʒɪŋ/', 'thử thách'], ['useful', '/ˈjuːsfl/', 'bổ ích'], ['experience', '/ɪkˈspɪəriəns/', 'kinh nghiệm']],
      'Looking back, it was not only challenging but also useful.', [0, 1]],
    [L, 'Nhìn lại một chuyến du lịch', [['memorable', '/ˈmemərəbl/', 'đáng nhớ'], ['affordable', '/əˈfɔːdəbl/', 'vừa túi tiền'], ['relaxing', '/rɪˈlæksɪŋ/', 'thư giãn']],
      'Looking back, it was not only memorable but also affordable.', [0, 1]]
  ],
  'p2-firstly': [
    [A, 'Lợi ích của việc đọc sách', [['vocabulary', '/vəˈkæbjələri/', 'vốn từ'], ['imagination', '/ɪˌmædʒɪˈneɪʃn/', 'trí tưởng tượng'], ['improve', '/ɪmˈpruːv/', 'cải thiện']],
      'Firstly, reading improves our vocabulary, because we see new words every day.', [0, 2]],
    [W, 'Lợi ích của việc review bản vẽ trước khi gửi khách', [['mistakes', '/mɪˈsteɪks/', 'lỗi'], ['early', '/ˈɜːli/', 'sớm'], ['rework', '/ˈriːwɜːk/', 'làm lại']],
      'Firstly, a review finds mistakes early, because two people check the drawing.', [0, 1]]
  ],
  'p2-if': [
    [A, 'Hệ quả của việc nhìn màn hình quá nhiều', [['screens', '/skriːnz/', 'màn hình'], ['sore eyes', '/ˌsɔːr ˈaɪz/', 'mỏi mắt'], ['sleep badly', '/ˌsliːp ˈbædli/', 'ngủ không ngon']],
      'If we look at screens all day, we often get sore eyes and sleep badly.', [0, 1, 2]],
    [W, 'Hệ quả của việc gửi bản vẽ không kiểm tra lại', [['double-check', '/ˌdʌbl ˈtʃek/', 'kiểm tra lại'], ['wrong dimensions', '/ˌrɒŋ daɪˈmenʃnz/', 'sai kích thước'], ['delay', '/dɪˈleɪ/', 'trễ']],
      "If we don't double-check the drawings, we often find wrong dimensions later.", [0, 1]]
  ],
  'p2-believe': [
    [A, 'Kết luận: trẻ em có nên chơi thể thao đồng đội?', [['children', '/ˈtʃɪldrən/', 'trẻ em'], ['team sports', '/ˌtiːm ˈspɔːts/', 'thể thao đồng đội'], ['teamwork', '/ˈtiːmwɜːk/', 'tinh thần đồng đội']],
      "That's why I believe children should play team sports.", [0, 1]],
    [W, 'Kết luận trong họp: nên dùng chi tiết tiêu chuẩn', [['standard parts', '/ˌstændəd ˈpɑːts/', 'chi tiết tiêu chuẩn'], ['reduce costs', '/rɪˌdjuːs ˈkɒsts/', 'giảm chi phí'], ['lead time', '/ˈliːd taɪm/', 'thời gian giao hàng']],
      "That's why I believe standard parts can reduce costs and lead time.", [0, 1, 2]],
    [A, 'Speaking Part 3: mạng xã hội và quyền riêng tư', [['individual', '/ˌɪndɪˈvɪdʒuəl/', 'cá nhân'], ['privacy', '/ˈprɪvəsi/', 'quyền riêng tư'], ['should be protected', '/ʃʊd bi prəˈtektɪd/', 'nên được bảo vệ']],
      "That's why I believe individual privacy should be protected online.", [0, 1, 2]]
  ],
  'p3-both': [
    [A, 'Hai ảnh: đi làm bằng xe buýt và bằng xe máy', [['ways of travelling', '/ˌweɪz əv ˈtrævəlɪŋ/', 'cách đi lại'], ['commuters', '/kəˈmjuːtəz/', 'người đi làm'], ['rush hour', '/ˈrʌʃ aʊə/', 'giờ cao điểm']],
      'Both pictures show ways of travelling to work during rush hour.', [0, 2]],
    [W, 'Slide so sánh hai phương án thiết kế', [['design options', '/dɪˈzaɪn ˌɒpʃnz/', 'phương án thiết kế'], ['the same function', '/ðə ˌseɪm ˈfʌŋkʃn/', 'cùng chức năng'], ['layout', '/ˈleɪaʊt/', 'bố trí']],
      'Both pictures show design options with the same function.', [0, 1]]
  ],
  'p3-whereas': [
    [A, 'Hai ảnh: học trên lớp và học online', [['classroom', '/ˈklɑːsruːm/', 'lớp học'], ['laptop', '/ˈlæptɒp/', 'máy tính xách tay'], ['on his own', '/ɒn hɪz ˈəʊn/', 'một mình']],
      "In the first picture, students are sitting in a classroom, whereas in the second one, a boy is studying on his own with a laptop.", [0, 1, 2]],
    [W, 'Hai phương án ghép khung: hàn và bắt bu lông', [['welded', '/ˈweldɪd/', 'được hàn'], ['bolted', '/ˈbəʊltɪd/', 'bắt bu lông'], ['easier to maintain', '/ˌiːziə tə meɪnˈteɪn/', 'dễ bảo trì hơn']],
      "In the first picture, the frame is welded, whereas in the second one, it's bolted, so it's easier to maintain.", [0, 1, 2]]
  ],
  'p3-looks': [
    [A, 'Hai ảnh: nhà hàng sang trọng và quán ăn đường phố', [['elegant', '/ˈelɪɡənt/', 'sang trọng'], ['lively', '/ˈlaɪvli/', 'sôi động'], ['street food', '/ˈstriːt fuːd/', 'đồ ăn đường phố']],
      'The first one looks elegant, while the second seems more lively.', [0, 1]],
    [W, 'So sánh hai mẫu vỏ máy', [['compact', '/kəmˈpækt/', 'gọn'], ['robust', '/rəʊˈbʌst/', 'chắc chắn'], ['bulky', '/ˈbʌlki/', 'cồng kềnh']],
      'The first one looks compact, while the second seems more robust.', [0, 1]]
  ],
  'p3-diff1': [
    [A, 'Khác biệt: mua sắm online và mua ở cửa hàng', [['convenient', '/kənˈviːniənt/', 'tiện lợi'], ['try on', '/ˌtraɪ ˈɒn/', 'mặc thử'], ['in person', '/ɪn ˈpɜːsn/', 'trực tiếp']],
      'Firstly, online shopping is convenient, whereas in a shop we can try on clothes in person.', [0, 1, 2]],
    [W, 'Khác biệt: nhôm và thép', [['aluminium', '/ˌæljəˈmɪniəm/', 'nhôm'], ['lighter', '/ˈlaɪtə/', 'nhẹ hơn'], ['stronger', '/ˈstrɒŋɡə/', 'bền hơn']],
      'Firstly, aluminium is lighter, whereas steel is stronger.', [0, 1, 2]]
  ],
  'p3-diff2': [
    [A, 'Khác biệt thứ hai: đi tàu và đi máy bay', [['comfortable', '/ˈkʌmftəbl/', 'thoải mái'], ['much faster', '/ˌmʌtʃ ˈfɑːstə/', 'nhanh hơn nhiều'], ['scenery', '/ˈsiːnəri/', 'phong cảnh']],
      'Secondly, the train is comfortable, while the plane is much faster.', [0, 1]],
    [W, 'Khác biệt thứ hai: gia công CNC và đúc', [['machining', '/məˈʃiːnɪŋ/', 'gia công cắt gọt'], ['casting', '/ˈkɑːstɪŋ/', 'đúc'], ['large quantities', '/ˌlɑːdʒ ˈkwɒntətiz/', 'số lượng lớn']],
      'Secondly, machining is better for prototypes, while casting is cheaper for large quantities.', [0, 1, 2]]
  ],
  'p3-prefer': [
    [W, 'Họp online hay họp trực tiếp?', [['face-to-face', '/ˌfeɪs tə ˈfeɪs/', 'trực tiếp'], ['misunderstandings', '/ˌmɪsʌndəˈstændɪŋz/', 'hiểu lầm'], ['save time', '/ˌseɪv ˈtaɪm/', 'tiết kiệm thời gian']],
      "Personally, I'd prefer face-to-face meetings, because there are fewer misunderstandings.", [0, 1]],
    [L, 'Đi Đà Lạt hay đi biển?', [['cool weather', '/ˌkuːl ˈweðə/', 'thời tiết mát mẻ'], ['scenery', '/ˈsiːnəri/', 'phong cảnh'], ['crowded beaches', '/ˌkraʊdɪd ˈbiːtʃɪz/', 'bãi biển đông người']],
      "Personally, I'd prefer Da Lat, because I love the cool weather and the scenery.", [0, 1]],
    [W, 'Giá đỡ bằng thép hay nhôm?', [['lightweight', '/ˈlaɪtweɪt/', 'nhẹ'], ['durable', '/ˈdjʊərəbl/', 'bền'], ['easy to machine', '/ˌiːzi tə məˈʃiːn/', 'dễ gia công']],
      "Personally, I'd prefer aluminium, because it's lightweight and easy to machine.", [0, 2]]
  ],
  'p3-choice': [
    [L, 'Được chọn: làm ở nhà hay ở văn phòng?', [['work from home', '/ˌwɜːk frəm ˈhəʊm/', 'làm ở nhà'], ['commute', '/kəˈmjuːt/', 'đi lại hằng ngày'], ['flexible', '/ˈfleksəbl/', 'linh hoạt']],
      "If I had the choice, I would work from home, because I wouldn't have to commute.", [0, 1]],
    [W, 'Được chọn: thêm người hay lùi hạn chót?', [['extend the deadline', '/ɪkˌstend ðə ˈdedlaɪn/', 'lùi hạn chót'], ['quality', '/ˈkwɒləti/', 'chất lượng'], ['rush', '/rʌʃ/', 'làm vội']],
      "If I had the choice, I would extend the deadline, because we shouldn't rush the quality checks.", [0, 1, 2]]
  ],
  'p3-experience': [
    [A, 'Ví dụ của bạn về đi lại trong thành phố', [['get stuck', '/ˌɡet ˈstʌk/', 'bị kẹt'], ['traffic', '/ˈtræfɪk/', 'giao thông'], ['every morning', '/ˌevri ˈmɔːnɪŋ/', 'mỗi sáng']],
      'For example, I often get stuck in traffic every morning.', [0, 1, 2]],
    [W, 'Ví dụ trong công việc cho ý kiến của bạn', [['use a checklist', '/ˌjuːz ə ˈtʃeklɪst/', 'dùng danh sách kiểm tra'], ['before', '/bɪˈfɔː/', 'trước khi'], ['release a drawing', '/rɪˌliːs ə ˈdrɔːɪŋ/', 'phát hành bản vẽ']],
      'For example, I use a checklist before I release a drawing.', [0, 1, 2]]
  ],
  'p4-talk': [
    [W, 'Kể về lần bạn phải xử lý lỗi gấp', [['urgent', '/ˈɜːdʒənt/', 'khẩn cấp'], ['fix', '/fɪks/', 'sửa'], ['production stopped', '/prəˌdʌkʃn ˈstɒpt/', 'sản xuất bị dừng']],
      "Well, I'd like to talk about a time when I had to fix an urgent problem because production stopped.", [0, 1, 2]],
    [L, 'Kể về lần bạn học một kỹ năng mới', [['learnt', '/lɜːnt/', 'đã học'], ['how to drive', '/ˌhaʊ tə ˈdraɪv/', 'lái xe ô tô'], ['instructor', '/ɪnˈstrʌktə/', 'thầy dạy']],
      "Well, I'd like to talk about a time when I learnt how to drive.", [0, 1]]
  ],
  'p4-happened': [
    [W, 'Chuyện đó xảy ra khi nào (kể với khách)', [['a few months ago', '/ə ˌfjuː ˈmʌnθs əˌɡəʊ/', 'vài tháng trước'], ['trial run', '/ˈtraɪəl rʌn/', 'chạy thử'], ['machine', '/məˈʃiːn/', 'máy']],
      'It happened a few months ago, when we did a trial run of a new machine.', [0, 1, 2]],
    [L, 'Chuyện đó xảy ra khi nào (một chuyến về quê)', [['during', '/ˈdjʊərɪŋ/', 'trong lúc'], ['Tet holiday', '/ˈtet ˌhɒlədeɪ/', 'kỳ nghỉ Tết'], ['hometown', '/ˈhəʊmtaʊn/', 'quê nhà']],
      'It happened during the Tet holiday, when I went back to my hometown.', [0, 1, 2]]
  ],
  'p4-during': [
    [W, 'Trong buổi họp online với khách', [['present', '/prɪˈzent/', 'trình bày'], ['share my screen', '/ˌʃeə maɪ ˈskriːn/', 'chia sẻ màn hình'], ['a bit stressful', '/ə ˌbɪt ˈstresfl/', 'hơi căng thẳng']],
      'During the meeting, I had to share my screen and present the design, which was a bit stressful.', [0, 1, 2]],
    [L, 'Trong một chuyến đi', [['ask for directions', '/ˌɑːsk fə dəˈrekʃnz/', 'hỏi đường'], ['strangers', '/ˈstreɪndʒəz/', 'người lạ'], ['fun', '/fʌn/', 'vui']],
      'During the trip, I had to ask strangers for directions, which was actually fun.', [1, 2]]
  ],
  'p4-felt': [
    [W, 'Cảm xúc khi thiết kế được duyệt', [['relieved', '/rɪˈliːvd/', 'nhẹ nhõm'], ['proud of', '/ˈpraʊd əv/', 'tự hào về'], ['approved', '/əˈpruːvd/', 'được duyệt']],
      'As for how I felt, I was relieved when the design was approved.', [0, 2]],
    [L, 'Cảm xúc khi lần đầu đi máy bay', [['nervous', '/ˈnɜːvəs/', 'hồi hộp'], ['thrilled', '/θrɪld/', 'rất phấn khích'], ['take off', '/ˌteɪk ˈɒf/', 'cất cánh']],
      'As for how I felt, I was nervous but thrilled when the plane started to take off.', [0, 1, 2]]
  ],
  'p4-moment': [
    [W, 'Khoảnh khắc chạy thử máy thành công', [['worked perfectly', '/ˌwɜːkt ˈpɜːfɪktli/', 'chạy hoàn hảo'], ['relieved', '/rɪˈliːvd/', 'nhẹ nhõm'], ['satisfied', '/ˈsætɪsfaɪd/', 'hài lòng']],
      'But when the machine worked perfectly, I felt relieved and satisfied.', [0, 1, 2]],
    [L, 'Khoảnh khắc nhận kết quả thi', [['got the result', '/ˌɡɒt ðə rɪˈzʌlt/', 'nhận kết quả'], ['over the moon', '/ˌəʊvə ðə ˈmuːn/', 'vui sướng'], ['passed', '/pɑːst/', 'đậu, qua']],
      'But when I got the result and saw that I passed, I felt over the moon.', [0, 1, 2]]
  ],
  'p4-reminded': [
    [W, 'Bài học rút ra sau một sự cố', [['communication', '/kəˌmjuːnɪˈkeɪʃn/', 'giao tiếp'], ['matters', '/ˈmætəz/', 'quan trọng'], ['details', '/ˈdiːteɪlz/', 'chi tiết']],
      'It reminded me that clear communication matters as much as the details.', [0, 1, 2]],
    [L, 'Bài học sau một chuyến đi cùng gia đình', [['spend time with', '/ˌspend ˈtaɪm wɪð/', 'dành thời gian với'], ['family', '/ˈfæməli/', 'gia đình'], ['precious', '/ˈpreʃəs/', 'quý giá']],
      'It reminded me that time with family is precious.', [1, 2]]
  ],
  'p4-whether': [
    [A, 'Học tiếng Anh có quan trọng không?', [['learning English', '/ˌlɜːnɪŋ ˈɪŋɡlɪʃ/', 'học tiếng Anh'], ['necessary', '/ˈnesəsəri/', 'cần thiết'], ['career', '/kəˈrɪə/', 'sự nghiệp']],
      'Finally, as for whether learning English is necessary, I really think it is, especially for my career.', [0, 1, 2]],
    [W, 'Có nên họp review bản vẽ mỗi tuần không?', [['weekly', '/ˈwiːkli/', 'hằng tuần'], ['design reviews', '/dɪˈzaɪn rɪˌvjuːz/', 'buổi review thiết kế'], ['worth the time', '/ˌwɜːθ ðə ˈtaɪm/', 'đáng thời gian']],
      "Finally, as for whether weekly design reviews are useful, I really think they're worth the time.", [0, 1, 2]]
  ],
  'w-ifiwere': [
    [W, 'Đồng nghiệp mới hỏi cách học phần mềm CAD', [['online course', '/ˌɒnlaɪn ˈkɔːs/', 'khoá học online'], ['step by step', '/ˌstep baɪ ˈstep/', 'từng bước'], ['confident', '/ˈkɒnfɪdənt/', 'tự tin']],
      "If I were you, I'd take an online course and learn step by step, because it'll make you more confident.", [0, 1, 2]],
    [L, 'Bạn hỏi có nên đặt phòng sớm cho kỳ nghỉ lễ', [['book early', '/ˌbʊk ˈɜːli/', 'đặt sớm'], ['crowded', '/ˈkraʊdɪd/', 'đông'], ['cheaper', '/ˈtʃiːpə/', 'rẻ hơn']],
      "If I were you, I'd book early, because it's cheaper and less crowded.", [0, 1, 2]]
  ],
  'w-couldalso': [
    [W, 'Thêm mẹo cho đồng nghiệp trước buổi họp với khách', [['prepare slides', '/prɪˌpeə ˈslaɪdz/', 'chuẩn bị slide'], ['in advance', '/ɪn ədˈvɑːns/', 'trước'], ['saves time', '/ˌseɪvz ˈtaɪm/', 'tiết kiệm thời gian']],
      'You could also prepare slides in advance, which saves time in the meeting.', [0, 1, 2]],
    [L, 'Thêm mẹo cho bạn bị mất ngủ', [['turn off', '/ˌtɜːn ˈɒf/', 'tắt'], ['phone', '/fəʊn/', 'điện thoại'], ['helps a lot', '/ˌhelps ə ˈlɒt/', 'giúp ích nhiều']],
      'You could also turn off your phone an hour before bed, which helps a lot.', [0, 1, 2]]
  ],
  'w-partly': [
    [A, '"Trẻ em không nên dùng điện thoại." Bạn nghĩ sao?', [['useful', '/ˈjuːsfl/', 'hữu ích'], ['for studying', '/fə ˈstʌdiɪŋ/', 'để học'], ['limit', '/ˈlɪmɪt/', 'giới hạn']],
      'I partly agree. Phones are useful for studying, but parents should limit the time.', [0, 1, 2]],
    [W, '"Nên họp online thay vì gặp trực tiếp." Bạn nghĩ sao?', [['save travel time', '/ˌseɪv ˈtrævl taɪm/', 'tiết kiệm thời gian đi lại'], ['samples', '/ˈsɑːmplz/', 'mẫu'], ['face to face', '/ˌfeɪs tə ˈfeɪs/', 'trực tiếp']],
      'I partly agree. Online meetings save travel time, but we should check samples face to face.', [0, 1, 2]]
  ],
  'w-onehand': [
    [A, 'Mạng xã hội — mặt tốt', [['keep in touch', '/ˌkiːp ɪn ˈtʌtʃ/', 'giữ liên lạc'], ['social media', '/ˌsəʊʃl ˈmiːdiə/', 'mạng xã hội'], ['relatives', '/ˈrelətɪvz/', 'họ hàng']],
      'On the one hand, social media helps us keep in touch with relatives, which is great.', [0, 1, 2]],
    [W, 'Tự động hoá trong nhà máy — mặt tốt', [['automation', '/ˌɔːtəˈmeɪʃn/', 'tự động hoá'], ['productivity', '/ˌprɒdʌkˈtɪvəti/', 'năng suất'], ['repetitive tasks', '/rɪˌpetətɪv ˈtɑːsks/', 'việc lặp lại']],
      'On the one hand, automation reduces repetitive tasks, which is great.', [0, 2]],
    [A, 'Writing Part 3: học trực tuyến — mặt tốt', [['platform', '/ˈplætfɔːm/', 'nền tảng'], ['at their own pace', '/ət ðeər ˌəʊn ˈpeɪs/', 'theo tốc độ riêng'], ['flexible', '/ˈfleksəbl/', 'linh hoạt']],
      'On the one hand, online platforms let students learn at their own pace, which is great.', [0, 1]]
  ],
  'w-otherhand': [
    [A, 'Mạng xã hội — mặt xấu', [['fake news', '/ˌfeɪk ˈnjuːz/', 'tin giả'], ['waste time', '/ˌweɪst ˈtaɪm/', 'phí thời gian'], ['addictive', '/əˈdɪktɪv/', 'gây nghiện']],
      "On the other hand, it can be addictive, and there's a lot of fake news.", [0, 2]],
    [W, 'Tự động hoá trong nhà máy — mặt xấu', [['expensive', '/ɪkˈspensɪv/', 'đắt'], ['maintenance', '/ˈmeɪntənəns/', 'bảo trì'], ['skilled staff', '/ˌskɪld ˈstɑːf/', 'nhân viên tay nghề cao']],
      'On the other hand, the machines are expensive and need skilled staff for maintenance.', [0, 1, 2]]
  ],
  'w-balance': [
    [A, 'Kết luận về làm việc và nghỉ ngơi', [['work-life balance', '/ˌwɜːk laɪf ˈbæləns/', 'cân bằng công việc – cuộc sống'], ['rest', '/rest/', 'nghỉ ngơi'], ['in the long run', '/ɪn ðə ˌlɒŋ ˈrʌn/', 'về lâu dài']],
      'So balance is the key. We need enough rest to work well in the long run.', [1, 2]],
    [W, 'Kết luận: giảm chi phí nhưng giữ chất lượng', [['cost', '/kɒst/', 'chi phí'], ['quality', '/ˈkwɒləti/', 'chất lượng'], ['compromise', '/ˈkɒmprəmaɪz/', 'thoả hiệp']],
      "So balance is the key. We can't cut cost if it hurts quality.", [0, 1]]
  ],
  'w-reasons': [
    [A, 'Có nên học nấu ăn không?', [['useful', '/ˈjuːsfl/', 'hữu ích'], ['essential', '/ɪˈsenʃl/', 'thiết yếu'], ['life skill', '/ˈlaɪf skɪl/', 'kỹ năng sống']],
      "Yes, I think it's a useful life skill, for two main reasons.", [0, 2]],
    [W, 'Có nên đào tạo kỹ nhân viên mới không?', [['worthwhile', '/ˌwɜːθˈwaɪl/', 'đáng làm'], ['necessary', '/ˈnesəsəri/', 'cần thiết'], ['training', '/ˈtreɪnɪŋ/', 'đào tạo']],
      "Yes, I think it's necessary and worthwhile, for two main reasons.", [0, 1]]
  ],
  'w-usually': [
    [L, 'Bạn thường làm gì sáng Chủ nhật?', [['go jogging', '/ˌɡəʊ ˈdʒɒɡɪŋ/', 'chạy bộ'], ['clear my head', '/ˌklɪə maɪ ˈhed/', 'đầu óc thoáng'], ['early', '/ˈɜːli/', 'sớm']],
      'I usually go jogging early on Sunday, because it helps me clear my head.', [0, 1, 2]],
    [W, 'Bạn thường làm gì trước khi gửi bản vẽ?', [['check the tolerances', '/ˌtʃek ðə ˈtɒlərənsɪz/', 'kiểm tra dung sai'], ['avoid mistakes', '/əˌvɔɪd mɪˈsteɪks/', 'tránh sai sót'], ['twice', '/twaɪs/', 'hai lần']],
      'I usually check the tolerances twice, because it helps me avoid mistakes.', [0, 1, 2]]
  ],
  'w-thatswhy': [
    [A, 'Chốt câu: vì sao bạn vẫn thích đọc sách', [['bookshop', '/ˈbʊkʃɒp/', 'hiệu sách'], ['still', '/stɪl/', 'vẫn'], ['every month', '/ˌevri ˈmʌnθ/', 'mỗi tháng']],
      "That's why I still go to the bookshop every month.", [0, 1, 2]],
    [W, 'Chốt câu khi giải thích quyết định cho khách', [['changed the material', '/ˌtʃeɪndʒd ðə məˈtɪəriəl/', 'đổi vật liệu'], ['weight', '/weɪt/', 'trọng lượng'], ['reduce', '/rɪˈdjuːs/', 'giảm']],
      "That's why we changed the material to reduce the weight.", [0, 1, 2]]
  ],
  'w-tworeasons': [
    [A, 'Vì sao giới trẻ thích sống ở thành phố?', [['job opportunities', '/ˌdʒɒb ˌɒpəˈtjuːnətiz/', 'cơ hội việc làm'], ['entertainment', '/ˌentəˈteɪnmənt/', 'giải trí'], ['firstly', '/ˈfɜːstli/', 'thứ nhất']],
      'I think there are two main reasons. Firstly, there are more job opportunities.', [0, 2]],
    [W, 'Vì sao lô hàng bị khách trả về?', [['defects', '/ˈdiːfekts/', 'lỗi'], ['packaging', '/ˈpækɪdʒɪŋ/', 'đóng gói'], ['damaged', '/ˈdæmɪdʒd/', 'hư hỏng']],
      'I think there are two main reasons. Some parts had defects, and the packaging was damaged.', [0, 1, 2]]
  ],
  'e-heard': [
    [W, 'Nhắn đồng nghiệp thân về tin mới ở công ty', [['new canteen', '/ˌnjuː kænˈtiːn/', 'căng tin mới'], ['opening', '/ˈəʊpnɪŋ/', 'khai trương'], ['next week', '/ˌnekst ˈwiːk/', 'tuần sau']],
      'Have you heard about the new canteen opening next week?', [0, 1, 2]],
    [L, 'Email cho bạn về chuyến cắm trại của CLB', [['camping trip', '/ˈkæmpɪŋ trɪp/', 'chuyến cắm trại'], ['organise', '/ˈɔːɡənaɪz/', 'tổ chức'], ['the club', '/ðə ˈklʌb/', 'câu lạc bộ']],
      'Have you heard about the camping trip the club wants to organise?', [0, 1, 2]]
  ],
  'e-excited': [
    [W, 'Báo bạn tin công ty mua máy mới', [['latest technology', '/ˌleɪtɪst tekˈnɒlədʒi/', 'công nghệ mới nhất'], ['learn', '/lɜːn/', 'học'], ['skills', '/skɪlz/', 'kỹ năng']],
      "I'm quite excited about it, because I can learn new skills with the latest technology.", [0, 1, 2]],
    [L, 'Hào hứng về chuyến đi biển', [['never been', '/ˌnevə ˈbiːn/', 'chưa từng đến'], ['the beach', '/ðə ˈbiːtʃ/', 'biển'], ['a break', '/ə ˈbreɪk/', 'kỳ nghỉ ngắn']],
      "I'm quite excited about it, because I really need a break at the beach.", [1, 2]],
    [A, 'Email cho bạn (Writing Part 4): háo hức về lễ hội thường niên của CLB', [['annual', '/ˈænjuːəl/', 'hằng năm'], ['festival', '/ˈfestɪvl/', 'lễ hội'], ['meet everyone', '/ˌmiːt ˈevriwʌn/', 'gặp mọi người']],
      "I'm quite excited about it, because the annual festival is a great chance to meet everyone.", [0, 1, 2]]
  ],
  'e-worried': [
    [W, 'Lo về lịch dự án mới', [['schedule', '/ˈʃedjuːl/', 'lịch'], ['too tight', '/ˌtuː ˈtaɪt/', 'quá gấp'], ['quality', '/ˈkwɒləti/', 'chất lượng']],
      "I'm a bit worried about it, because the schedule is too tight for proper quality checks.", [0, 1, 2]],
    [L, 'Lo về việc CLB tăng phí', [['membership fee', '/ˈmembəʃɪp fiː/', 'phí thành viên'], ['afford', '/əˈfɔːd/', 'đủ tiền chi trả'], ['students', '/ˈstjuːdnts/', 'sinh viên']],
      "I'm a bit worried about it, because many students can't afford the new membership fee.", [0, 1, 2]]
  ],
  'e-should': [
    [W, 'Đề xuất với đồng nghiệp', [['set up a meeting', '/ˌset ʌp ə ˈmiːtɪŋ/', 'sắp xếp cuộc họp'], ['supplier', '/səˈplaɪə/', 'nhà cung cấp'], ['as soon as possible', '/əz ˌsuːn əz ˈpɒsəbl/', 'càng sớm càng tốt']],
      'I think we should set up a meeting with the supplier as soon as possible.', [0, 1, 2]],
    [L, 'Đề xuất với bạn trong CLB', [['fundraising', '/ˈfʌndreɪzɪŋ/', 'gây quỹ'], ['charity', '/ˈtʃærəti/', 'từ thiện'], ['instead', '/ɪnˈsted/', 'thay vào đó']],
      'I think we should organise a charity event for fundraising instead.', [0, 1, 2]]
  ],
  'e-thatway': [
    [W, 'Nói lợi ích của đề xuất', [['avoid delays', '/əˌvɔɪd dɪˈleɪz/', 'tránh trễ'], ['on schedule', '/ɒn ˈʃedjuːl/', 'đúng tiến độ'], ['everyone', '/ˈevriwʌn/', 'mọi người']],
      'That way, we can avoid delays and keep everyone on schedule.', [0, 1, 2]],
    [L, 'Lợi ích của việc chia tiền trong nhóm bạn', [['share the cost', '/ˌʃeə ðə ˈkɒst/', 'chia tiền'], ['cheaper', '/ˈtʃiːpə/', 'rẻ hơn'], ['join', '/dʒɔɪn/', 'tham gia']],
      "That way, we can share the cost, so it's cheaper for everyone to join.", [0, 1, 2]]
  ],
  'e-writeback': [
    [L, 'Kết thư cho bạn thân', [['take care', '/ˌteɪk ˈkeə/', 'giữ gìn sức khoẻ'], ['best wishes', '/ˌbest ˈwɪʃɪz/', 'thân chúc'], ['let me know', '/ˌlet mi ˈnəʊ/', 'cho mình biết']],
      'Write back soon! Take care and let me know what you think.', [0, 2]],
    [W, 'Kết tin nhắn cho đồng nghiệp thân', [['talk soon', '/ˌtɔːk ˈsuːn/', 'nói chuyện sau nhé'], ['cheers', '/tʃɪəz/', 'cảm ơn nhé'], ['keep me posted', '/ˌkiːp mi ˈpəʊstɪd/', 'báo mình tiến độ nhé']],
      'Write back soon! Keep me posted. Cheers.', [1, 2]]
  ],
  'f-respond': [
    [W, 'Trả lời email khách hỏi về thay đổi thiết kế', [['design change', '/dɪˈzaɪn tʃeɪndʒ/', 'thay đổi thiết kế'], ['request', '/rɪˈkwest/', 'yêu cầu'], ['bracket', '/ˈbrækɪt/', 'giá đỡ']],
      'I am writing in response to your recent email about the design change request for the bracket.', [0, 1, 2]],
    [L, 'Trả lời email ban quản lý về giờ mở cửa hồ bơi', [['opening hours', '/ˈəʊpnɪŋ aʊəz/', 'giờ mở cửa'], ['swimming pool', '/ˈswɪmɪŋ puːl/', 'hồ bơi'], ['residents', '/ˈrezɪdənts/', 'cư dân']],
      'I am writing in response to your recent email about the new opening hours of the swimming pool.', [0, 1]]
  ],
  'f-share': [
    [W, 'Email sếp về chương trình đào tạo mới', [['training programme', '/ˈtreɪnɪŋ ˌprəʊɡræm/', 'chương trình đào tạo'], ['new', '/njuː/', 'mới'], ['staff', '/stɑːf/', 'nhân viên']],
      'I was really excited to hear about the new training programme for staff, so I would like to share a few thoughts.', [0, 1, 2]],
    [L, 'Email ban tổ chức lễ hội ẩm thực', [['food festival', '/ˈfuːd ˌfestɪvl/', 'lễ hội ẩm thực'], ['local', '/ˈləʊkl/', 'địa phương'], ['this summer', '/ðɪs ˈsʌmə/', 'hè này']],
      'I was really excited to hear about the local food festival this summer, so I would like to share a few thoughts.', [0, 1, 2]]
  ],
  'f-although': [
    [W, 'Email về việc rút ngắn thời gian kiểm tra hàng', [['cut costs', '/ˌkʌt ˈkɒsts/', 'cắt giảm chi phí'], ['inspection', '/ɪnˈspekʃn/', 'kiểm tra'], ['the need to', '/ðə ˈniːd tə/', 'sự cần thiết phải']],
      'Although I understand the need to cut costs, I feel a little worried, so I would like to share a few thoughts about the inspection time.', [0, 1, 2]],
    [L, 'Email về việc thư viện đóng cửa sớm', [['close earlier', '/ˌkləʊz ˈɜːliə/', 'đóng cửa sớm hơn'], ['library', '/ˈlaɪbrəri/', 'thư viện'], ['save energy', '/ˌseɪv ˈenədʒi/', 'tiết kiệm điện']],
      'Although I understand why the library will close earlier to save energy, I feel a little worried, so I would like to share a few thoughts.', [0, 1, 2]]
  ],
  'f-benefits': [
    [W, 'Email đề xuất hệ thống quản lý bản vẽ', [['document control', '/ˌdɒkjumənt kənˈtrəʊl/', 'quản lý tài liệu'], ['system', '/ˈsɪstəm/', 'hệ thống'], ['version', '/ˈvɜːʃn/', 'phiên bản']],
      'In my opinion, a document control system has two main benefits.', [0, 1]],
    [L, 'Email CLB về buổi workshop cuối tuần', [['weekend workshop', '/ˌwiːkend ˈwɜːkʃɒp/', 'buổi workshop cuối tuần'], ['beginners', '/bɪˈɡɪnəz/', 'người mới'], ['practical', '/ˈpræktɪkl/', 'thực tế']],
      'In my opinion, a practical weekend workshop for beginners has two main benefits.', [0, 1, 2]]
  ],
  'f-firstly': [
    [W, 'Lợi ích thứ nhất của hệ thống quản lý bản vẽ', [['reduces errors', '/rɪˌdjuːsɪz ˈerəz/', 'giảm sai sót'], ['latest version', '/ˌleɪtɪst ˈvɜːʃn/', 'phiên bản mới nhất'], ['the whole team', '/ðə ˌhəʊl ˈtiːm/', 'cả nhóm']],
      'Firstly, it reduces errors, because everyone uses the latest version, which is good for the whole team.', [0, 1, 2]],
    [L, 'Lợi ích thứ nhất của workshop CLB', [['build confidence', '/ˌbɪld ˈkɒnfɪdəns/', 'xây dựng sự tự tin'], ['new members', '/ˌnjuː ˈmembəz/', 'thành viên mới'], ['the whole club', '/ðə ˌhəʊl ˈklʌb/', 'cả câu lạc bộ']],
      'Firstly, it helps new members build confidence, which is good for the whole club.', [0, 1, 2]],
    [A, 'Email gửi CLB: lợi ích thứ nhất của một bảng khảo sát thành viên', [['identify', '/aɪˈdentɪfaɪ/', 'xác định, nhận diện'], ['what members need', '/ˌwɒt ˈmembəz ˈniːd/', 'thành viên cần gì'], ['plan activities', '/ˌplæn ækˈtɪvətiz/', 'lên kế hoạch hoạt động']],
      'Firstly, it helps us identify what members need, which is good for the whole club.', [0, 1]]
  ],
  'f-secondly': [
    [W, 'Lợi ích thứ hai: mọi phòng ban đều được cập nhật', [['keeps everyone updated', '/ˌkiːps ˌevriwʌn ʌpˈdeɪtɪd/', 'giúp mọi người luôn cập nhật'], ['departments', '/dɪˈpɑːtmənts/', 'các phòng ban'], ['left out', '/ˌleft ˈaʊt/', 'bị bỏ rơi']],
      'Secondly, it keeps everyone updated across departments, so nobody feels left out.', [0, 1, 2]],
    [L, 'Lợi ích thứ hai của hoạt động nhóm', [['get to know', '/ˌɡet tə ˈnəʊ/', 'làm quen'], ['each other', '/iːtʃ ˈʌðə/', 'nhau'], ['left out', '/ˌleft ˈaʊt/', 'bị bỏ rơi']],
      'Secondly, it helps people get to know each other, so nobody feels left out.', [0, 1, 2]]
  ],
  'f-suggest': [
    [W, 'Đề xuất cách triển khai hệ thống mới', [['holding', '/ˈhəʊldɪŋ/', 'tổ chức'], ['a short training session', '/ə ˌʃɔːt ˈtreɪnɪŋ ˌseʃn/', 'buổi đào tạo ngắn'], ['before launch', '/bɪˌfɔː ˈlɔːntʃ/', 'trước khi triển khai']],
      'Therefore, I would suggest holding a short training session before launch.', [0, 1, 2]],
    [L, 'Đề xuất cho CLB', [['inviting', '/ɪnˈvaɪtɪŋ/', 'mời'], ['guest speakers', '/ˌɡest ˈspiːkəz/', 'diễn giả khách mời'], ['once a month', '/ˌwʌns ə ˈmʌnθ/', 'mỗi tháng một lần']],
      'Therefore, I would suggest inviting guest speakers once a month.', [0, 1, 2]],
    [A, 'Email gửi CLB (Writing Part 4): đề xuất cách thu hút thêm thành viên', [['promote', '/prəˈməʊt/', 'quảng bá, thúc đẩy'], ['social media', '/ˌsəʊʃl ˈmiːdiə/', 'mạng xã hội'], ['local events', '/ˌləʊkl ɪˈvents/', 'sự kiện địa phương']],
      'Therefore, I would suggest that we promote the club on social media and at local events.', [0, 1, 2]]
  ],
  'f-worth': [
    [W, 'Thừa nhận công sức khi dùng hệ thống mới', [['set up', '/ˌset ˈʌp/', 'thiết lập'], ['effort', '/ˈefət/', 'công sức'], ['in the beginning', '/ɪn ðə bɪˈɡɪnɪŋ/', 'lúc đầu']],
      'Although it takes some effort to set up in the beginning, I believe it is worth it.', [0, 1, 2]],
    [L, 'Thừa nhận vé lễ hội đắt hơn', [['cost a little more', '/ˌkɒst ə ˌlɪtl ˈmɔː/', 'tốn hơn một chút'], ['ticket', '/ˈtɪkɪt/', 'vé'], ['experience', '/ɪkˈspɪəriəns/', 'trải nghiệm']],
      'Although the ticket may cost a little more, I believe it is worth it for the experience.', [0, 1, 2]]
  ],
  'f-ifdone': [
    [W, 'Kết quả nếu đề xuất được làm', [['deliver', '/dɪˈlɪvə/', 'giao hàng'], ['on time', '/ɒn ˈtaɪm/', 'đúng hạn'], ['customers', '/ˈkʌstəməz/', 'khách hàng']],
      'If this is done, we will be able to deliver on time, and our customers will be happier.', [0, 1, 2]],
    [L, 'Kết quả nếu khu phố làm theo đề xuất', [['take part in', '/ˌteɪk ˈpɑːt ɪn/', 'tham gia'], ['residents', '/ˈrezɪdənts/', 'cư dân'], ['community', '/kəˈmjuːnəti/', 'cộng đồng']],
      'If this is done, more residents will take part in community activities.', [0, 1, 2]]
  ],
  'f-thanks': [
    [W, 'Cảm ơn khách hàng cuối email', [['your quick reply', '/jɔː ˌkwɪk rɪˈplaɪ/', 'phản hồi nhanh của anh/chị'], ['support', '/səˈpɔːt/', 'hỗ trợ'], ['considering', '/kənˈsɪdərɪŋ/', 'cân nhắc']],
      'Thank you for your quick reply and support.', [0, 1]],
    [L, 'Cảm ơn ban quản lý CLB', [['taking the time', '/ˌteɪkɪŋ ðə ˈtaɪm/', 'dành thời gian'], ['my suggestions', '/maɪ səˈdʒestʃənz/', 'đề xuất của tôi'], ['consider', '/kənˈsɪdə/', 'xem xét']],
      'Thank you for taking the time to consider my suggestions.', [0, 1, 2]]
  ],
  'f-lookforward': [
    [W, 'Kết email gửi khách sau khi gửi bản vẽ sửa', [['your feedback', '/jɔː ˈfiːdbæk/', 'phản hồi của anh/chị'], ['the revised drawing', '/ðə rɪˌvaɪzd ˈdrɔːɪŋ/', 'bản vẽ đã sửa'], ['meeting you', '/ˈmiːtɪŋ ju/', 'gặp anh/chị']],
      'I look forward to your feedback on the revised drawing.', [0, 1]],
    [L, 'Kết email gửi ban tổ chức sự kiện', [['hearing from you', '/ˈhɪərɪŋ frəm ju/', 'nhận tin từ anh/chị'], ['soon', '/suːn/', 'sớm'], ['the event', '/ði ɪˈvent/', 'sự kiện']],
      'I look forward to hearing from you soon.', [0, 1]]
  ]
};
// Nối âm viết tay (ghi đè bản tự sinh)
module.exports.LINKS = {
  'p3-prefer': [["I'd‿prefer", '/d/ chạm nhẹ rồi sang /p/ — không bỏ /d/'], ['first‿one', '/t/ gần như nuốt mất: "firs-one"'], ['fresh‿air', 'nối /ʃ/ sang /eə/: "fre-shair"']]
};
