/* Dữ liệu 15 đề Reading — chuyển NGUYÊN VĂN từ aptis_reading_all.html (commit 96b0bb6, dòng 187–3816).
   Sửa nội dung đề ở file này. Part 1: mỗi ô có "opts" = 3 lựa chọn (gồm đáp án), hiện theo đúng thứ tự này.
   Lựa chọn thật của đề thi chỉ biết được ở Đề 1 câu 1–2 và Đề 3/5 câu 5; các lựa chọn còn lại do người soạn app viết (cùng kiểu bẫy). READING_EXT / READING_RESET vẫn nằm trong aptis_reading_all.html (plan.html đọc chúng ở đó).
   Gắn vào globalThis.READING_DATA để trang Reading và test (Node vm) cùng dùng. */
(function (root) {
const TESTS=[
  null,
  null,
  null,
  null,
  null,
  null,
  {
    "id": "Đề 7",
    "p1": {
      "title": "A Busy Day at Work — Choose one word (A, B or C) to complete gaps 1–5. (Email from Billy)",
      "sample": "I got to the office early (example) to prepare for my first meeting.",
      "gaps": [
        {
          "pre": "It will be a",
          "ans": "long",
          "opts": ["long", "short", "tall"],
          "post": "day because my last meeting ends at seven.",
          "vi": "Hôm nay sẽ là một ngày dài vì cuộc họp cuối của tôi kết thúc lúc bảy giờ.",
          "why": "\"a + tính từ + day\". Họp tới 7 giờ tối → \"a long day\" = một ngày dài."
        },
        {
          "pre": "I need the",
          "ans": "details",
          "opts": ["colour", "details", "writer"],
          "post": "of the report, especially last month's sales figures.",
          "vi": "Tôi cần các chi tiết của bản báo cáo, đặc biệt là số liệu bán hàng tháng trước.",
          "why": "\"the details of + danh từ\" = các chi tiết của cái gì. \"especially last month's sales figures\" chính là một chi tiết cụ thể của báo cáo."
        },
        {
          "pre": "Can you print a",
          "ans": "copy",
          "opts": ["copies", "paper", "copy"],
          "post": "of the report for my meeting?",
          "vi": "Bạn in giúp tôi một bản báo cáo cho cuộc họp được không?",
          "why": "\"print a copy of + tài liệu\" = in một bản của tài liệu nào đó. Sau \"a\" cần danh từ số ít."
        },
        {
          "pre": "I am",
          "ans": "busy",
          "opts": ["busy", "free", "busily"],
          "post": "with my work, so I'll call you after lunch.",
          "vi": "Tôi đang bận việc, nên tôi sẽ gọi cho bạn sau bữa trưa.",
          "why": "\"be busy with + việc\" = bận với việc gì. Vế sau \"so I'll call you after lunch\" (để lát nữa gọi) cho thấy giờ đang bận."
        },
        {
          "pre": "I have two meetings with my",
          "ans": "client",
          "opts": ["clients", "client", "computer"],
          "post": "to discuss her new website.",
          "vi": "Tôi có hai cuộc họp với khách hàng của tôi để bàn về trang web mới của cô ấy.",
          "why": "\"my + danh từ chỉ người\". \"her new website\" → đó là một người, mình làm website cho họ → \"client\" = khách hàng."
        }
      ]
    },
    "p2": {
      "title": "Stone Tower — Put the sentences in the right order.",
      "sample": "0. A stone tower on a small island once played an important role in keeping the local people safe.",
      "correct": [
        "The island's first settlers arrived a thousand years ago and found stones throughout the island.",
        "They used the stones to construct the tower that stands on the hill today.",
        "From the hilltop, people could spot boats a long way offshore.",
        "This early warning meant that an enemy could not attack unexpectedly by sea.",
        "As a result, the island stayed safe for many centuries."
      ],
      "ex": [
        {
          "vi": "Những người định cư đầu tiên đến đảo cách đây một nghìn năm và thấy đá ở khắp nơi trên đảo.",
          "why": "Mốc sớm nhất: \"first settlers arrived a thousand years ago\" — bắt đầu câu chuyện về hòn đảo ở câu 0."
        },
        {
          "vi": "Họ dùng những viên đá đó để xây ngọn tháp vẫn còn đứng trên đồi ngày nay.",
          "why": "\"They\" trỏ về \"settlers\", \"the stones\" trỏ về \"found stones\" ở câu trước → bước tiếp: xây tháp."
        },
        {
          "vi": "Từ đỉnh đồi, người ta có thể nhìn thấy thuyền từ rất xa ngoài khơi.",
          "why": "\"From the hilltop\" trỏ về \"the hill\" nơi có tháp ở câu trước → công dụng của tháp."
        },
        {
          "vi": "Việc cảnh báo sớm này có nghĩa là kẻ thù không thể tấn công bất ngờ bằng đường biển.",
          "why": "\"This early warning\" tóm lại việc \"spot boats a long way offshore\" ở câu trước."
        },
        {
          "vi": "Nhờ vậy, hòn đảo được an toàn suốt nhiều thế kỷ.",
          "why": "\"As a result\" = kết quả cuối cùng, quay về ý \"keeping the local people safe\" ở câu 0."
        }
      ]
    },
    "p3": {
      "title": "Applying for a Job Online — Put the sentences in the right order.",
      "sample": "0. Here are the steps for applying for a job online.",
      "correct": [
        "Go to the Careers page on our website and open the online application form, which is divided into sections.",
        "In the first section, enter your personal details, including your name and email address.",
        "In the next section, add your work experience, including the names of the companies you worked for and the positions you held.",
        "Once you have completed both sections, click the Submit button at the bottom of the form.",
        "After you submit your application, you will receive a confirmation email from us."
      ],
      "ex": [
        {
          "vi": "Vào trang Tuyển dụng trên website của chúng tôi và mở mẫu đơn ứng tuyển trực tuyến, mẫu này được chia thành các phần.",
          "why": "Bước đầu: mở mẫu đơn. Câu này giới thiệu \"divided into sections\" để các câu sau nói từng phần."
        },
        {
          "vi": "Ở phần đầu tiên, nhập thông tin cá nhân, gồm tên và địa chỉ email.",
          "why": "\"In the first section\" trỏ về \"sections\" vừa nhắc ở câu trước."
        },
        {
          "vi": "Ở phần tiếp theo, thêm kinh nghiệm làm việc, gồm tên các công ty bạn từng làm và vị trí bạn từng giữ.",
          "why": "\"In the next section\" nối tiếp \"the first section\" ở câu trước."
        },
        {
          "vi": "Khi đã hoàn thành cả hai phần, bấm nút Gửi ở cuối mẫu đơn.",
          "why": "\"both sections\" = phần đầu + phần tiếp theo ở hai câu trước → giờ mới gửi."
        },
        {
          "vi": "Sau khi bạn gửi đơn, bạn sẽ nhận được email xác nhận từ chúng tôi.",
          "why": "\"After you submit\" trỏ về việc bấm \"Submit\" ở câu trước → bước cuối."
        }
      ]
    },
    "p4match": {
      "intro": "Technology — Read the four opinions. For each question, choose the person who matches it. You can use each person more than once. (A = Jose · B = Marisol · C = Bao · D = Sira)",
      "people": {
        "A": "My relatives are scattered across three towns, so on Sundays we leave voice messages in a shared chat. My aunt often sends hers from the bakery, long before the rest of us are awake. It means I can keep up with ordinary things, like how my nephew got on at school. Still, I think we've got into the habit of reaching for a device even when we could manage perfectly well without one. Last week I watched two neighbours wait for a map to load instead of asking someone in the street.",
        "B": "I check payment records for a finance company. When money goes to the wrong account, I have to trace it through several systems before I can explain what happened. My phone used to come upstairs with me, but I kept checking for one last update and then lying awake. These days it stays on the kitchen shelf from nine, whether I have an early start or not. When colleagues say they struggle to settle at night, I suggest putting their devices away well before they turn in.",
        "C": "The first thing I do on a free evening is see what my friends are playing. If nobody's online, I put on a comedy or listen to a live set while I cook. My cousins mostly want a phone with a decent camera, but I pay more attention to what a device can do with games and sound. I tend to buy new gadgets as soon as they come out. I recently ordered the newest handheld console on launch day, even though the one I had was still working.",
        "D": "I keep a basic phone in my bag, mainly for emergencies. If I need to find somewhere unfamiliar, I usually write down the directions before I leave. My son sometimes asks why he can't use a tablet like his friends. One parent suggested letting him try a drawing app with me beside him, but I'd still rather wait until he's older. For now, I'd keep screens out of children's hands. There's plenty for them to figure out with paper, paint and other people, and they don't need an app for that."
      },
      "nameMap": {
        "A": "Jose",
        "B": "Marisol",
        "C": "Bao",
        "D": "Sira"
      },
      "questions": [
        {
          "q": "Who uses technology to communicate with family?",
          "ans": "A",
          "vi": "Ai dùng công nghệ để liên lạc với gia đình?",
          "why": "Jose (A): \"My relatives are scattered across three towns\", \"we leave voice messages in a shared chat\" — họ hàng ở xa, nhắn tin thoại cho nhau."
        },
        {
          "q": "Who thinks children shouldn't use technology?",
          "ans": "D",
          "vi": "Ai cho rằng trẻ em không nên dùng công nghệ?",
          "why": "Sira (D): \"I'd keep screens out of children's hands\", \"they don't need an app for that\" — không cho con dùng máy tính bảng."
        },
        {
          "q": "Who advises against using technology before going to bed?",
          "ans": "B",
          "vi": "Ai khuyên không nên dùng công nghệ trước khi đi ngủ?",
          "why": "Marisol (B): \"I suggest putting their devices away well before they turn in\" (turn in = đi ngủ). Chị từng bị \"lying awake\" vì xem điện thoại."
        },
        {
          "q": "Who uses technology for entertainment?",
          "ans": "C",
          "vi": "Ai dùng công nghệ để giải trí?",
          "why": "Bao (C): \"see what my friends are playing\", \"put on a comedy or listen to a live set\" — chơi game, xem hài, nghe nhạc."
        },
        {
          "q": "Who believes that people depend too much on technology?",
          "ans": "A",
          "vi": "Ai tin rằng mọi người phụ thuộc quá nhiều vào công nghệ?",
          "why": "Jose (A): \"reaching for a device even when we could manage perfectly well without one\", \"wait for a map to load instead of asking someone\" — quá lệ thuộc vào thiết bị. BẪY: Sira tự ghi đường đi ra giấy, nhưng đó là thói quen của chị, chị không nhận xét người khác lệ thuộc; ý chính của Sira là về trẻ em."
        },
        {
          "q": "Who uses technology for work purposes?",
          "ans": "B",
          "vi": "Ai dùng công nghệ cho công việc?",
          "why": "Marisol (B): \"I check payment records for a finance company\", \"trace it through several systems\" — dùng hệ thống máy tính khi làm việc."
        },
        {
          "q": "Who buys the latest technology products?",
          "ans": "C",
          "vi": "Ai mua các sản phẩm công nghệ mới nhất?",
          "why": "Bao (C): \"buy new gadgets as soon as they come out\", \"ordered the newest handheld console on launch day\" — mua ngay khi ra mắt."
        }
      ],
      "peopleVi": {
        "A": "Họ hàng tôi sống rải rác ở ba thị trấn, nên vào Chủ nhật chúng tôi để lại tin nhắn thoại trong một nhóm chat chung. Dì tôi hay gửi tin từ tiệm bánh, từ rất lâu trước khi cả nhà thức dậy. Nhờ vậy tôi theo kịp những chuyện thường ngày, như cháu trai tôi đi học thế nào. Dù vậy, tôi nghĩ chúng ta đã quen với việc với tay lấy thiết bị ngay cả khi hoàn toàn có thể xoay xở mà không cần nó. Tuần trước tôi thấy hai người hàng xóm đứng đợi bản đồ tải xong thay vì hỏi đường một người trên phố.",
        "B": "Tôi kiểm tra hồ sơ thanh toán cho một công ty tài chính. Khi tiền bị chuyển nhầm tài khoản, tôi phải lần theo nó qua nhiều hệ thống trước khi giải thích được chuyện gì đã xảy ra. Trước đây tôi hay mang điện thoại lên phòng ngủ, nhưng tôi cứ kiểm tra thêm một cập nhật cuối cùng rồi nằm thao thức. Bây giờ từ chín giờ tối nó nằm trên kệ bếp, dù hôm sau tôi có phải dậy sớm hay không. Khi đồng nghiệp than khó ngủ, tôi khuyên họ cất thiết bị đi từ lâu trước khi lên giường.",
        "C": "Việc đầu tiên tôi làm vào một buổi tối rảnh là xem bạn bè đang chơi gì. Nếu không ai online, tôi bật một bộ phim hài hoặc nghe nhạc biểu diễn trực tiếp trong lúc nấu ăn. Mấy anh chị em họ của tôi chủ yếu muốn điện thoại có camera tốt, còn tôi quan tâm hơn đến việc thiết bị chơi game và âm thanh ra sao. Tôi thường mua đồ công nghệ mới ngay khi chúng ra mắt. Gần đây tôi đặt mua chiếc máy chơi game cầm tay mới nhất ngay ngày phát hành, dù chiếc cũ vẫn còn dùng tốt.",
        "D": "Tôi để một chiếc điện thoại cơ bản trong túi, chủ yếu cho trường hợp khẩn cấp. Nếu cần tìm đến một nơi lạ, tôi thường ghi lại đường đi trước khi ra khỏi nhà. Con trai tôi thỉnh thoảng hỏi sao nó không được dùng máy tính bảng như bạn bè. Một phụ huynh gợi ý cho cháu thử một ứng dụng vẽ khi có tôi ngồi bên cạnh, nhưng tôi vẫn muốn đợi đến khi cháu lớn hơn. Hiện tại, tôi sẽ giữ màn hình tránh xa tay trẻ con. Có rất nhiều thứ để chúng khám phá với giấy, màu vẽ và những người xung quanh, và chúng không cần một ứng dụng cho việc đó."
      }
    },
    "p4head": {
      "title": "The Honey Bee Dances — Choose a heading for each paragraph. (Soạn lại dựa trên phần thuật lại của học viên)",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa). Ví dụ — Đoạn 0 (An unexpected message in the dark): A honey bee returning to its hive may have found flowers in a place that none of its nestmates has visited. At first sight, there seems to be little it can do to guide them there. The inside of the hive is dark, and the returning worker cannot take the others along the same path. Yet within minutes some of them may set off towards that very spot. The clue is a series of movements on the comb, small enough to miss unless you know where to look.",
      "headings": [
        "The confused information",
        "New research with modern technology",
        "Different sources of food",
        "Producing honey inside the hive",
        "The complete picture",
        "Attacking and defending",
        "Distinguish between far and near",
        "Dedication to research"
      ],
      "paras": [
        {
          "text": "Karl von Frisch spent decades watching what happened when marked bees returned from feeding stations. A glass observation hive let him see which individuals danced, while assistants outside could check where the newcomers eventually turned up. Each trial demanded patience: a change in the weather might end a session before enough bees had flown. Von Frisch returned to the problem after a long break and repeated earlier trials with feeders in new positions. Much of the discovery depended on that willingness to revisit observations he had already recorded.",
          "ans": "Dedication to research",
          "vi": "Von Frisch bỏ ra hàng chục năm quan sát ong, kiên nhẫn làm lại thí nghiệm nhiều lần.",
          "why": "Từ khóa \"spent decades\", \"demanded patience\", \"willingness to revisit observations\" → sự KIÊN TRÌ, TẬN TÂM với nghiên cứu → \"Dedication to research\".",
          "paraVi": "Karl von Frisch đã dành hàng chục năm quan sát điều gì xảy ra khi những con ong được đánh dấu quay về từ các điểm cho ăn. Một tổ quan sát bằng kính cho phép ông thấy con nào nhảy múa, trong khi các trợ lý ở bên ngoài kiểm tra xem những con ong mới đến cuối cùng xuất hiện ở đâu. Mỗi lần thử đều đòi hỏi sự kiên nhẫn: thời tiết thay đổi có thể khiến buổi quan sát kết thúc trước khi đủ số ong bay đi. Von Frisch quay lại vấn đề này sau một thời gian dài gián đoạn và lặp lại các thí nghiệm trước đó với máng ăn đặt ở vị trí mới. Phần lớn khám phá ấy có được là nhờ ông sẵn lòng xem xét lại những quan sát mình đã ghi chép."
        },
        {
          "text": "One of the earliest explanations seemed to fit what the observers saw. Bees returning from syrup often ran in circles, while those carrying pollen often waggled their bodies. It was tempting to conclude that the two movements named two kinds of food. But the syrup had generally been placed near the hive, while the pollen collectors had travelled farther. The experiments had tangled two clues together. Once researchers offered the same food at different distances, it became clear why the original interpretation had sounded convincing and why it had to change.",
          "ans": "The confused information",
          "vi": "Cách giải thích ban đầu (hai điệu nhảy = hai loại thức ăn) sai vì thí nghiệm đã trộn lẫn hai manh mối.",
          "why": "Từ khóa \"It was tempting to conclude\", \"had tangled two clues together\", \"why it had to change\" → thông tin bị NHẦM LẪN, rối → \"The confused information\". BẪY: có \"near the hive\" / \"travelled farther\" nhưng đoạn này không giải thích xa–gần, chỉ kể vì sao cách hiểu cũ bị sai (đoạn 3 mới là xa–gần).",
          "paraVi": "Một trong những cách giải thích sớm nhất có vẻ khớp với những gì người quan sát thấy. Những con ong quay về từ chỗ nước đường thường chạy vòng tròn, còn những con mang phấn hoa thường lắc lư thân mình. Người ta dễ kết luận rằng hai kiểu chuyển động này chỉ hai loại thức ăn. Nhưng nước đường thường được đặt gần tổ, còn những con lấy phấn hoa thì đã bay xa hơn. Các thí nghiệm đã trộn lẫn hai manh mối với nhau. Khi các nhà nghiên cứu đặt cùng một loại thức ăn ở những khoảng cách khác nhau, họ mới thấy rõ vì sao cách hiểu ban đầu nghe có vẻ thuyết phục và vì sao nó phải thay đổi."
        },
        {
          "text": "Imagine a feeder placed just 5 metres from the hive and then moved in stages to 150 metres. A worker returning from the first position is more likely to circle on the comb, encouraging others to search nearby. At the other end of the range, a longer straight run with a wagging movement gives nestmates a clue about how far to fly. Around 50 metres the change can be less clear. The transition varies, so a single distance should not be treated as a rule for all honey bees.",
          "ans": "Distinguish between far and near",
          "vi": "Máng ăn ở gần (5 m) thì ong nhảy vòng tròn, ở xa (150 m) thì nhảy lắc theo đường thẳng.",
          "why": "Từ khóa \"just 5 metres from the hive\", \"search nearby\", \"how far to fly\" → cách ong phân biệt GẦN và XA → \"Distinguish between far and near\". BẪY: \"the change can be less clear\" nghe giống \"confused\", nhưng chỉ nói ranh giới quanh 50 m không rõ.",
          "paraVi": "Hãy tưởng tượng một máng ăn đặt cách tổ chỉ 5 mét rồi được dời dần từng chặng ra tới 150 mét. Một con ong thợ quay về từ vị trí đầu tiên nhiều khả năng sẽ chạy vòng tròn trên tầng sáp, khuyến khích những con khác tìm kiếm gần đó. Ở đầu kia của khoảng cách, một đường chạy thẳng dài hơn kèm động tác lắc mình cho đồng loại manh mối về việc phải bay bao xa. Quanh mức 50 mét, sự thay đổi có thể kém rõ ràng hơn. Điểm chuyển đổi không cố định, nên không nên coi một khoảng cách duy nhất là quy tắc cho mọi loài ong mật."
        },
        {
          "text": "Distance, however, is only one feature of a feeding site. Suppose two groups of workers travel equally far, one to a feeder with weak sugar solution and the other to a richer supply. The second group is more likely to advertise its find energetically and for longer. Meanwhile, scents carried from flowers can help recruits recognise what to look for when they arrive. A colony can therefore give more attention to a promising source even when another source is just as easy to reach.",
          "ans": "Different sources of food",
          "vi": "Cùng khoảng cách, nguồn thức ăn giàu hơn được ong quảng bá mạnh hơn; cả đàn dồn sự chú ý vào nguồn tốt.",
          "why": "Từ khóa \"weak sugar solution\", \"a richer supply\", \"a promising source\" → so sánh các NGUỒN THỨC ĂN khác nhau → \"Different sources of food\". BẪY: \"travel equally far\" có nhắc khoảng cách, nhưng câu đầu đã nói khoảng cách \"is only one feature\" → đoạn này bàn chất lượng nguồn.",
          "paraVi": "Tuy nhiên, khoảng cách chỉ là một đặc điểm của một điểm kiếm ăn. Giả sử hai nhóm ong thợ bay xa như nhau, một nhóm đến máng có dung dịch đường loãng và nhóm kia đến một nguồn dồi dào hơn. Nhóm thứ hai nhiều khả năng sẽ quảng bá phát hiện của mình hăng hái hơn và lâu hơn. Trong khi đó, mùi hương mang về từ hoa có thể giúp những con được tuyển nhận ra cần tìm gì khi đến nơi. Vì vậy, một đàn ong có thể dành nhiều sự chú ý hơn cho một nguồn hứa hẹn, ngay cả khi một nguồn khác cũng dễ đến không kém."
        },
        {
          "text": "A worker also needs a way to alert the colony when trouble arrives at the hive. Guards inspect visitors, and a bee that stings an intruder can leave a chemical alarm at the site. Other workers respond to the smell and may join in. This signal serves a different purpose from a dance on the comb: it draws workers towards an immediate threat. The colony can thus coordinate a response even when there is no time for individuals to find the danger for themselves.",
          "ans": "Attacking and defending",
          "vi": "Ong canh gác đốt kẻ xâm nhập và để lại tín hiệu hóa học báo động, cả đàn cùng lao vào chống trả.",
          "why": "Từ khóa \"Guards inspect visitors\", \"stings an intruder\", \"an immediate threat\" → TẤN CÔNG và PHÒNG THỦ → \"Attacking and defending\".",
          "paraVi": "Một con ong thợ cũng cần cách báo động cho cả đàn khi có nguy hiểm đến tổ. Những con canh gác kiểm tra kẻ đến, và một con ong đốt kẻ xâm nhập có thể để lại tín hiệu báo động hóa học tại chỗ. Những con thợ khác phản ứng với mùi đó và có thể cùng tham gia. Tín hiệu này có mục đích khác với điệu nhảy trên tầng sáp: nó kéo các con thợ về phía một mối đe dọa trước mắt. Nhờ vậy, đàn ong có thể phối hợp phản ứng ngay cả khi không có thời gian để từng cá thể tự tìm ra mối nguy."
        },
        {
          "text": "For years, a gap remained between what researchers could watch inside the hive and what they could observe at a distant feeder. In a study published in 2005, a team fitted recruits with tiny tags and used radar to record their flight paths. Many bees initially headed in the direction indicated by the dance, then searched near the expected destination. The recordings let scientists examine the journey itself, including places where a bee changed course, instead of relying on whether it eventually appeared at the food.",
          "ans": "New research with modern technology",
          "vi": "Nghiên cứu năm 2005 gắn thẻ nhỏ lên ong và dùng radar để ghi lại đường bay.",
          "why": "Từ khóa \"a study published in 2005\", \"tiny tags\", \"used radar to record their flight paths\" → NGHIÊN CỨU MỚI dùng CÔNG NGHỆ HIỆN ĐẠI → \"New research with modern technology\". BẪY: \"inside the hive\" không liên quan đến làm mật.",
          "paraVi": "Trong nhiều năm, vẫn còn một khoảng trống giữa những gì các nhà nghiên cứu quan sát được bên trong tổ và những gì họ thấy được ở một máng ăn xa. Trong một nghiên cứu công bố năm 2005, một nhóm đã gắn những thẻ nhỏ lên các con ong được tuyển và dùng radar để ghi lại đường bay của chúng. Nhiều con ban đầu bay theo hướng mà điệu nhảy chỉ ra, rồi tìm kiếm quanh điểm đến dự kiến. Các bản ghi cho phép các nhà khoa học xem xét chính hành trình bay, kể cả những chỗ con ong đổi hướng, thay vì chỉ dựa vào việc cuối cùng nó có xuất hiện ở chỗ thức ăn hay không."
        },
        {
          "text": "Think of the worker's dance as one part of a longer exchange. The movements guide recruits towards an area, while the smell of a flower can help them find the exact plant once they get there. The amount of effort a scout puts into its performance can also influence how many workers leave the hive. Taken together, these clues help explain how a colony shifts its attention from one patch to another as conditions change, even though each individual has only a small part of the information.",
          "ans": "The complete picture",
          "vi": "Gộp các manh mối (điệu nhảy, mùi hoa, độ hăng hái) lại mới hiểu được toàn bộ cách đàn ong hoạt động.",
          "why": "Từ khóa \"one part of a longer exchange\", \"Taken together\", \"only a small part of the information\" → ghép các mảnh lại thành BỨC TRANH TOÀN CẢNH → \"The complete picture\".",
          "paraVi": "Hãy coi điệu nhảy của con ong thợ là một phần của một cuộc trao đổi dài hơn. Các chuyển động dẫn những con được tuyển đến một khu vực, còn mùi của bông hoa giúp chúng tìm đúng cây khi đến nơi. Mức độ hăng hái mà con ong trinh sát dồn vào màn trình diễn cũng có thể ảnh hưởng đến số con thợ rời tổ. Gộp lại, những manh mối này giúp giải thích cách một đàn ong chuyển sự chú ý từ khu này sang khu khác khi điều kiện thay đổi, dù mỗi cá thể chỉ nắm một phần nhỏ thông tin."
        }
      ]
    }
  },
  {
    "id": "Đề 8",
    "p1": {
      "title": "A Busy Office — Choose one word (A, B or C) to complete each gap. The first one is done for you.",
      "sample": "I usually arrive (example) at the office at eight.",
      "gaps": [
        {
          "pre": "My colleague is",
          "ans": "sick",
          "opts": ["sickness", "doctor", "sick"],
          "post": ".",
          "vi": "Đồng nghiệp của tôi bị ốm.",
          "why": "Sau \"is\" cần tính từ chỉ trạng thái. \"sick\" = ốm, nên văn phòng càng bận."
        },
        {
          "pre": "I need to",
          "ans": "read",
          "opts": ["read", "reading", "sleep"],
          "post": "some reports.",
          "vi": "Tôi cần đọc vài bản báo cáo.",
          "why": "\"need to + động từ nguyên thể\". Với \"reports\" thì hợp nhất là \"read\" (đọc)."
        },
        {
          "pre": "I have an important",
          "ans": "meeting",
          "opts": ["meetings", "meeting", "phone"],
          "post": "with a client.",
          "vi": "Tôi có một cuộc họp quan trọng với khách hàng.",
          "why": "\"an important + danh từ\". \"a meeting with a client\" = cuộc họp với khách hàng."
        },
        {
          "pre": "The phone in my office is",
          "ans": "ringing",
          "opts": ["ring", "rang", "ringing"],
          "post": "all the time.",
          "vi": "Điện thoại trong văn phòng tôi reo suốt.",
          "why": "\"is + V-ing\" (hiện tại tiếp diễn). Điện thoại thì \"ring\" (reo) → \"is ringing all the time\"."
        },
        {
          "pre": "I need to take a break and",
          "ans": "drink",
          "opts": ["drink", "eat", "drinking"],
          "post": "coffee.",
          "vi": "Tôi cần nghỉ một lát và uống cà phê.",
          "why": "\"and\" nối hai động từ sau \"need to\": \"take a break and drink\". Cà phê thì \"drink\" (uống)."
        }
      ]
    },
    "p2": {
      "title": "Rescheduling a Meeting with Your Teacher — Put the sentences in the right order.",
      "sample": "0. Your teacher is busy at the time you originally agreed on, so you need to arrange another meeting.",
      "correct": [
        "Open the link you received and select your teacher's name on the appointments page.",
        "This will bring up a timetable showing the times when your teacher is available.",
        "Choose one of those time slots that suits you and send your teacher an email to confirm it.",
        "In that message, explain why you need the meeting and include any questions you want to ask.",
        "These details will help your teacher understand your situation and prepare for the discussion."
      ],
      "ex": [
        {
          "vi": "Mở đường link bạn đã nhận và chọn tên giáo viên trên trang đặt lịch hẹn.",
          "why": "Bước đầu tiên của việc \"arrange another meeting\" ở câu 0: mở link đặt lịch."
        },
        {
          "vi": "Việc này sẽ hiện ra một thời gian biểu cho thấy các khung giờ giáo viên rảnh.",
          "why": "\"This\" trỏ về hành động chọn tên giáo viên ở câu trước."
        },
        {
          "vi": "Chọn một khung giờ phù hợp với bạn và gửi email cho giáo viên để xác nhận.",
          "why": "\"those time slots\" trỏ về \"the times when your teacher is available\" ở câu trước."
        },
        {
          "vi": "Trong email đó, giải thích vì sao bạn cần gặp và đưa vào các câu hỏi bạn muốn hỏi.",
          "why": "\"that message\" trỏ về \"an email\" ở câu trước."
        },
        {
          "vi": "Những thông tin này sẽ giúp giáo viên hiểu tình hình của bạn và chuẩn bị cho buổi trao đổi.",
          "why": "\"These details\" = lý do và câu hỏi vừa nêu ở câu trước → phải đứng SAU câu \"In that message...\"."
        }
      ]
    },
    "p3": {
      "title": "Visiting the Brontë Sisters' House — Put the sentences in the right order.",
      "sample": "0. Haworth is a small town in the north of England, and many tourists visit it every year.",
      "correct": [
        "They come because of three famous sisters, Charlotte, Emily and Anne Brontë.",
        "The sisters were writers, and they lived in a house with a small garden.",
        "Today you can visit the house for free and see photographs of the village taken in 1980s.",
        "It is open from Wednesday to Sunday.",
        "You can also go to the souvenir shop, where you can buy local things."
      ],
      "ex": [
        {
          "vi": "Họ đến vì ba chị em nổi tiếng Charlotte, Emily và Anne Brontë.",
          "why": "\"They\" trỏ về \"many tourists\" ở câu 0; \"come because of\" giải thích lý do đến."
        },
        {
          "vi": "Ba chị em là nhà văn, và họ sống trong một ngôi nhà có khu vườn nhỏ.",
          "why": "\"The sisters\" trỏ về \"three famous sisters\" ở câu trước. Câu này nhắc \"a house\" lần đầu."
        },
        {
          "vi": "Ngày nay bạn có thể tham quan ngôi nhà miễn phí và xem ảnh ngôi làng chụp từ thập niên 1980.",
          "why": "\"the house\" trỏ về \"a house\" ở câu trước; \"Today\" chuyển từ quá khứ sang hiện tại."
        },
        {
          "vi": "Ngôi nhà mở cửa từ thứ Tư đến Chủ nhật.",
          "why": "\"It\" trỏ về \"the house\" ở câu trước → nói tiếp giờ mở cửa của ngôi nhà."
        },
        {
          "vi": "Bạn cũng có thể ghé cửa hàng lưu niệm, nơi bán đồ địa phương.",
          "why": "\"also\" = thêm một hoạt động ngoài việc tham quan nhà và xem ảnh → câu cuối. BẪY: nếu đặt câu này trước thì \"It is open\" sẽ thành nói về cửa hàng, sai ý."
        }
      ]
    },
    "p4match": {
      "intro": "Four people give their opinions about a plan to build a new station. Read the texts and then answer the questions below.",
      "people": {
        "A": "There are mornings when the bus is packed, and I can see why a direct rail link appeals to people who work out of town. A cheaper station would make the council's decision easier, though the hospital has a claim on the money too. What I notice at work is that the same people clock in late even on quiet days. Several set off at their usual time without checking for diversions. Allowing for disruption before leaving, as I do, would spare them a good many of those late arrivals.",
        "B": "The hospital could certainly use more space, and on my way home the buses are usually clean, with seats to spare. I leave early and check for roadworks, but that makes little difference when two full buses go past without taking anyone on during the morning rush. The station is worth considering for a different reason. I only take the regional train when I have no alternative, because getting to it means crossing town first. If the proposed link went ahead, getting to the regional railway would be much easier.",
        "C": "The regional railway looks promising, and the council should explain the extra cost to residents. I once watched a bus pass a queue without stopping during a diversion. Mine generally turns up when it is due, and even with my shopping I can settle into a seat. A delay at one stop tends to get people talking as though the whole network were failing. From what I see on my own route, the system works well enough as it stands.",
        "D": "I have had to wait for a second bus at eight, and some friends would switch to rail if they could reach it without changing buses. I would welcome that connection too. Still, the revised estimate is more than the project is worth, and our council bills would absorb much of the increase. My sister travels elsewhere for treatment because the local hospital lacks space. If the council can afford only one of the two projects, I would fund the extra treatment space first."
      },
      "questions": [
        {
          "q": "Who thinks people should plan their journeys better?",
          "ans": "A",
          "vi": "Ai cho rằng mọi người nên lên kế hoạch đi lại tốt hơn?",
          "why": "A: \"set off at their usual time without checking for diversions\", \"Allowing for disruption before leaving, as I do\" — người hay trễ vì không tính trước. BẪY: B cũng ‘check for roadworks’ nhưng B nói việc đó ‘makes little difference’."
        },
        {
          "q": "Who thinks the bus is too busy?",
          "ans": "B",
          "vi": "Ai cho rằng xe buýt quá đông?",
          "why": "B: \"two full buses go past without taking anyone on during the morning rush\" — dù đi sớm vẫn không lên được xe. BẪY: A có nói ‘the bus is packed’ nhưng A cho rằng trễ là do người ta không tính trước (câu 1); C nói xe của mình có chỗ ngồi."
        },
        {
          "q": "Who thinks the new station will improve train travel?",
          "ans": "B",
          "vi": "Ai cho rằng nhà ga mới sẽ cải thiện việc đi tàu?",
          "why": "B: \"getting to the regional railway would be much easier\" — hiện phải băng qua thị trấn mới tới được ga."
        },
        {
          "q": "Who thinks the bus service is good?",
          "ans": "C",
          "vi": "Ai cho rằng dịch vụ xe buýt tốt?",
          "why": "C: \"Mine generally turns up when it is due\", \"I can settle into a seat\" — xe đúng giờ, có chỗ ngồi."
        },
        {
          "q": "Who thinks better medical facilities are needed?",
          "ans": "D",
          "vi": "Ai cho rằng cần cơ sở y tế tốt hơn?",
          "why": "D: \"the local hospital lacks space\", \"I would fund the extra treatment space first\". BẪY: A và B cũng nhắc bệnh viện nhưng chỉ thoáng qua."
        },
        {
          "q": "Who thinks the transport system doesn't need improving?",
          "ans": "C",
          "vi": "Ai cho rằng hệ thống giao thông không cần cải thiện?",
          "why": "C: \"the system works well enough as it stands\" — thấy hệ thống hiện tại là đủ."
        },
        {
          "q": "Who thinks the new station will cost too much to build?",
          "ans": "D",
          "vi": "Ai cho rằng nhà ga mới tốn quá nhiều tiền để xây?",
          "why": "D: \"the revised estimate is more than the project is worth\", \"our council bills would absorb much of the increase\". BẪY: C nhắc ‘the extra cost’ nhưng C vẫn thấy dự án ‘promising’."
        }
      ],
      "peopleVi": {
        "A": "Có những buổi sáng xe buýt chật cứng, và tôi hiểu vì sao một tuyến đường sắt trực tiếp hấp dẫn những người làm việc ngoài thị trấn. Một nhà ga rẻ hơn sẽ giúp hội đồng dễ quyết định hơn, dù bệnh viện cũng có lý do để được cấp tiền. Điều tôi để ý ở chỗ làm là cùng những người đó vẫn đi làm muộn ngay cả vào những ngày vắng. Nhiều người vẫn xuất phát vào giờ quen thuộc mà không kiểm tra xem có đường bị chuyển hướng không. Tính trước chuyện trục trặc trước khi đi, như tôi vẫn làm, sẽ giúp họ tránh được phần lớn những lần đến muộn đó.",
        "B": "Bệnh viện chắc chắn cần thêm chỗ, và trên đường về nhà xe buýt thường sạch sẽ, còn dư ghế. Tôi đi sớm và kiểm tra xem có sửa đường không, nhưng điều đó chẳng thay đổi gì khi hai chiếc xe buýt đầy người chạy qua mà không đón ai vào giờ cao điểm buổi sáng. Nhà ga đáng được cân nhắc vì một lý do khác. Tôi chỉ đi tàu khu vực khi không còn cách nào khác, vì muốn đến ga phải băng qua cả thị trấn. Nếu tuyến nối được xây, đến ga đường sắt khu vực sẽ dễ hơn nhiều.",
        "C": "Tuyến đường sắt khu vực trông có triển vọng, và hội đồng nên giải thích phần chi phí phát sinh cho người dân. Có lần tôi thấy một chiếc xe buýt chạy qua hàng người đang chờ mà không dừng khi đường bị chuyển hướng. Xe của tôi thì thường đến đúng giờ, và kể cả khi mang đồ đi chợ tôi vẫn ngồi được. Một chuyến trễ ở một trạm thường khiến người ta bàn tán như thể cả mạng lưới đang hỏng. Từ những gì tôi thấy trên tuyến của mình, hệ thống hiện giờ hoạt động đủ tốt.",
        "D": "Tôi từng phải chờ chiếc xe buýt thứ hai lúc tám giờ, và vài người bạn sẽ chuyển sang đi tàu nếu họ đến được ga mà không phải đổi xe buýt. Tôi cũng sẽ hoan nghênh tuyến nối đó. Tuy vậy, dự toán mới cao hơn giá trị của dự án, và hóa đơn phí địa phương của chúng tôi sẽ phải gánh phần lớn khoản tăng. Chị tôi phải đi nơi khác để chữa bệnh vì bệnh viện địa phương thiếu chỗ. Nếu hội đồng chỉ đủ tiền cho một trong hai dự án, tôi sẽ chi cho chỗ điều trị trước."
      }
    },
    "p4head": {
      "title": "Charles Dickens — Choose a heading for each paragraph.",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa).",
      "headings": [
        "The influence of media",
        "Trying to protect his property",
        "Bring the books to life",
        "Dickens for our time",
        "Keeping the readers guessing",
        "A retreat from public attention",
        "Difficulties for modern readers",
        "Dickens's early success"
      ],
      "paras": [
        {
          "text": "The institutions in Dickens's fiction can seem remote, particularly when a character's future depends on practices that have long since disappeared. Yet a tenant at risk of losing a home or a family unable to get a decision out of a public office is recognisable without a glossary. What matters in these situations is how easily a routine procedure becomes a prolonged ordeal for the person with least influence. The machinery of Victorian life has changed considerably. The distribution of power that Dickens observed within it remains familiar enough to account for much of his continuing appeal.",
          "ans": "Dickens for our time",
          "vi": "Bối cảnh thời Victoria đã khác, nhưng chuyện người yếu thế bị bộ máy làm khổ vẫn quen thuộc, nên Dickens vẫn hợp với ngày nay.",
          "why": "Từ khóa \"is recognisable without a glossary\", \"remains familiar enough\", \"his continuing appeal\" → Dickens vẫn HỢP THỜI.",
          "paraVi": "Các thiết chế trong tiểu thuyết của Dickens có thể có vẻ xa lạ, nhất là khi tương lai của một nhân vật phụ thuộc vào những tập tục đã biến mất từ lâu. Thế nhưng một người thuê nhà có nguy cơ mất chỗ ở, hay một gia đình không xin được quyết định từ một văn phòng công quyền, thì ai cũng nhận ra mà không cần bảng chú giải. Điều quan trọng trong những tình huống này là một thủ tục thông thường dễ dàng biến thành một cực hình kéo dài thế nào với người ít tiếng nói nhất. Bộ máy của đời sống thời Victoria đã thay đổi nhiều. Nhưng cách phân bổ quyền lực mà Dickens quan sát được trong đó vẫn đủ quen thuộc để giải thích phần lớn sức hút lâu bền của ông."
        },
        {
          "text": "A Victorian audience could often place a character socially from a form of address that a present-day reader might take as mere politeness. Even a familiar expression may conceal an obsolete sense, leaving the reader to make sense of a joke whose target is no longer apparent. An editor's note can recover the lost reference, but the reader must then return to a sentence whose direction may already have changed twice. The obstacle is cumulative. Each uncertainty is small, yet several can interrupt the momentum that carried the original audience through the scene.",
          "ans": "Difficulties for modern readers",
          "vi": "Người đọc ngày nay gặp nhiều cách xưng hô, nghĩa cổ và chuyện đùa khó hiểu; cộng lại làm đứt mạch đọc.",
          "why": "Từ khóa \"a present-day reader\", \"conceal an obsolete sense\", \"The obstacle is cumulative\" → KHÓ KHĂN của người đọc hiện đại.",
          "paraVi": "Khán giả thời Victoria thường đoán được địa vị xã hội của một nhân vật qua cách xưng hô mà người đọc ngày nay có thể chỉ coi là phép lịch sự. Ngay cả một cách nói quen thuộc cũng có thể ẩn một nghĩa đã lỗi thời, khiến người đọc phải tự hiểu một câu đùa mà đối tượng bị chế giễu không còn rõ nữa. Chú thích của biên tập viên có thể khôi phục lại điều được ám chỉ, nhưng sau đó người đọc phải quay lại một câu văn có thể đã đổi hướng hai lần. Trở ngại cứ cộng dồn. Mỗi điều chưa chắc chắn đều nhỏ, nhưng nhiều điều gộp lại có thể làm đứt mạch đã cuốn khán giả thời ấy đi qua cảnh truyện."
        },
        {
          "text": "The ordinary monthly number offered a few dozen pages and illustrations for one shilling. Since it could be bought separately, nobody could assume that the customer who had paid for this month's number would buy the next. Nor could the author simply postpone every incident, since a part in which nothing happened scarcely justified the expense. Dickens sometimes disposed of a lesser difficulty while letting a casual remark cast doubt on an apparently settled affair. Readers therefore spent the intervening weeks weighing incompatible explanations, each of which the story had given them some reason to believe.",
          "ans": "Keeping the readers guessing",
          "vi": "Truyện ra từng số mỗi tháng; Dickens gieo nghi ngờ để người đọc đoán suốt mấy tuần và mua số sau.",
          "why": "Từ khóa \"cast doubt on an apparently settled affair\", \"weighing incompatible explanations\" → khiến người đọc phải ĐOÁN.",
          "paraVi": "Một số báo tháng thông thường có vài chục trang cùng tranh minh họa với giá một shilling. Vì có thể mua lẻ từng số, không ai dám chắc người đã mua số tháng này sẽ mua số tiếp theo. Tác giả cũng không thể cứ trì hoãn mọi tình tiết, vì một phần truyện chẳng có gì xảy ra thì khó đáng đồng tiền bỏ ra. Đôi khi Dickens giải quyết một rắc rối nhỏ, đồng thời để một câu nói tình cờ gieo nghi ngờ lên một chuyện tưởng như đã xong. Vì vậy người đọc dành những tuần chờ đợi để cân nhắc các cách giải thích trái ngược nhau, mà cách nào câu chuyện cũng đã cho họ lý do để tin."
        },
        {
          "text": "In 1850 Dickens launched Household Words, a weekly publication sold for two pence. A reader drawn in by a piece on working conditions might find fiction a few pages further on, while someone following a story could encounter reporting on a subject outside their usual interests. Editors could arrange such encounters without expecting readers to buy a separate volume or seek out a specialist journal. The significance of the periodical lay in the habits it made possible. Price, frequency and the mixture of material helped decide which writing reached households that rarely bought books.",
          "ans": "The influence of media",
          "vi": "Tuần báo Household Words rẻ, ra đều và đủ thể loại, nên quyết định được người dân đọc gì.",
          "why": "Từ khóa \"a weekly publication\", \"The significance of the periodical\", \"helped decide which writing reached households\" → ẢNH HƯỞNG của báo chí.",
          "paraVi": "Năm 1850, Dickens ra mắt Household Words, một ấn phẩm hằng tuần bán với giá hai xu. Một người đọc bị thu hút bởi một bài về điều kiện lao động có thể bắt gặp truyện hư cấu chỉ vài trang sau, còn người đang theo dõi một câu chuyện lại có thể đọc được bài phóng sự về một chủ đề ngoài mối quan tâm thường ngày. Các biên tập viên có thể sắp xếp những cuộc gặp gỡ như vậy mà không cần người đọc mua một cuốn riêng hay tìm một tạp chí chuyên ngành. Ý nghĩa của tờ báo định kỳ nằm ở những thói quen đọc mà nó tạo ra. Giá cả, tần suất và sự pha trộn nội dung góp phần quyết định những bài viết nào đến được với những gia đình hiếm khi mua sách."
        },
        {
          "text": "Much of the groundwork was laid in rooms where Dickens was paid to record other people's words. Reporting taught him to retain a revealing turn of phrase and to distinguish a speaker's manner from what the speaker claimed. The magazine pieces he subsequently wrote put that skill to a different use. When The Pickwick Papers began appearing in 1836, it took several installments for the venture to gather momentum. The expanding audience soon knew Dickens for characters of his own invention, and his name began to carry a commercial value independent of his work for newspapers.",
          "ans": "Dickens's early success",
          "vi": "Nghề ghi chép, phóng viên làm nền; Pickwick Papers (1836) đưa tên tuổi Dickens thành thương hiệu.",
          "why": "Từ khóa \"Much of the groundwork was laid\", \"The Pickwick Papers began appearing in 1836\", \"The expanding audience\", \"a commercial value\" → THÀNH CÔNG ban đầu của Dickens.",
          "paraVi": "Phần lớn nền móng được đặt trong những căn phòng nơi Dickens được trả tiền để ghi lại lời người khác. Nghề phóng viên dạy ông giữ lại những cách nói lộ rõ tính cách và phân biệt phong thái của người nói với điều họ tuyên bố. Những bài viết cho tạp chí sau đó đã dùng kỹ năng ấy theo một cách khác. Khi The Pickwick Papers bắt đầu ra mắt năm 1836, phải mất vài kỳ thì dự án mới có đà. Lượng độc giả ngày càng tăng sớm biết đến Dickens qua những nhân vật do chính ông sáng tạo, và tên ông bắt đầu có giá trị thương mại riêng, không phụ thuộc vào công việc viết báo."
        },
        {
          "text": "Dickens's 1842 visit to the United States showed how widely his fiction had travelled, even where readers bought editions over which he had little authority. An American firm could issue a British author's work without paying him, and competing firms could release rival copies of the same title. Cheap editions increased circulation, a development that booksellers were understandably reluctant to forgo. Dickens nevertheless raised the subject of copyright during his visit. What he sought was the ability to authorise an edition and to receive part of the proceeds from the sale of his work abroad.",
          "ans": "Trying to protect his property",
          "vi": "Ở Mỹ, sách của Dickens bị in mà không trả tiền cho ông; ông lên tiếng đòi bản quyền.",
          "why": "Từ khóa \"without paying him\", \"raised the subject of copyright\", \"receive part of the proceeds\" → cố BẢO VỆ tài sản (bản quyền) của mình.",
          "paraVi": "Chuyến thăm Hoa Kỳ năm 1842 của Dickens cho thấy truyện của ông đã lan xa đến mức nào, kể cả ở những nơi người đọc mua những ấn bản mà ông gần như không có quyền gì. Một công ty Mỹ có thể in tác phẩm của một tác giả Anh mà không trả tiền cho ông, và các công ty cạnh tranh có thể tung ra những bản in đối thủ của cùng một đầu sách. Ấn bản giá rẻ làm tăng lượng phát hành, điều mà các nhà sách dĩ nhiên không muốn từ bỏ. Dù vậy, Dickens vẫn nêu vấn đề bản quyền trong chuyến thăm. Điều ông muốn là được quyền cho phép một ấn bản và nhận một phần tiền bán tác phẩm của mình ở nước ngoài."
        },
        {
          "text": "Dickens began giving paid public readings in 1858, selecting material that could be followed by listeners who had no copy in front of them. He sometimes compressed an episode, leaving a pause or a change of voice to carry a distinction that the printed version had made in several lines. A shift in posture could reveal what a character was reluctant to admit. Later stage and screen adaptations inherited this problem of translation. An exchange that depends on a narrator's observation must acquire an equivalent in a glance, a movement or the timing of a reply.",
          "ans": "Bring the books to life",
          "vi": "Dickens đọc truyện trước công chúng bằng giọng nói, cử chỉ; sau này kịch và phim cũng phải chuyển chữ thành hành động như vậy.",
          "why": "Từ khóa \"paid public readings\", \"a change of voice\", \"stage and screen adaptations\" → làm cho sách SỐNG ĐỘNG. BẪY: \"A retreat from public attention\" ngược hẳn, vì Dickens đứng đọc trước công chúng.",
          "paraVi": "Dickens bắt đầu đọc truyện trước công chúng có thu tiền từ năm 1858, chọn những đoạn mà người nghe không cầm sách vẫn theo dõi được. Đôi khi ông rút gọn một tình tiết, để một khoảng dừng hay một lần đổi giọng truyền tải sự khác biệt mà bản in phải viết mất vài dòng. Một thay đổi trong tư thế có thể cho thấy điều một nhân vật ngại thừa nhận. Các bản chuyển thể sân khấu và màn ảnh về sau cũng thừa hưởng bài toán chuyển đổi này. Một đoạn đối thoại dựa vào lời nhận xét của người kể chuyện thì phải tìm được thứ tương đương trong một ánh mắt, một cử động hay thời điểm đáp lời."
        }
      ]
    }
  },
  {
    "id": "Đề 9",
    "p1": {
      "title": "After Work — Choose one word (A, B or C) to complete gaps 1–5. (Email from Billy)",
      "sample": "I usually get to the office by bus (example) on most weekday mornings.",
      "gaps": [
        {
          "pre": "I start",
          "ans": "early",
          "opts": ["yesterday", "early", "never"],
          "post": "to prepare for meetings.",
          "vi": "Tôi bắt đầu sớm để chuẩn bị cho các cuộc họp.",
          "why": "Sau động từ \"start\" cần trạng từ chỉ thời gian. Muốn có thời gian \"to prepare for meetings\" → bắt đầu \"early\" = sớm."
        },
        {
          "pre": "I have",
          "ans": "lunch",
          "opts": ["breakfast", "lunches", "lunch"],
          "post": "with my colleagues at noon.",
          "vi": "Tôi ăn trưa với đồng nghiệp lúc giữa trưa.",
          "why": "\"have lunch\" = ăn trưa (cụm cố định). \"at noon\" = 12 giờ trưa → bữa trưa."
        },
        {
          "pre": "I",
          "ans": "leave",
          "opts": ["leave", "leaves", "go"],
          "post": "the office at five each day.",
          "vi": "Mỗi ngày tôi rời văn phòng lúc năm giờ.",
          "why": "Sau chủ ngữ \"I\" cần động từ. \"leave the office\" = rời văn phòng (không cần \"from\")."
        },
        {
          "pre": "I go home in my new",
          "ans": "car",
          "opts": ["bike", "car", "house"],
          "post": "along the coastal road.",
          "vi": "Tôi về nhà bằng chiếc ô tô mới dọc theo con đường ven biển.",
          "why": "\"in my new + phương tiện\": đi \"in\" một chiếc \"car\" (còn bus/train thường dùng \"on\")."
        },
        {
          "pre": "I go to bed when I feel",
          "ans": "sleepy",
          "opts": ["sleep", "hungry", "sleepy"],
          "post": "after a long day.",
          "vi": "Tôi đi ngủ khi thấy buồn ngủ sau một ngày dài.",
          "why": "\"feel + tính từ\". Đi ngủ khi thấy \"sleepy\" = buồn ngủ."
        }
      ]
    },
    "p2": {
      "title": "Library Card — Put the sentences in the right order. (Soạn lại dựa trên phần thuật lại của các học viên)",
      "sample": "0. A new library has opened near the college, and students can visit it to read, work or borrow books.",
      "correct": [
        "On your first visit, show your student card to a member of staff.",
        "Now, you can read books or work in the reading area, as long as you keep your voice down so others can concentrate.",
        "To take a book home instead, show it and your library card at the desk and say how long you need it.",
        "Once the staff confirm your loan period and hand you the books, pay the full borrowing fee and keep your receipt.",
        "Check that receipt for each book's due date and return any book with a red sticker within one day."
      ],
      "ex": [
        {
          "vi": "Lần đầu đến, hãy đưa thẻ sinh viên cho nhân viên thư viện.",
          "why": "\"On your first visit\" = bước đầu tiên, nối tiếp \"students can visit it\" ở câu 0."
        },
        {
          "vi": "Bây giờ bạn có thể đọc sách hoặc làm việc ở khu đọc, miễn là nói nhỏ để người khác tập trung.",
          "why": "\"Now\" = sau khi đã đăng ký ở câu trước → dùng thư viện để \"read\" hoặc \"work\" (hai việc đầu nêu ở câu 0)."
        },
        {
          "vi": "Nếu muốn mang sách về nhà, hãy đưa sách và thẻ thư viện ở quầy và nói bạn cần mượn bao lâu.",
          "why": "\"instead\" = thay vì đọc tại chỗ ở câu trước → việc thứ ba ở câu 0: \"borrow books\"."
        },
        {
          "vi": "Khi nhân viên xác nhận thời hạn mượn và đưa sách cho bạn, hãy trả đủ phí mượn và giữ biên lai.",
          "why": "\"your loan period\" trỏ về \"say how long you need it\" ở câu trước."
        },
        {
          "vi": "Xem trên biên lai đó hạn trả của từng cuốn, và trả cuốn nào có nhãn đỏ trong vòng một ngày.",
          "why": "\"that receipt\" trỏ về \"keep your receipt\" ở câu trước → bước cuối."
        }
      ]
    },
    "p3": {
      "title": "Making Tea — Put the sentences in the right order. (Soạn lại dựa trên phần thuật lại của các học viên)",
      "sample": "0. Follow these steps to make a cup of milk tea at home.",
      "correct": [
        "Begin by putting a spoonful of black tea leaves into a small teapot.",
        "Pour hot water over the leaves until they are completely covered.",
        "Once the leaves are covered, put the lid on and leave the tea to brew for about ten minutes.",
        "After those ten minutes, pour the tea through a strainer into a cup to remove the leaves.",
        "Stir a little warm milk into the strained tea, and it is ready to drink."
      ],
      "ex": [
        {
          "vi": "Bắt đầu bằng việc cho một thìa lá trà đen vào một ấm trà nhỏ.",
          "why": "\"Begin by\" = bước đầu tiên."
        },
        {
          "vi": "Rót nước nóng lên lá trà cho đến khi ngập hoàn toàn.",
          "why": "\"the leaves\" trỏ về \"black tea leaves\" ở câu trước."
        },
        {
          "vi": "Khi lá đã ngập nước, đậy nắp và để trà ngấm khoảng mười phút.",
          "why": "\"Once the leaves are covered\" nhắc lại \"completely covered\" ở câu trước."
        },
        {
          "vi": "Sau mười phút đó, rót trà qua rây lọc vào cốc để bỏ lá.",
          "why": "\"those ten minutes\" trỏ về \"about ten minutes\" ở câu trước."
        },
        {
          "vi": "Khuấy một ít sữa ấm vào trà đã lọc, vậy là có thể uống.",
          "why": "\"the strained tea\" = trà vừa lọc qua \"strainer\" ở câu trước → bước cuối, \"ready to drink\"."
        }
      ]
    },
    "p4match": {
      "intro": "Four people talk about how they spend their money. Read the texts and then answer the questions below. (A = Ayan · B = Noor · C = Yaki · D = Samia)",
      "people": {
        "A": "I like a bargain, although the jackets in my wardrobe would suggest otherwise. Several were quite expensive and still have their labels on. I look at clothes websites when I get home, but these days I usually close the page without ordering. I have started putting part of my wages aside for a second-hand car. The bus is cheaper, but it leaves me with a long walk after my late shift. I still eat out on Fridays, though I now pick somewhere I can walk to.",
        "B": "I carry my camera almost everywhere. I go to photography exhibitions to pick up ideas, but most of the ones I visit are free. I sometimes compare prices online when I need a new lens, though I rarely buy one. The expensive part of my week is meeting friends for dinner. A good meal can cost more than a train ticket and a show together, and restaurant bills take up the biggest share of the money I have left after rent. I keep enough aside to cover my bills.",
        "C": "Working as a chef means I can have dinner at the restaurant without paying. On my days off, I sometimes catch both the afternoon and evening films. Even with the cheaper afternoon ticket, cinema trips take more out of my monthly budget than anything else. I order shirts and trousers online most weeks because the prices are low. They get plenty of wear at work or on the way home. The total on my bank app can surprise me, but I have always been able to pay my bills.",
        "D": "I live well outside the centre, and train fares take up most of my spending. A colleague has offered me a lift, but I would still rather take the train. I can read on the way in and leave whenever my shift ends. I look for cheaper tickets online and usually bring food from home. That helps, but last month I still had to borrow money from my sister to pay the electricity bill. I meant to start putting money aside this year, but so far there has been nothing left."
      },
      "nameMap": {
        "A": "Ayan",
        "B": "Noor",
        "C": "Yaki",
        "D": "Samia"
      },
      "questions": [
        {
          "q": "Who spends the most money on entertainment?",
          "ans": "C",
          "vi": "Ai tiêu nhiều tiền nhất cho giải trí?",
          "why": "Yaki (C): \"cinema trips take more out of my monthly budget than anything else\" — xem phim tốn nhất. BẪY: Noor nhắc ‘a show’ nhưng chỉ để so sánh với giá bữa ăn."
        },
        {
          "q": "Who spends the most money on restaurant meals?",
          "ans": "B",
          "vi": "Ai tiêu nhiều tiền nhất cho việc ăn nhà hàng?",
          "why": "Noor (B): \"restaurant bills take up the biggest share of the money I have left\". BẪY: Yaki là đầu bếp, ăn ở nhà hàng không mất tiền; Ayan chỉ ăn ngoài tối thứ Sáu."
        },
        {
          "q": "Who prefers to use public transport?",
          "ans": "D",
          "vi": "Ai thích đi phương tiện công cộng hơn?",
          "why": "Samia (D): \"A colleague has offered me a lift, but I would still rather take the train\". BẪY: Ayan nói xe buýt rẻ hơn nhưng đang để dành mua ô tô."
        },
        {
          "q": "Who wants to save money to buy something?",
          "ans": "A",
          "vi": "Ai muốn để dành tiền để mua một thứ gì đó?",
          "why": "Ayan (A): \"putting part of my wages aside for a second-hand car\". BẪY: Samia ‘meant to start putting money aside’ nhưng chưa để dành được, cũng không nói để mua gì; Noor để dành để trả hóa đơn."
        },
        {
          "q": "Who often buys clothes online?",
          "ans": "C",
          "vi": "Ai thường mua quần áo trên mạng?",
          "why": "Yaki (C): \"I order shirts and trousers online most weeks\". BẪY: Ayan xem web quần áo nhưng ‘close the page without ordering’."
        },
        {
          "q": "Who has had trouble paying a household bill?",
          "ans": "D",
          "vi": "Ai từng gặp khó khăn khi trả hóa đơn sinh hoạt?",
          "why": "Samia (D): \"had to borrow money from my sister to pay the electricity bill\". BẪY: Yaki thì ‘have always been able to pay my bills’."
        },
        {
          "q": "Who wastes money on items that end up never being used?",
          "ans": "A",
          "vi": "Ai phí tiền vào những món đồ rốt cuộc không bao giờ dùng?",
          "why": "Ayan (A): \"Several were quite expensive and still have their labels on\" — áo khoác đắt tiền còn nguyên mác, chưa mặc."
        }
      ],
      "peopleVi": {
        "A": "Tôi thích mua đồ hời, dù mấy chiếc áo khoác trong tủ của tôi lại cho thấy điều ngược lại. Vài chiếc khá đắt mà vẫn còn nguyên mác. Về nhà tôi hay xem các trang web quần áo, nhưng dạo này tôi thường đóng trang mà không đặt mua. Tôi đã bắt đầu để dành một phần lương để mua một chiếc ô tô cũ. Xe buýt thì rẻ hơn, nhưng sau ca muộn tôi phải đi bộ một quãng dài. Tôi vẫn ăn ngoài vào thứ Sáu, nhưng giờ tôi chọn chỗ có thể đi bộ tới.",
        "B": "Tôi mang máy ảnh theo gần như khắp nơi. Tôi đi xem các triển lãm nhiếp ảnh để lấy ý tưởng, nhưng phần lớn những triển lãm tôi đến đều miễn phí. Thỉnh thoảng tôi so giá trên mạng khi cần ống kính mới, nhưng hiếm khi mua. Khoản tốn kém nhất trong tuần của tôi là đi ăn tối với bạn bè. Một bữa ngon có thể đắt hơn cả vé tàu cộng vé xem một buổi diễn, và tiền ăn nhà hàng chiếm phần lớn nhất số tiền còn lại sau khi trả tiền nhà. Tôi để dành đủ để trả các hóa đơn.",
        "C": "Làm đầu bếp nghĩa là tôi được ăn tối ở nhà hàng mà không phải trả tiền. Vào ngày nghỉ, đôi khi tôi xem cả suất chiều lẫn suất tối. Dù vé suất chiều rẻ hơn, đi xem phim vẫn ngốn ngân sách hằng tháng của tôi nhiều hơn bất cứ thứ gì khác. Gần như tuần nào tôi cũng đặt mua áo sơ mi và quần trên mạng vì giá rẻ. Tôi mặc chúng rất nhiều khi đi làm hoặc trên đường về. Con số tổng trên ứng dụng ngân hàng đôi khi làm tôi giật mình, nhưng tôi luôn trả được các hóa đơn.",
        "D": "Tôi sống khá xa trung tâm, và tiền vé tàu chiếm phần lớn chi tiêu của tôi. Một đồng nghiệp đã đề nghị cho tôi đi nhờ xe, nhưng tôi vẫn thích đi tàu hơn. Tôi có thể đọc sách trên đường đi và về bất cứ lúc nào tan ca. Tôi tìm vé rẻ trên mạng và thường mang đồ ăn từ nhà. Việc đó có giúp ích, nhưng tháng trước tôi vẫn phải vay tiền chị gái để trả hóa đơn tiền điện. Tôi định bắt đầu để dành tiền trong năm nay, nhưng đến giờ vẫn chẳng còn dư đồng nào."
      }
    },
    "p4head": {
      "title": "Renting a Hotel as a Home — Choose a heading for each paragraph.",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa).",
      "headings": [
        "The importance of planning in advance",
        "Reducing the environmental impact of hotel stays",
        "The impact of losing freedom",
        "A financially viable solution",
        "The challenges that come with a new perspective",
        "The price of convenience is high",
        "Competitive business",
        "The benefits of living with less"
      ],
      "paras": [
        {
          "text": "In today's world, many individuals are opting to live in hotels because it is more affordable than renting a house. The cost of renting a hotel covers all expenses, including water, electricity and even meals, often surpassing what traditional homes offer. Moreover, residents have the opportunity to negotiate long-term stays with hotel managers, making hotel living more cost-effective compared to renting a house.",
          "ans": "A financially viable solution",
          "vi": "Nhiều người chọn ở khách sạn vì rẻ hơn thuê nhà; chi phí bao gồm cả điện nước, ăn uống.",
          "why": "Từ khóa \"more affordable\", \"cost-effective\" → giải pháp KHẢ THI VỀ TÀI CHÍNH → \"A financially viable solution\".",
          "paraVi": "Ngày nay, nhiều người chọn sống trong khách sạn vì nó phải chăng hơn thuê nhà. Chi phí thuê khách sạn bao gồm mọi khoản, kể cả nước, điện và cả bữa ăn, thường vượt trội hơn những gì nhà ở truyền thống mang lại. Hơn nữa, cư dân có cơ hội thương lượng lưu trú dài hạn với quản lý khách sạn, khiến việc sống trong khách sạn tiết kiệm hơn so với thuê nhà."
        },
        {
          "text": "While it may seem convenient to have meals readily available with private chefs in hotel restaurants, there are potential downsides to consider. Reliance on outside food options can impact health. Hotel meals often prioritize convenience over nutrition, which can lead to an unhealthy diet. This, in turn, may result in weight gain and nutrient deficiencies, leading to various health issues. Over time, relying on meals prepared by hotel chefs could also lead to higher medical bills.",
          "ans": "The price of convenience is high",
          "vi": "Ăn ở khách sạn tiện nhưng dễ thiếu dinh dưỡng, hại sức khỏe, về lâu dài tốn thêm tiền viện phí.",
          "why": "Từ khóa \"convenient... downsides\", \"higher medical bills\" → CÁI GIÁ của sự tiện lợi cao → \"The price of convenience is high\".",
          "paraVi": "Dù có vẻ tiện lợi khi có sẵn bữa ăn với đầu bếp riêng tại nhà hàng khách sạn, vẫn có những mặt trái tiềm ẩn cần cân nhắc. Phụ thuộc vào nguồn thức ăn bên ngoài có thể ảnh hưởng đến sức khỏe. Bữa ăn khách sạn thường ưu tiên sự tiện lợi hơn dinh dưỡng, điều này có thể dẫn tới chế độ ăn không lành mạnh. Đến lượt nó, điều này có thể gây tăng cân và thiếu hụt dưỡng chất, dẫn tới nhiều vấn đề sức khỏe. Về lâu dài, việc phụ thuộc vào các bữa ăn do đầu bếp khách sạn nấu cũng có thể dẫn đến hóa đơn y tế cao hơn."
        },
        {
          "text": "Moving to a hotel for an extended period requires careful planning and preparation. It's not a decision that can be made overnight. Individuals need to consider what belongings to bring, how to transport them, and how to organize their new living space. It's important to prioritize essential items and leave behind what is not necessary. By planning ahead, individuals can ensure a smooth transition to hotel living, avoiding unnecessary stress and disruptions.",
          "ans": "The importance of planning in advance",
          "vi": "Chuyển vào khách sạn ở lâu cần lên kế hoạch kỹ: mang gì, vận chuyển ra sao, sắp xếp thế nào.",
          "why": "Từ khóa \"careful planning\", \"By planning ahead\" → tầm quan trọng của việc LÊN KẾ HOẠCH TRƯỚC → \"The importance of planning in advance\".",
          "paraVi": "Chuyển đến khách sạn để ở trong thời gian dài đòi hỏi lên kế hoạch và chuẩn bị cẩn thận. Đó không phải quyết định có thể đưa ra trong một sớm một chiều. Mỗi người cần cân nhắc nên mang theo đồ đạc gì, vận chuyển ra sao, và sắp xếp không gian sống mới thế nào. Điều quan trọng là ưu tiên những vật dụng thiết yếu và bỏ lại những gì không cần thiết. Bằng cách lên kế hoạch trước, mỗi người có thể đảm bảo một quá trình chuyển đổi suôn sẻ sang cuộc sống khách sạn, tránh căng thẳng và xáo trộn không cần thiết."
        },
        {
          "text": "Living in a hotel comes with certain rules and regulations that residents must follow. They have to adapt to the hotel's policies and accommodate different lifestyles of fellow residents. This can sometimes mean compromising personal preferences to maintain harmony within the hotel environment. While there may be a loss of certain freedoms compared to living in a house, the trade-off is the convenience and services provided by the hotel.",
          "ans": "The impact of losing freedom",
          "vi": "Ở khách sạn phải tuân theo nội quy, đôi khi hy sinh sở thích cá nhân, mất một số tự do.",
          "why": "Từ khóa \"rules and regulations\", \"loss of certain freedoms\" → tác động của việc MẤT TỰ DO → \"The impact of losing freedom\".",
          "paraVi": "Sống trong khách sạn đi kèm những quy tắc và quy định mà cư dân phải tuân theo. Họ phải thích nghi với chính sách của khách sạn và dung hòa với lối sống khác nhau của các cư dân khác. Điều này đôi khi đồng nghĩa với việc phải hy sinh sở thích cá nhân để giữ hòa khí trong môi trường khách sạn. Dù có thể mất đi một số tự do so với sống trong nhà riêng, sự đánh đổi là sự tiện lợi và các dịch vụ mà khách sạn cung cấp."
        },
        {
          "text": "Choosing to live in a hotel instead of renting a house often means downsizing and living with fewer possessions. This can bring various benefits, such as reduced clutter, easier maintenance, and a simplified lifestyle. Living with less can also lead to greater flexibility and mobility, as individuals are not tied down to a specific location or burdened with extensive belongings. Embracing a minimalist approach can enhance a sense of freedom and offer a more streamlined living experience.",
          "ans": "The benefits of living with less",
          "vi": "Ở khách sạn nghĩa là sống tối giản với ít đồ đạc, mang lại sự gọn gàng, linh hoạt.",
          "why": "Từ khóa \"fewer possessions\", \"Living with less\", \"minimalist\" → LỢI ÍCH của việc sống tối giản → \"The benefits of living with less\".",
          "paraVi": "Chọn sống trong khách sạn thay vì thuê nhà thường đồng nghĩa với việc thu gọn và sống với ít của cải hơn. Điều này có thể mang lại nhiều lợi ích, như giảm bừa bộn, dễ bảo trì hơn và lối sống đơn giản hơn. Sống với ít đồ hơn cũng có thể mang lại sự linh hoạt và cơ động lớn hơn, vì mỗi người không bị ràng buộc vào một địa điểm cụ thể hay gánh nặng đồ đạc cồng kềnh. Đón nhận lối sống tối giản có thể nâng cao cảm giác tự do và mang lại trải nghiệm sống gọn gàng hơn."
        },
        {
          "text": "Adjusting to hotel living can be tough, but it brings fresh outlooks. Living with less in a smaller space allows residents to focus on experiences instead of stuff, leading to a simpler and more flexible lifestyle. Plus, being in a hotel exposes people to different cultures and diverse individuals, broadening their minds and promoting openness. This change in perspective encourages personal growth, adaptability, and a deeper appreciation for the transient nature of life.",
          "ans": "The challenges that come with a new perspective",
          "vi": "Thích nghi với cuộc sống khách sạn tuy khó nhưng mang lại góc nhìn mới, sự cởi mở và trưởng thành.",
          "why": "Từ khóa \"can be tough, but... fresh outlooks\", \"change in perspective\" → THÁCH THỨC đi kèm GÓC NHÌN MỚI → \"The challenges that come with a new perspective\".",
          "paraVi": "Thích nghi với cuộc sống khách sạn có thể khó, nhưng nó mang lại những góc nhìn mới mẻ. Sống với ít đồ trong không gian nhỏ hơn cho phép cư dân tập trung vào trải nghiệm thay vì đồ đạc, dẫn tới lối sống đơn giản và linh hoạt hơn. Thêm vào đó, ở trong khách sạn giúp người ta tiếp xúc với nhiều nền văn hóa và những con người đa dạng, mở mang tâm trí và thúc đẩy sự cởi mở. Sự thay đổi góc nhìn này khuyến khích sự trưởng thành cá nhân, khả năng thích ứng và sự trân trọng sâu sắc hơn với bản chất vô thường của cuộc sống."
        },
        {
          "text": "As the trend of living in hotels becomes more popular, the hotel industry faces growing competition. Hotels must continually enhance their offerings and services to attract guests and secure their position in the market. The future of hotel living is predicted to be a competitive arena, as establishments strive to captivate customers and meet their evolving needs and preferences. This competition benefits consumers, as it fosters innovation and ensures a diverse range of hotel options to choose from.",
          "ans": "Competitive business",
          "vi": "Khi xu hướng ở khách sạn phổ biến, ngành khách sạn cạnh tranh gay gắt, có lợi cho người tiêu dùng.",
          "why": "Từ khóa \"growing competition\", \"competitive arena\" → ngành KINH DOANH CẠNH TRANH → \"Competitive business\".",
          "paraVi": "Khi xu hướng sống trong khách sạn phổ biến hơn, ngành khách sạn phải đối mặt với cạnh tranh gia tăng. Các khách sạn phải liên tục nâng cao dịch vụ và tiện ích để thu hút khách và giữ vị thế trên thị trường. Tương lai của việc sống trong khách sạn được dự báo sẽ là một đấu trường cạnh tranh, khi các cơ sở nỗ lực chinh phục khách hàng và đáp ứng những nhu cầu, sở thích luôn thay đổi của họ. Sự cạnh tranh này có lợi cho người tiêu dùng, vì nó thúc đẩy đổi mới và đảm bảo có nhiều lựa chọn khách sạn đa dạng."
        }
      ]
    }
  },
  {
    "id": "Đề 10",
    "p1": {
      "title": "A Birthday Gift — Choose one word (A, B or C) to complete gaps 1–5. (Email from Billy)",
      "sample": "Thank you for the gift (example).",
      "gaps": [
        {
          "pre": "It is",
          "ans": "just",
          "opts": ["just", "very", "much"],
          "post": "what I like.",
          "vi": "Nó đúng là thứ tôi thích.",
          "why": "\"just what I like\" = đúng là thứ tôi thích (\"just\" ở đây = exactly). \"never\" làm câu thành phủ định, trái với lời cảm ơn; \"away\" không đi với \"what I like\"."
        },
        {
          "pre": "And it is the perfect color,",
          "ans": "too",
          "opts": ["either", "too", "so"],
          "post": ".",
          "vi": "Và màu sắc cũng thật hoàn hảo.",
          "why": "\"too\" cuối câu khẳng định = cũng. Câu trước khen món quà, câu này khen thêm màu sắc (\"And\")."
        },
        {
          "pre": "I am going",
          "ans": "to",
          "opts": ["for", "at", "to"],
          "post": "wear it to my birthday party.",
          "vi": "Tôi sẽ mặc nó đến bữa tiệc sinh nhật của tôi.",
          "why": "\"be going to + V\" = sẽ (dự định). Sau \"going\" cần \"to\" trước động từ \"wear\"."
        },
        {
          "pre": "I will save you",
          "ans": "some",
          "opts": ["some", "any", "many"],
          "post": "cake.",
          "vi": "Tôi sẽ để dành cho bạn một ít bánh.",
          "why": "\"cake\" (bánh nói chung) không đếm được → dùng \"some\" = một ít. Không dùng \"a\"/\"many\"."
        },
        {
          "pre": "Please",
          "ans": "give",
          "opts": ["gives", "give", "say"],
          "post": "my love to everyone.",
          "vi": "Cho tôi gửi lời thương đến mọi người nhé.",
          "why": "\"give my love to + người\" = gửi lời hỏi thăm/yêu thương đến ai (cụm cố định cuối thư). Sau \"Please\" dùng động từ nguyên mẫu."
        }
      ]
    },
    "p2": {
      "title": "Applying for a Visa — Put the sentences in the right order.",
      "sample": "0. Maya needed a visa before she could visit her sister abroad.",
      "correct": [
        "She checked which office handled applications for her destination.",
        "After finding its address, she went there to collect the application form.",
        "At the office, she filled in the form and handed it over with her passport.",
        "A member of staff checked the documents and gave her an interview date.",
        "She returned on that date and answered questions about the purpose of her trip."
      ],
      "ex": [
        {
          "vi": "Cô ấy tìm xem văn phòng nào nhận hồ sơ cho nước mình định đến.",
          "why": "Bước đầu tiên: cần visa (câu 0) → tìm xem văn phòng nào xử lý hồ sơ. \"her destination\" = nơi chị gái ở (\"abroad\")."
        },
        {
          "vi": "Sau khi tìm được địa chỉ, cô ấy đến đó lấy mẫu đơn.",
          "why": "\"its address\" trỏ về \"which office\" ở câu trước → đã biết văn phòng nào thì mới tìm địa chỉ."
        },
        {
          "vi": "Tại văn phòng, cô ấy điền đơn và nộp cùng hộ chiếu.",
          "why": "\"At the office\" nối với \"went there\"; \"the form\" trỏ về \"the application form\" ở câu trước."
        },
        {
          "vi": "Một nhân viên kiểm tra giấy tờ và hẹn cho cô ấy một ngày phỏng vấn.",
          "why": "\"the documents\" = mẫu đơn và hộ chiếu vừa nộp ở câu trước → nhân viên kiểm tra."
        },
        {
          "vi": "Cô ấy quay lại vào ngày đó và trả lời các câu hỏi về mục đích chuyến đi.",
          "why": "\"that date\" trỏ về \"an interview date\" ở câu trước → bước cuối: đi phỏng vấn."
        }
      ]
    },
    "p3": {
      "title": "A School Cycle Ride into the Hills — Put the sentences in the right order.",
      "sample": "0. Lena and her classmates met in the school playground before a cycling trip.",
      "correct": [
        "At around nine, they checked their bikes and followed their teacher out of the school gates.",
        "In the hills, they stopped at a bend in the road to admire the view of the valley below.",
        "After admiring the view, they rode a little farther until they reached a picnic area with wooden tables.",
        "At one of those tables, Lena ate the cheese sandwich she had packed that morning.",
        "That sandwich gave Lena enough energy to cycle all the way back to school."
      ],
      "ex": [
        {
          "vi": "Khoảng chín giờ, cả nhóm kiểm tra xe đạp rồi theo cô giáo ra khỏi cổng trường.",
          "why": "Bước đầu tiên: đang tập trung ở sân trường (câu 0) → kiểm tra xe và ra khỏi \"the school gates\"."
        },
        {
          "vi": "Lên đến vùng đồi, họ dừng ở một khúc cua để ngắm cảnh thung lũng bên dưới.",
          "why": "\"In the hills\" = đã đạp đến đồi (đúng tên bài \"into the Hills\") → phải sau khi rời trường."
        },
        {
          "vi": "Ngắm cảnh xong, họ đạp thêm một đoạn cho đến khi tới một khu dã ngoại có bàn gỗ.",
          "why": "\"After admiring the view\" nhắc lại \"admire the view\" ở câu trước."
        },
        {
          "vi": "Tại một trong những chiếc bàn đó, Lena ăn chiếc bánh mì kẹp phô mai cô đã chuẩn bị từ sáng.",
          "why": "\"those tables\" trỏ về \"wooden tables\" ở câu trước."
        },
        {
          "vi": "Chiếc bánh mì đó cho Lena đủ sức đạp xe suốt quãng đường về trường.",
          "why": "\"That sandwich\" trỏ về \"the cheese sandwich\" ở câu trước → bước cuối: đạp xe về trường."
        }
      ]
    },
    "p4match": {
      "intro": "Visit an Island — Read the four accounts. Match each question with A, B, C or D. (A = Ali · B = Bruno · C = Carla · D = Deniz)",
      "people": {
        "A": "I like traveling to the beach. I think I have to walk quite a distance from the hotel to the beach so I think I have to bring boots. However, when I opened the suitcase I didn't see any boots. But I still completed the trip and visited many beautiful beaches. One great thing is that the beaches are in remote areas so there are very few tourists. However, it also makes finding food and drinks more difficult.",
        "B": "As an architect, I have always been interested in how buildings are constructed. So when I travel, I never spend time lying on the beach or buying souvenirs. I will go around the area to see the architecture of the houses. I chose to go around by taxi, it was great. However, it cost me a lot because I traveled alone and had no one to share the costs with. But for me this was still a great experience because I got to see many old houses.",
        "C": "The sharp bends of the island made me abandon the idea of renting a car, because it was very dangerous. I decided to take the bus, it was also much cheaper. However, the bus routes are quite few and there are many time constraints. We toured the neighborhoods on foot. I loved this experience because I could see many beautiful sights.",
        "D": "There's a lot of food here and I spend most of my time eating. I can't recommend any of the dishes because they are all very impressive. If you want to cook for yourself, you will have to take the bus to the market. Don't forget to visit the street market because they sell a lot of cool local products. I have a lot of good bargains there."
      },
      "nameMap": {
        "A": "Ali",
        "B": "Bruno",
        "C": "Carla",
        "D": "Deniz"
      },
      "questions": [
        {
          "q": "Who spent a lot of money on transport?",
          "ans": "B",
          "vi": "Ai tốn nhiều tiền cho việc đi lại?",
          "why": "Bruno (B): \"I chose to go around by taxi… it cost me a lot because I traveled alone\". BẪY: Carla đi xe buýt vì \"much cheaper\"."
        },
        {
          "q": "Who liked buying things on the island?",
          "ans": "D",
          "vi": "Ai thích mua sắm trên đảo?",
          "why": "Deniz (D): \"visit the street market… they sell a lot of cool local products. I have a lot of good bargains there\". BẪY: Bruno \"never spend time… buying souvenirs\"."
        },
        {
          "q": "Who liked to walk?",
          "ans": "C",
          "vi": "Ai thích đi bộ?",
          "why": "Carla (C): \"We toured the neighborhoods on foot. I loved this experience\". BẪY: Ali chỉ nói \"have to walk quite a distance\" (phải đi bộ), không nói là thích."
        },
        {
          "q": "Who forgot to bring something?",
          "ans": "A",
          "vi": "Ai quên mang theo thứ gì đó?",
          "why": "Ali (A): định mang ủng, nhưng \"when I opened the suitcase I didn't see any boots\" → quên mang ủng."
        },
        {
          "q": "Who loved eating food here?",
          "ans": "D",
          "vi": "Ai mê ăn uống ở đây?",
          "why": "Deniz (D): \"I spend most of my time eating… they are all very impressive\". BẪY: Ali nói \"finding food and drinks more difficult\"."
        },
        {
          "q": "Who enjoyed visiting beaches with very few tourists?",
          "ans": "A",
          "vi": "Ai thích đi những bãi biển rất ít khách du lịch?",
          "why": "Ali (A): \"One great thing is that the beaches are in remote areas so there are very few tourists\". BẪY: Bruno \"never spend time lying on the beach\"."
        },
        {
          "q": "Who thought public transport could be improved?",
          "ans": "C",
          "vi": "Ai cho rằng giao thông công cộng có thể cải thiện thêm?",
          "why": "Carla (C): \"the bus routes are quite few and there are many time constraints\" → chê xe buýt ít tuyến, giờ giấc bất tiện. BẪY: Deniz nhắc đi xe buýt ra chợ nhưng không chê."
        }
      ],
      "peopleVi": {
        "A": "Tôi thích đi biển. Tôi nghĩ mình sẽ phải đi bộ khá xa từ khách sạn ra bãi biển nên tôi định mang theo ủng. Nhưng khi mở vali, tôi chẳng thấy đôi ủng nào. Dù vậy tôi vẫn đi hết chuyến và thăm nhiều bãi biển đẹp. Một điều tuyệt là các bãi biển ở nơi hẻo lánh nên có rất ít khách du lịch. Tuy nhiên, điều đó cũng khiến việc tìm đồ ăn thức uống khó hơn.",
        "B": "Là một kiến trúc sư, tôi luôn quan tâm đến cách các tòa nhà được xây dựng. Vì vậy khi đi du lịch, tôi không bao giờ dành thời gian nằm trên bãi biển hay mua quà lưu niệm. Tôi sẽ đi quanh khu vực để xem kiến trúc của những ngôi nhà. Tôi chọn đi taxi, rất tuyệt. Nhưng nó tốn của tôi nhiều tiền vì tôi đi một mình và không có ai chia chi phí. Dù vậy với tôi đây vẫn là trải nghiệm tuyệt vời vì tôi được xem nhiều ngôi nhà cổ.",
        "C": "Những khúc cua gắt trên đảo khiến tôi bỏ ý định thuê ô tô vì rất nguy hiểm. Tôi quyết định đi xe buýt, cũng rẻ hơn nhiều. Tuy nhiên, xe buýt khá ít tuyến và giờ giấc rất gò bó. Chúng tôi đi bộ tham quan các khu phố. Tôi rất thích trải nghiệm này vì được ngắm nhiều cảnh đẹp.",
        "D": "Ở đây có rất nhiều đồ ăn và tôi dành phần lớn thời gian để ăn. Tôi không thể gợi ý món nào vì món nào cũng rất ấn tượng. Nếu muốn tự nấu, bạn sẽ phải đi xe buýt ra chợ. Đừng quên ghé chợ đường phố vì ở đó bán nhiều sản phẩm địa phương rất hay. Tôi mua được nhiều món hời ở đó."
      }
    },
    "p4head": {
      "title": "Working Across Departments — Choose a heading for each paragraph.",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa).",
      "headings": [
        "Choosing someone who can bring people together",
        "A better way to judge a team’s success",
        "Preparing staff for a rise in demand",
        "Different spaces for different tasks",
        "Investing in one employee’s development",
        "A lasting change in everyday decisions",
        "A hidden barrier in familiar language",
        "Adapting a successful approach to another branch"
      ],
      "paras": [
        {
          "text": "The company had recently removed several walls to give the teams a shared office, but getting work done together turned out to depend more on how the room was used. Staff needed a quiet place to check measurements, as well as somewhere to talk without disturbing others. Eventually, one table was kept free for short discussions, and a smaller room was set aside for work that required concentration. The two spaces served different needs throughout the day.",
          "ans": "Different spaces for different tasks",
          "vi": "Văn phòng chung cần chia ra: một bàn để trao đổi nhanh, một phòng nhỏ để làm việc cần tập trung.",
          "why": "Từ khóa \"a quiet place… as well as somewhere to talk\", \"The two spaces served different needs\" → hai KHÔNG GIAN cho hai VIỆC khác nhau → \"Different spaces for different tasks\".",
          "paraVi": "Công ty vừa dỡ bỏ vài bức tường để các nhóm có một văn phòng chung, nhưng hóa ra làm việc cùng nhau phụ thuộc nhiều hơn vào cách sử dụng căn phòng. Nhân viên cần một chỗ yên tĩnh để kiểm tra số đo, đồng thời cần chỗ để trao đổi mà không làm phiền người khác. Cuối cùng, một chiếc bàn được để trống cho những cuộc thảo luận ngắn, và một phòng nhỏ hơn được dành cho công việc cần tập trung. Hai không gian này phục vụ những nhu cầu khác nhau suốt cả ngày."
        },
        {
          "text": "At first, the weekly report showed how many drawings the designers had completed and how many orders the sales team had taken. Both figures looked good, even though some customers were still waiting for desks. The manager began recording how many orders arrived on time and could be assembled without replacement parts. That single measure mattered to all three departments. It gave them a clearer way to see whether their combined work was actually improving.",
          "ans": "A better way to judge a team’s success",
          "vi": "Thay vì đếm bản vẽ và số đơn, quản lý đo số đơn giao đúng hạn, lắp được ngay — một thước đo chung cho cả ba bộ phận.",
          "why": "Từ khóa \"began recording\", \"That single measure\", \"a clearer way to see whether their combined work was actually improving\" → cách ĐÁNH GIÁ thành công của cả nhóm tốt hơn → \"A better way to judge a team’s success\".",
          "paraVi": "Lúc đầu, báo cáo hằng tuần ghi lại số bản vẽ các nhà thiết kế đã hoàn thành và số đơn hàng nhóm bán hàng đã nhận. Cả hai con số đều trông ổn, dù một số khách hàng vẫn đang chờ bàn. Người quản lý bắt đầu ghi lại số đơn hàng đến đúng hạn và có thể lắp ráp mà không cần thay linh kiện. Chỉ một thước đo đó lại quan trọng với cả ba bộ phận. Nó cho họ một cách rõ ràng hơn để thấy công việc chung của họ có thực sự tiến bộ hay không."
        },
        {
          "text": "When mistakes appeared on order forms, the company could have paid for another set of checks. Instead, it released one employee from routine duties for two afternoons a month so she could learn how orders moved through the building. She then used what she had learnt to explain where errors first appeared. The time away from her desk looked costly at first. It gave her a skill she could use long after the furniture project ended.",
          "ans": "Investing in one employee’s development",
          "vi": "Thay vì trả tiền thêm một vòng kiểm tra, công ty cho một nhân viên thời gian đi học quy trình — kỹ năng cô dùng được lâu dài.",
          "why": "Từ khóa \"released one employee… so she could learn\", \"looked costly at first\", \"gave her a skill\" → bỏ thời gian/chi phí cho MỘT NHÂN VIÊN học → \"Investing in one employee’s development\".",
          "paraVi": "Khi lỗi xuất hiện trên phiếu đặt hàng, công ty lẽ ra có thể trả tiền cho thêm một vòng kiểm tra. Thay vào đó, công ty cho một nhân viên tạm nghỉ việc thường ngày hai buổi chiều mỗi tháng để cô tìm hiểu đơn hàng đi qua tòa nhà như thế nào. Sau đó cô dùng những gì đã học để giải thích lỗi xuất hiện đầu tiên ở đâu. Thời gian rời bàn làm việc lúc đầu có vẻ tốn kém. Nhưng nó cho cô một kỹ năng dùng được rất lâu sau khi dự án nội thất kết thúc."
        },
        {
          "text": "The first person suggested for the leadership role was the designer with the longest experience. The company eventually chose a sales assistant who often asked warehouse staff for their views before promising a delivery date. She understood enough about each department to recognise when an objection deserved attention. The job would involve getting people to make decisions together, so the ability to listen across departmental boundaries mattered more than knowing the most about desks.",
          "ans": "Choosing someone who can bring people together",
          "vi": "Người được chọn làm trưởng nhóm không phải người nhiều kinh nghiệm nhất, mà là người biết lắng nghe và kết nối các bộ phận.",
          "why": "Từ khóa \"leadership role\", \"chose a sales assistant\", \"getting people to make decisions together\", \"listen across departmental boundaries\" → CHỌN người biết GẮN KẾT mọi người → \"Choosing someone who can bring people together\".",
          "paraVi": "Người đầu tiên được đề xuất cho vị trí lãnh đạo là nhà thiết kế có nhiều kinh nghiệm nhất. Cuối cùng công ty lại chọn một trợ lý bán hàng, người thường hỏi ý kiến nhân viên kho trước khi hứa ngày giao hàng. Cô hiểu đủ về từng bộ phận để nhận ra khi nào một ý kiến phản đối đáng được chú ý. Công việc này sẽ đòi hỏi giúp mọi người cùng đưa ra quyết định, nên khả năng lắng nghe vượt qua ranh giới các bộ phận quan trọng hơn việc hiểu biết nhiều nhất về bàn ghế."
        },
        {
          "text": "In one meeting, everyone agreed that an order should be marked ready when it was complete. Weeks later they discovered that the word meant different things. For sales staff it meant the customer had approved the price. In the warehouse it meant every part was packed and labelled. Nobody had thought to ask for a definition because the word sounded ordinary. A few plain descriptions of each stage removed an obstacle that extra meetings had failed to uncover.",
          "ans": "A hidden barrier in familiar language",
          "vi": "Chữ \"ready\" nghe bình thường nhưng mỗi bộ phận hiểu một kiểu — một trở ngại ẩn chỉ được gỡ khi mô tả rõ từng bước.",
          "why": "Từ khóa \"the word meant different things\", \"the word sounded ordinary\" (= familiar language), \"removed an obstacle that extra meetings had failed to uncover\" (= hidden barrier) → \"A hidden barrier in familiar language\".",
          "paraVi": "Trong một cuộc họp, mọi người đều đồng ý rằng một đơn hàng nên được đánh dấu \"ready\" (sẵn sàng) khi nó đã hoàn tất. Vài tuần sau họ phát hiện ra từ này mang nghĩa khác nhau. Với nhân viên bán hàng, nó nghĩa là khách đã chấp nhận giá. Ở kho, nó nghĩa là mọi bộ phận đã được đóng gói và dán nhãn. Không ai nghĩ đến việc hỏi định nghĩa vì từ này nghe rất bình thường. Vài dòng mô tả đơn giản cho từng giai đoạn đã gỡ bỏ một trở ngại mà những cuộc họp thêm không phát hiện ra."
        },
        {
          "text": "Once the team had found a better way to work, the company tried it at a second branch. The new branch had fewer staff and relied on outside drivers, so copying the original timetable caused delays. The branch manager kept the shared delivery target but let local staff decide how to reach it. The experience showed which part of the approach could travel and which details needed to be worked out again in a different setting.",
          "ans": "Adapting a successful approach to another branch",
          "vi": "Mang cách làm hiệu quả sang chi nhánh thứ hai: giữ mục tiêu chung nhưng để nhân viên ở đó tự điều chỉnh cách làm.",
          "why": "Từ khóa \"tried it at a second branch\", \"copying the original timetable caused delays\", \"let local staff decide how to reach it\" → ĐIỀU CHỈNH cách làm thành công cho CHI NHÁNH khác → \"Adapting a successful approach to another branch\".",
          "paraVi": "Khi cả nhóm đã tìm ra cách làm việc tốt hơn, công ty thử áp dụng nó ở chi nhánh thứ hai. Chi nhánh mới ít nhân viên hơn và phụ thuộc vào tài xế bên ngoài, nên sao chép nguyên lịch trình ban đầu đã gây chậm trễ. Quản lý chi nhánh giữ mục tiêu giao hàng chung nhưng để nhân viên tại chỗ tự quyết cách đạt được. Trải nghiệm này cho thấy phần nào của cách làm có thể mang đi nơi khác và chi tiết nào cần được tính lại trong một môi trường khác."
        },
        {
          "text": "The managers had expected the project’s main benefit to be a rise in sales. What surprised them was how quickly staff spotted trouble on unrelated orders afterwards. A designer now called the warehouse before changing a material, and sales staff checked whether promised dates could be met. These small actions were rarely recorded in the accounts. They showed that people had begun to consider the effect of their choices before handing work on to the next department.",
          "ans": "A lasting change in everyday decisions",
          "vi": "Lợi ích bất ngờ của dự án: sau đó nhân viên luôn nghĩ đến bộ phận kế tiếp trong những việc nhỏ hằng ngày.",
          "why": "Từ khóa \"afterwards\", \"now called the warehouse before…\", \"had begun to consider the effect of their choices\" → thói quen quyết định hằng ngày đã THAY ĐỔI LÂU DÀI → \"A lasting change in everyday decisions\". BẪY: \"a rise in sales\" gợi \"Preparing staff for a rise in demand\" nhưng đó chỉ là điều quản lý đã kỳ vọng.",
          "paraVi": "Các quản lý đã kỳ vọng lợi ích chính của dự án là doanh số tăng. Điều khiến họ bất ngờ là sau đó nhân viên phát hiện vấn đề ở cả những đơn hàng không liên quan nhanh đến mức nào. Giờ đây một nhà thiết kế gọi cho kho trước khi đổi vật liệu, và nhân viên bán hàng kiểm tra xem ngày đã hứa có kịp hay không. Những hành động nhỏ này hiếm khi được ghi vào sổ sách. Chúng cho thấy mọi người đã bắt đầu cân nhắc tác động của lựa chọn của mình trước khi chuyển việc sang bộ phận kế tiếp."
        }
      ]
    }
  },
  {
    "id": "Đề 11",
    "p1": {
      "title": "Sharing a Flat — Choose one word (A, B or C) to complete each gap. The first one is done for you. (Email from Alex)",
      "sample": "My friend and I have a home (example) near our workplace.",
      "gaps": [
        {
          "pre": "I",
          "ans": "live",
          "opts": ["lives", "living", "live"],
          "post": "in a flat on the second floor.",
          "vi": "Tôi sống trong một căn hộ ở tầng hai.",
          "why": "Sau chủ ngữ \"I\" cần động từ. \"live in a flat\" = sống trong căn hộ."
        },
        {
          "pre": "I",
          "ans": "share",
          "opts": ["share", "give", "shares"],
          "post": "it with my friend from college.",
          "vi": "Tôi ở chung căn hộ với người bạn hồi đại học.",
          "why": "\"share + vật + with + người\" = dùng chung cái gì với ai. Tên bài là \"Sharing a flat\"."
        },
        {
          "pre": "We are in the same",
          "ans": "class",
          "opts": ["teacher", "class", "book"],
          "post": "at the language school.",
          "vi": "Chúng tôi học cùng lớp ở trường ngoại ngữ.",
          "why": "\"in the same class\" = cùng lớp. \"at the language school\" (trường ngoại ngữ) → lớp học."
        },
        {
          "pre": "We",
          "ans": "drive",
          "opts": ["drives", "driving", "drive"],
          "post": "to work together on weekdays.",
          "vi": "Ngày thường chúng tôi cùng lái xe đi làm.",
          "why": "\"drive to work\" = lái xe đi làm. Sau chủ ngữ \"We\" cần động từ."
        },
        {
          "pre": "We like to",
          "ans": "cook",
          "opts": ["cook", "cooks", "cooking"],
          "post": "dinner in our small kitchen.",
          "vi": "Chúng tôi thích nấu bữa tối trong căn bếp nhỏ của mình.",
          "why": "\"like to + động từ nguyên thể\". \"cook dinner\" = nấu bữa tối; \"in our small kitchen\" xác nhận việc nấu nướng."
        }
      ]
    },
    "p2": {
      "title": "Finding Hotels — Put the sentences in the right order.",
      "sample": "0. Here are the directions to the hotel where you'll be staying.",
      "correct": [
        "You can recognise the hotel by its pale yellow walls and dark green shutters.",
        "To get to that building, get off the bus at the last stop and pick up the motorbike you've rented.",
        "From the rental shop, follow the signs and stay on the same road for about three kilometres, until you see two cafés.",
        "When you reach those two cafés, turn left onto the road between them.",
        "Once you have made that turn, keep going straight until you reach the entrance to the pale yellow building."
      ],
      "ex": [
        {
          "vi": "Bạn có thể nhận ra khách sạn nhờ tường màu vàng nhạt và cửa chớp màu xanh lá đậm.",
          "why": "\"the hotel\" trỏ về \"the hotel\" ở câu 0. Câu này giới thiệu tòa nhà màu vàng nhạt lần đầu, nên phải đứng đầu. BẪY: dễ để câu này cuối, nhưng câu cuối đã nhắc lại \"the pale yellow building\"."
        },
        {
          "vi": "Để đến tòa nhà đó, hãy xuống xe buýt ở bến cuối và nhận chiếc xe máy bạn đã thuê.",
          "why": "\"that building\" trỏ về khách sạn tường vàng ở câu trước."
        },
        {
          "vi": "Từ cửa hàng cho thuê, đi theo biển chỉ dẫn và giữ nguyên con đường khoảng ba cây số cho đến khi thấy hai quán cà phê.",
          "why": "\"From the rental shop\" trỏ về nơi nhận \"the motorbike you've rented\" ở câu trước."
        },
        {
          "vi": "Khi đến hai quán cà phê đó, rẽ trái vào con đường ở giữa chúng.",
          "why": "\"those two cafés\" trỏ về \"two cafés\" ở câu trước."
        },
        {
          "vi": "Rẽ xong, cứ đi thẳng cho đến lối vào tòa nhà màu vàng nhạt.",
          "why": "\"that turn\" trỏ về \"turn left\" ở câu trước; \"the pale yellow building\" khớp với câu 1 → điểm đến cuối cùng."
        }
      ]
    },
    "p3": {
      "title": "Learning New Languages — Put the sentences in the right order.",
      "sample": "0. Our school has opened four new language courses for students who want to learn another language.",
      "correct": [
        "The courses were taught by experienced teachers, including several from France and Spain.",
        "These teachers used interactive whiteboards and other modern equipment to show examples before each activity.",
        "Using the same equipment, students then worked in pairs and received feedback on their answers straight away.",
        "This quicker feedback helped students correct their mistakes while the task was still fresh in their minds.",
        "As a result, students grew more confident and said they enjoyed learning in this classroom."
      ],
      "ex": [
        {
          "vi": "Các khóa học do giáo viên giàu kinh nghiệm dạy, trong đó có vài người đến từ Pháp và Tây Ban Nha.",
          "why": "\"The courses\" trỏ về \"four new language courses\" ở câu 0."
        },
        {
          "vi": "Những giáo viên này dùng bảng tương tác và thiết bị hiện đại để đưa ví dụ trước mỗi hoạt động.",
          "why": "\"These teachers\" trỏ về \"experienced teachers\" ở câu trước."
        },
        {
          "vi": "Dùng cùng thiết bị đó, học viên làm việc theo cặp và nhận nhận xét về câu trả lời ngay lập tức.",
          "why": "\"the same equipment\" trỏ về \"interactive whiteboards and other modern equipment\" ở câu trước."
        },
        {
          "vi": "Nhận xét nhanh hơn này giúp học viên sửa lỗi khi bài vẫn còn mới trong đầu.",
          "why": "\"This quicker feedback\" trỏ về \"feedback... straight away\" ở câu trước."
        },
        {
          "vi": "Nhờ vậy, học viên tự tin hơn và nói rằng họ thích học trong lớp này.",
          "why": "\"As a result\" = kết quả cuối cùng → câu kết."
        }
      ]
    },
    "p4match": {
      "intro": "Shopping — Four people give their views on the topic. For questions 1–7, choose the person (A–D) who matches each statement. You may use each letter more than once.",
      "people": {
        "A": "I usually drive to the shopping centre after work because I can park close to an entrance. I sometimes check prices online before I leave, but I prefer to make the purchase in person. Seeing a photograph is rarely enough when I am choosing something for the kitchen. The centre has three shops selling cookware, and between them they carry everything from basic pans to specialist equipment. I can compare several versions before paying. I once asked an assistant about a guarantee, though I usually decide for myself.",
        "B": "My daughter likes the play area at the centre, so we sometimes stop there between errands. I find most of the clothes too expensive, but the staff have impressed me. When my daughter left her coat behind, an assistant phoned two shops and went to collect it for us. I do occasionally order things online, but I hate spending an afternoon at home waiting for the doorbell. These days I choose to collect my orders from a shop, even when delivery to my door would cost nothing.",
        "C": "I go to the shopping centre for friends' birthdays, but otherwise I find the crowds tiring. I ordered a jacket online last winter because the shop near home had only one colour. The zip broke, and the company offered to send another one. It arrived quickly enough, but the new jacket had a stain on the sleeve. The person who answered my email was polite, though I still felt let down by what I had been sent. Since then, I have bought very little from that company.",
        "D": "I used to take my baby to the centre in the afternoon, but it was hard to try anything on. Now my husband puts her to bed while I go out, so I usually get there around eight, just before the shops close. Most evenings, though, I spend an hour or more browsing online shops, comparing sizes and reading reviews. I sometimes fill a basket and leave it until the next day. I do not mind waiting for parcels, since my husband works from home and can take them in."
      },
      "questions": [
        {
          "q": "Who spends a lot of time shopping online?",
          "ans": "D",
          "vi": "Ai dành nhiều thời gian mua sắm trên mạng?",
          "why": "D: \"I spend an hour or more browsing online shops, comparing sizes and reading reviews\"."
        },
        {
          "q": "Who dislikes waiting for home deliveries?",
          "ans": "B",
          "vi": "Ai không thích chờ hàng giao tận nhà?",
          "why": "B: \"I hate spending an afternoon at home waiting for the doorbell\", nên \"collect my orders from a shop\". BẪY: D nói ‘I do not mind waiting for parcels’ (ngược lại)."
        },
        {
          "q": "Who was unhappy with a replacement item?",
          "ans": "C",
          "vi": "Ai không hài lòng với món hàng được đổi?",
          "why": "C: \"the company offered to send another one\", \"the new jacket had a stain on the sleeve\", \"felt let down by what I had been sent\"."
        },
        {
          "q": "Who prefers shopping in person?",
          "ans": "A",
          "vi": "Ai thích mua sắm trực tiếp hơn?",
          "why": "A: \"I prefer to make the purchase in person\", \"Seeing a photograph is rarely enough\"."
        },
        {
          "q": "Who thinks the customer service is good?",
          "ans": "B",
          "vi": "Ai cho rằng dịch vụ khách hàng tốt?",
          "why": "B: \"the staff have impressed me\", \"an assistant phoned two shops and went to collect it for us\". BẪY: C nói người trả lời email ‘was polite’ nhưng C vẫn thất vọng."
        },
        {
          "q": "Who likes the wide range of products?",
          "ans": "A",
          "vi": "Ai thích sự đa dạng của hàng hóa?",
          "why": "A: \"three shops selling cookware\", \"everything from basic pans to specialist equipment\", \"compare several versions\". BẪY: D xem nhiều shop online nhưng là để so size và đọc đánh giá, không khen hàng đa dạng."
        },
        {
          "q": "Who usually visits the centre in the evening?",
          "ans": "D",
          "vi": "Ai thường đến trung tâm mua sắm vào buổi tối?",
          "why": "D: \"I usually get there around eight, just before the shops close\". BẪY: A đi ‘after work’ nhưng không nói là buổi tối; D trước đây đi buổi chiều (‘used to’)."
        }
      ],
      "peopleVi": {
        "A": "Tôi thường lái xe đến trung tâm mua sắm sau giờ làm vì có thể đỗ xe gần lối vào. Đôi khi tôi xem giá trên mạng trước khi đi, nhưng tôi thích mua trực tiếp hơn. Chỉ xem ảnh thì hiếm khi đủ khi tôi chọn đồ dùng nhà bếp. Trung tâm có ba cửa hàng bán dụng cụ nấu ăn, và gộp lại họ có đủ mọi thứ từ chảo cơ bản đến dụng cụ chuyên dụng. Tôi có thể so sánh vài loại trước khi trả tiền. Có lần tôi hỏi nhân viên về bảo hành, nhưng thường tôi tự quyết định.",
        "B": "Con gái tôi thích khu vui chơi ở trung tâm, nên thỉnh thoảng chúng tôi ghé vào giữa những lần đi việc vặt. Tôi thấy phần lớn quần áo ở đó quá đắt, nhưng nhân viên làm tôi ấn tượng. Có lần con gái tôi bỏ quên áo khoác, một nhân viên đã gọi điện cho hai cửa hàng rồi đi lấy về giúp chúng tôi. Thỉnh thoảng tôi có đặt hàng online, nhưng tôi ghét phải ở nhà cả buổi chiều chờ chuông cửa. Bây giờ tôi chọn nhận hàng tại cửa hàng, kể cả khi giao tận nhà miễn phí.",
        "C": "Tôi đến trung tâm mua sắm khi có sinh nhật bạn bè, còn lại thì tôi thấy đám đông rất mệt. Mùa đông năm ngoái tôi đặt một chiếc áo khoác online vì cửa hàng gần nhà chỉ có một màu. Khóa kéo bị hỏng, và công ty đề nghị gửi chiếc khác. Nó đến khá nhanh, nhưng chiếc áo mới lại bị vết bẩn trên tay áo. Người trả lời email của tôi rất lịch sự, nhưng tôi vẫn thất vọng với món hàng được gửi. Từ đó tôi gần như không mua gì của công ty đó nữa.",
        "D": "Trước đây tôi hay đưa con nhỏ đến trung tâm vào buổi chiều, nhưng rất khó thử đồ. Giờ chồng tôi cho con đi ngủ trong lúc tôi ra ngoài, nên tôi thường đến đó khoảng tám giờ, ngay trước khi cửa hàng đóng cửa. Dù vậy, hầu hết các tối tôi dành một tiếng hoặc hơn để xem các shop online, so size và đọc đánh giá. Đôi khi tôi bỏ đầy giỏ hàng rồi để đến hôm sau. Tôi không ngại chờ hàng, vì chồng tôi làm việc ở nhà và có thể nhận giúp."
      }
    }
  },
  {
    "id": "Đề 12",
    "p1": {
      "title": "Read the email from Emily to her friend, Alex. Choose one word for each gap.",
      "sample": "Dear Alex,",
      "gaps": [
        {
          "pre": "Yesterday, I looked through the",
          "ans": "window",
          "opts": ["wall", "window", "floor"],
          "post": "and noticed that it was a nice day,",
          "vi": "Hôm qua, tôi nhìn qua cửa sổ và thấy đó là một ngày đẹp trời.",
          "why": "\"look through the window\" = nhìn qua cửa sổ. Để thấy thời tiết bên ngoài → \"window\"."
        },
        {
          "pre": "So I went to the",
          "ans": "market",
          "opts": ["bank", "school", "market"],
          "post": "to pick up some groceries.",
          "vi": "Nên tôi đi chợ để mua ít đồ tạp hóa.",
          "why": "\"go to the market\" = đi chợ. Mua \"groceries\" (đồ ăn) → nơi đến là \"market\"."
        },
        {
          "pre": "I found a delicious chocolate",
          "ans": "cake",
          "opts": ["cake", "chair", "spoon"],
          "post": ".",
          "vi": "Tôi tìm thấy một chiếc bánh sô-cô-la ngon.",
          "why": "\"chocolate cake\" = bánh sô-cô-la. \"delicious\" bổ nghĩa cho danh từ \"cake\"."
        },
        {
          "pre": "After that, I decided to",
          "ans": "buy",
          "opts": ["buying", "buy", "sell"],
          "post": "some fresh vegetables for dinner.",
          "vi": "Sau đó, tôi quyết định mua ít rau tươi cho bữa tối.",
          "why": "\"decided to + V\". \"buy vegetables\" = mua rau."
        },
        {
          "pre": "While I was there, I",
          "ans": "watched",
          "opts": ["listened", "cooked", "watched"],
          "post": "a cooking magazine that gave me some great ideas.",
          "vi": "Khi ở đó, tôi xem một tạp chí nấu ăn cho tôi nhiều ý tưởng hay.",
          "why": "Quá khứ đơn (was there) → động từ thêm -ed. \"watched\" ở đây mang nghĩa xem/ngắm qua tạp chí."
        }
      ]
    },
    "p2": {
      "title": "Race instructions — Put the sentences in the right order.",
      "sample": "0. In order to join \"Race for Charity\", please follow this instruction:",
      "correct": [
        "On arrival at the park, go to the information point at the North.",
        "Runners must register here at least half an hour before the race starts at 9 a.m.",
        "To do this, you just need to show your photo card.",
        "In return, a member of staff will give you a numbered band to wear.",
        "Please put it on immediately and join in with the other competitors in the warm up area."
      ],
      "ex": [
        {
          "vi": "Khi đến công viên, hãy đến điểm thông tin ở phía Bắc.",
          "why": "Bước đầu theo thời gian: vừa đến nơi → tới điểm thông tin. Nối tiếp câu 0."
        },
        {
          "vi": "Người chạy phải đăng ký tại đây ít nhất nửa giờ trước khi cuộc đua bắt đầu lúc 9 giờ.",
          "why": "\"register here\" trỏ về \"the information point\" câu trước → việc cần làm tại đó."
        },
        {
          "vi": "Để làm điều này, bạn chỉ cần xuất trình thẻ có ảnh.",
          "why": "\"To do this\" trỏ về việc đăng ký câu trước → cách đăng ký."
        },
        {
          "vi": "Đổi lại, một nhân viên sẽ đưa bạn một dải số để đeo.",
          "why": "\"In return\" trỏ về việc xuất trình thẻ → nhận lại dải số."
        },
        {
          "vi": "Hãy đeo ngay và tham gia cùng các vận động viên khác ở khu khởi động.",
          "why": "\"put it on\" trỏ về \"numbered band\" vừa nhận → bước cuối: đeo số và khởi động."
        }
      ]
    },
    "p3": {
      "title": "Instructions for student starting the course — Put the sentences in the right order.",
      "sample": "0. This is the guideline for all student attending the new course:",
      "correct": [
        "When you arrive at the college, go to the desk.",
        "A member of staff will ask your name and address.",
        "He or she will enter this information into the computer and give you the identification card.",
        "You can use this card to borrow books in the library or assess the online study material.",
        "You will find these links on your home page."
      ],
      "ex": [
        {
          "vi": "Khi đến trường, hãy đi tới quầy.",
          "why": "Bước đầu theo thời gian: vừa đến trường → tới quầy. Nối tiếp câu 0."
        },
        {
          "vi": "Một nhân viên sẽ hỏi tên và địa chỉ của bạn.",
          "why": "Tại quầy (câu trước) → nhân viên hỏi thông tin."
        },
        {
          "vi": "Người đó sẽ nhập thông tin này vào máy tính và cấp cho bạn thẻ căn cước.",
          "why": "\"this information\" trỏ về tên/địa chỉ câu trước → nhập máy và cấp thẻ."
        },
        {
          "vi": "Bạn có thể dùng thẻ này để mượn sách ở thư viện hoặc truy cập tài liệu học trực tuyến.",
          "why": "\"this card\" trỏ về thẻ vừa cấp → công dụng của thẻ."
        },
        {
          "vi": "Bạn sẽ thấy các liên kết này trên trang chủ của mình.",
          "why": "\"these links\" trỏ về tài liệu trực tuyến câu trước → nơi tìm liên kết. Câu kết."
        }
      ]
    },
    "p4match": {
      "intro": "Four people share their feelings about a film. Match each question to a person.",
      "people": {
        "A": "A friend recommended the film because she had read the novel. I thought it was excellent, and I was captivated by the plot throughout, even though it was quite lengthy. All of the actors were outstanding, and the scenes where the zombies were finally defeated were amazing. The only thing I didn't like was my choice of viewing location. I should have gone out – it would have been much better on the big screen.",
        "B": "This was a sequel, and I hadn't seen the prior film, so I have to admit I felt completely lost. I'm pleased I had company. Luckily, my friend was able to explain who the characters were. There were some aspects I liked – the special effects, for example, were impressive, and the soundtrack was lovely. I would definitely recommend it to people who enjoy feeling scared, but personally, films like this don't frighten me. I think I'll stick to romantic movies in the future.",
        "C": "Unfortunately, it wasn't as good as I expected. The written version was terrifying but also thrilling. However, I ended up feeling bored while watching the film. The acting was rather uninspiring, and two and a half hours was excessive. I reckon the story could have been told in half the time. It was definitely better on the page than on the screen. Furthermore, cinema tickets are so costly these days. To be honest, I wish I hadn't wasted my money!",
        "D": "This was actually my second time watching it, but even though I knew what to expect, I still felt scared whenever a zombie attack happened. The direction really makes it feel like you are right there in the room with the characters. Being familiar with the film didn't make it easier! I was so relieved when my friend called after I got home so that I could chat about ordinary things and forget about it. Otherwise, I might have had nightmares!"
      },
      "questions": [
        {
          "q": "Who thought the film was too long?",
          "ans": "C",
          "vi": "Ai cho rằng phim quá dài?",
          "why": "Person C: \"two and a half hours was excessive... could have been told in half the time\" — chê phim dài lê thê."
        },
        {
          "q": "Who saw the film previously?",
          "ans": "D",
          "vi": "Ai đã xem phim này trước đó?",
          "why": "Person D: \"This was actually my second time watching it\" — xem lần thứ hai."
        },
        {
          "q": "Who watched the film at home?",
          "ans": "A",
          "vi": "Ai xem phim ở nhà?",
          "why": "Person A: \"I should have gone out – it would have been much better on the big screen\" → ngụ ý đã xem ở nhà."
        },
        {
          "q": "Who has read the book about the film?",
          "ans": "C",
          "vi": "Ai đã đọc cuốn sách của bộ phim?",
          "why": "Person C: \"The written version was terrifying... better on the page than on the screen\" — đã đọc bản sách."
        },
        {
          "q": "Who liked the story of the film?",
          "ans": "A",
          "vi": "Ai thích cốt truyện của phim?",
          "why": "Person A: \"captivated by the plot throughout\" — bị cuốn hút bởi cốt truyện."
        },
        {
          "q": "Who found the film scary?",
          "ans": "D",
          "vi": "Ai thấy phim đáng sợ?",
          "why": "Person D: \"I still felt scared... I might have had nightmares\" — thấy phim đáng sợ."
        },
        {
          "q": "Who saw the film with a friend?",
          "ans": "B",
          "vi": "Ai xem phim cùng một người bạn?",
          "why": "Person B: \"I'm pleased I had company... my friend was able to explain\" — xem cùng bạn."
        }
      ],
      "peopleVi": {
        "A": "Một người bạn giới thiệu bộ phim vì cô ấy đã đọc cuốn tiểu thuyết. Tôi thấy nó xuất sắc, và tôi bị cuốn hút bởi cốt truyện từ đầu đến cuối, dù nó khá dài. Tất cả diễn viên đều xuất sắc, và những cảnh mà lũ thây ma cuối cùng bị đánh bại thật tuyệt vời. Điều duy nhất tôi không thích là lựa chọn nơi xem của mình. Lẽ ra tôi nên ra rạp — trên màn ảnh lớn hẳn sẽ hay hơn nhiều.",
        "B": "Đây là phần tiếp theo, và tôi chưa xem phần trước, nên phải thú thật là tôi thấy hoàn toàn lạc lối. Tôi mừng vì có người đi cùng. May thay, bạn tôi giải thích được các nhân vật là ai. Có vài điểm tôi thích — ví dụ, hiệu ứng đặc biệt rất ấn tượng, và nhạc phim thì tuyệt. Tôi chắc chắn sẽ giới thiệu nó cho những ai thích cảm giác sợ hãi, nhưng với cá nhân tôi, phim kiểu này không làm tôi sợ. Chắc tương lai tôi sẽ trung thành với phim lãng mạn.",
        "C": "Đáng tiếc, nó không hay như tôi kỳ vọng. Bản sách thì đáng sợ nhưng cũng gay cấn. Tuy nhiên, tôi lại thấy chán khi xem phim. Diễn xuất khá nhạt nhòa, và hai tiếng rưỡi là quá dài. Tôi cho rằng câu chuyện có thể kể chỉ trong một nửa thời gian. Rõ ràng bản sách hay hơn bản phim. Hơn nữa, vé xem phim thời nay đắt đỏ quá. Thật lòng, tôi ước gì mình đã không phí tiền!",
        "D": "Đây thực ra là lần thứ hai tôi xem nó, nhưng dù đã biết điều gì sẽ đến, tôi vẫn thấy sợ mỗi khi có cảnh thây ma tấn công. Cách dàn dựng khiến bạn có cảm giác như đang ở ngay trong phòng với các nhân vật. Việc đã quen thuộc với bộ phim chẳng làm nó dễ xem hơn chút nào! Tôi nhẹ nhõm hẳn khi bạn tôi gọi điện sau khi tôi về nhà, để tôi có thể trò chuyện về những chuyện bình thường và quên bộ phim đi. Không thì có lẽ tôi đã gặp ác mộng!"
      }
    },
    "p4head": {
      "title": "Chinese Food — Choose a heading for each paragraph.",
      "note": "Số tiêu đề bằng số đoạn (7 đoạn, 7 tiêu đề).",
      "headings": [
        "The origins of Chinese food",
        "The influence of philosophy",
        "Regional variations",
        "Cooking methods",
        "The style of eating",
        "Changes in the Chinese diet",
        "Effects of a changing diet"
      ],
      "paras": [
        {
          "text": "The story of this cuisine stretches back thousands of years, shaped by local farming and customs. Early diets were simple, relying on grains and ingredients from nearby sources. Over time, different areas began to create their own flavors influenced by unique resources and historical events. Key foods, such as rice and noodles, became staples, adding depth to a rich culinary history that continues to evolve.",
          "ans": "The origins of Chinese food",
          "vi": "Ẩm thực này có lịch sử hàng nghìn năm, hình thành từ nông nghiệp và phong tục địa phương; cơm và mì là món chính.",
          "why": "Từ khóa \"stretches back thousands of years\", \"Early diets\" → NGUỒN GỐC món ăn Trung Hoa → \"The origins of Chinese food\".",
          "paraVi": "Câu chuyện của nền ẩm thực này kéo dài hàng nghìn năm, được định hình bởi nông nghiệp và phong tục địa phương. Chế độ ăn thuở ban đầu khá đơn giản, dựa vào ngũ cốc và các nguyên liệu từ những nguồn gần kề. Theo thời gian, các vùng khác nhau bắt đầu tạo ra hương vị riêng, chịu ảnh hưởng của tài nguyên đặc thù và các sự kiện lịch sử. Những thực phẩm chủ chốt như gạo và mì đã trở thành món chính, làm phong phú thêm một lịch sử ẩm thực giàu có và vẫn không ngừng phát triển."
        },
        {
          "text": "Ancient ideas play a significant role in shaping attitudes toward food and meals. Concepts like balance and harmony are often reflected in how dishes are prepared and enjoyed, guiding choices in cooking. This backdrop helps create an environment where meals are not just about sustenance but also about connection and community, enriching the overall dining experience.",
          "ans": "The influence of philosophy",
          "vi": "Các tư tưởng cổ như cân bằng, hài hòa ảnh hưởng đến cách chế biến và thưởng thức món ăn.",
          "why": "Từ khóa \"Ancient ideas\", \"balance and harmony\" (triết lý) → ảnh hưởng của TRIẾT HỌC → \"The influence of philosophy\".",
          "paraVi": "Những tư tưởng cổ xưa đóng vai trò quan trọng trong việc định hình thái độ đối với thức ăn và bữa ăn. Các khái niệm như cân bằng và hài hòa thường được phản ánh trong cách chế biến và thưởng thức món ăn, dẫn dắt những lựa chọn khi nấu nướng. Bối cảnh này giúp tạo ra một môi trường mà ở đó bữa ăn không chỉ để no bụng mà còn để kết nối và gắn bó cộng đồng, làm phong phú thêm trải nghiệm ăn uống nói chung."
        },
        {
          "text": "The diverse geography of the country results in a wide range of culinary styles. Each area showcases distinct flavors based on local ingredients and traditions. For instance, the bold tastes found in one region can be quite different from the lighter fare in another. These variations highlight the richness of the culinary landscape, influenced by both local practices and cultural exchanges.",
          "ans": "Regional variations",
          "vi": "Địa lý đa dạng tạo ra nhiều phong cách ẩm thực; mỗi vùng có hương vị riêng.",
          "why": "Từ khóa \"Each area\", \"variations\", \"one region... another\" → sự KHÁC BIỆT THEO VÙNG MIỀN → \"Regional variations\".",
          "paraVi": "Địa lý đa dạng của đất nước dẫn tới nhiều phong cách ẩm thực khác nhau. Mỗi vùng phô diễn những hương vị riêng biệt dựa trên nguyên liệu và truyền thống địa phương. Chẳng hạn, những vị đậm đà ở một vùng có thể rất khác với món ăn thanh nhẹ ở vùng khác. Những khác biệt này làm nổi bật sự phong phú của bức tranh ẩm thực, chịu ảnh hưởng của cả tập quán địa phương lẫn giao thoa văn hóa."
        },
        {
          "text": "A variety of cooking techniques are used that enhance the flavors of the ingredients. Quick methods, like stir-frying, keep vegetables crisp and fresh, while steaming helps maintain the natural taste and nutrients of food. Each technique serves to improve the overall eating experience, showing how versatile and innovative cooking can be.",
          "ans": "Cooking methods",
          "vi": "Nhiều kỹ thuật nấu như xào nhanh, hấp giúp giữ độ tươi và dinh dưỡng của món ăn.",
          "why": "Từ khóa \"cooking techniques\", \"stir-frying\", \"steaming\" → các PHƯƠNG PHÁP NẤU → \"Cooking methods\".",
          "paraVi": "Nhiều kỹ thuật nấu ăn khác nhau được sử dụng để làm nổi bật hương vị của nguyên liệu. Những phương pháp nhanh, như xào, giữ cho rau củ giòn và tươi, trong khi hấp giúp duy trì vị tự nhiên và dưỡng chất của thức ăn. Mỗi kỹ thuật đều nhằm nâng cao trải nghiệm ăn uống tổng thể, cho thấy sự đa dạng và sáng tạo trong nấu nướng."
        },
        {
          "text": "Dining is often approached as a communal experience, emphasizing sharing and togetherness. Meals are usually served in a way that allows everyone to sample different dishes, fostering conversation and connection among diners. The use of chopsticks adds an element of culture, making the act of eating feel more intentional and connected to tradition.",
          "ans": "The style of eating",
          "vi": "Bữa ăn thường mang tính cộng đồng, chia sẻ nhiều món, dùng đũa, gắn với truyền thống.",
          "why": "Từ khóa \"communal experience\", \"sharing\", \"chopsticks\" → CÁCH/PHONG CÁCH ĂN UỐNG → \"The style of eating\".",
          "paraVi": "Việc dùng bữa thường được xem như một trải nghiệm cộng đồng, đề cao sự chia sẻ và gắn kết. Các món ăn thường được dọn theo cách cho phép mọi người nếm thử nhiều món khác nhau, thúc đẩy trò chuyện và kết nối giữa những người cùng bàn. Việc dùng đũa thêm vào một yếu tố văn hóa, khiến hành động ăn uống trở nên có chủ ý hơn và gắn liền với truyền thống."
        },
        {
          "text": "Recent years have seen shifts in eating habits, influenced by modern lifestyles and global trends. While traditional foods remain important, there's a growing interest in fast food and snacks, reflecting a blend of old and new practices. This evolution illustrates how culinary choices can change while still holding onto some aspects of the past.",
          "ans": "Changes in the Chinese diet",
          "vi": "Gần đây thói quen ăn uống thay đổi, quan tâm hơn đến đồ ăn nhanh dù vẫn giữ món truyền thống.",
          "why": "Từ khóa \"shifts in eating habits\", \"growing interest in fast food\" → SỰ THAY ĐỔI trong chế độ ăn → \"Changes in the Chinese diet\".",
          "paraVi": "Những năm gần đây chứng kiến sự thay đổi trong thói quen ăn uống, chịu ảnh hưởng của lối sống hiện đại và các xu hướng toàn cầu. Dù các món truyền thống vẫn quan trọng, đang có sự quan tâm ngày càng tăng đến đồ ăn nhanh và đồ ăn vặt, phản ánh sự pha trộn giữa cũ và mới. Sự chuyển biến này cho thấy các lựa chọn ẩm thực có thể thay đổi trong khi vẫn giữ lại một số nét của quá khứ."
        },
        {
          "text": "The shift in dietary habits carries various implications for health and cultural practices. Increased consumption of processed foods and sugary drinks has raised concerns, challenging long-held eating traditions. As younger generations lean towards convenience, there's a risk of losing valuable culinary knowledge. Balancing contemporary choices with traditional practices is essential for maintaining cultural integrity and promoting healthier lifestyles.",
          "ans": "Effects of a changing diet",
          "vi": "Sự thay đổi chế độ ăn gây lo ngại về sức khỏe và nguy cơ mai một kiến thức ẩm thực truyền thống.",
          "why": "Từ khóa \"implications for health\", \"risk of losing... culinary knowledge\" → HỆ QUẢ của chế độ ăn thay đổi → \"Effects of a changing diet\".",
          "paraVi": "Sự thay đổi trong thói quen ăn uống kéo theo nhiều hệ quả cho sức khỏe và các tập quán văn hóa. Việc tiêu thụ ngày càng nhiều thực phẩm chế biến và đồ uống có đường đã làm dấy lên lo ngại, thách thức những truyền thống ăn uống lâu đời. Khi các thế hệ trẻ hơn nghiêng về sự tiện lợi, có nguy cơ đánh mất những kiến thức ẩm thực quý giá. Cân bằng giữa các lựa chọn đương đại và tập quán truyền thống là điều thiết yếu để giữ gìn bản sắc văn hóa và thúc đẩy lối sống lành mạnh hơn."
        }
      ]
    }
  },
  {
    "id": "Đề 13",
    "p1": {
      "title": "Choose one word from the list for each gap.",
      "sample": "(Email)",
      "gaps": [
        {
          "pre": "The water is",
          "ans": "clear",
          "opts": ["clear", "dirty", "clearly"],
          "post": "and i can see many fish.",
          "vi": "Nước trong và tôi có thể thấy nhiều con cá.",
          "why": "Sau \"is\" cần tính từ. \"clear\" = trong (nước), nhờ vậy mới thấy cá."
        },
        {
          "pre": "The",
          "ans": "sun",
          "opts": ["moon", "sun", "rain"],
          "post": "is always out and it's very hot.",
          "vi": "Mặt trời luôn ló ra và trời rất nóng.",
          "why": "\"The sun is out\" = mặt trời ló ra/nắng. Trời nóng → vì có mặt trời."
        },
        {
          "pre": "I'm lucky to have such an",
          "ans": "enjoyable",
          "opts": ["boring", "good", "enjoyable"],
          "post": "holiday.",
          "vi": "Tôi may mắn có một kỳ nghỉ thú vị như vậy.",
          "why": "Sau \"an\" cần tính từ bắt đầu bằng nguyên âm. \"enjoyable\" = thú vị, dễ chịu."
        },
        {
          "pre": "After",
          "ans": "working",
          "opts": ["working", "work", "worked"],
          "post": "so hard, i needed some time off.",
          "vi": "Sau khi làm việc vất vả, tôi cần nghỉ ngơi một thời gian.",
          "why": "Sau giới từ \"After\" dùng V-ing. \"working so hard\" = làm việc cật lực."
        },
        {
          "pre": "I hope to",
          "ans": "read",
          "opts": ["reading", "read", "write"],
          "post": "a letter from you soon.",
          "vi": "Tôi mong sớm được đọc thư của bạn.",
          "why": "\"hope to + V\". \"read a letter\" = đọc thư."
        }
      ]
    },
    "p2": {
      "title": "Instruction for end of term report — Put the sentences in the right order.",
      "sample": "0. Following these instructions to complete the end of your term report.",
      "correct": [
        "Before writing, spend a week looking at websites for the information you need.",
        "Remember to save the links to those websites and include them in your report.",
        "You should also include a list of any books you use for reference.",
        "When you have finished writing, read through to correct spelling mistakes.",
        "After making corrections, send your report by email to the college secretary."
      ],
      "ex": [
        {
          "vi": "Trước khi viết, hãy dành một tuần xem các trang web để tìm thông tin cần thiết.",
          "why": "Bước đầu: \"Before writing\" → giai đoạn chuẩn bị, tìm thông tin. Nối tiếp câu 0."
        },
        {
          "vi": "Nhớ lưu các liên kết đến những trang web đó và đưa vào báo cáo.",
          "why": "\"those websites\" trỏ về các web vừa xem câu trước → lưu link lại."
        },
        {
          "vi": "Bạn cũng nên thêm danh sách các sách bạn dùng để tham khảo.",
          "why": "\"also include\" tiếp nối việc thêm nguồn câu trước → thêm sách tham khảo."
        },
        {
          "vi": "Khi viết xong, đọc lại để sửa lỗi chính tả.",
          "why": "\"When you have finished writing\" → bước sau khi viết: rà soát lỗi."
        },
        {
          "vi": "Sau khi sửa, gửi báo cáo qua email cho thư ký của trường.",
          "why": "\"After making corrections\" trỏ về việc sửa lỗi câu trước → bước cuối: gửi đi."
        }
      ]
    },
    "p3": {
      "title": "Instruction for attending conference — Put the sentences in the right order.",
      "sample": "0. When you arrive at the conference building, head towards the entrance.",
      "correct": [
        "When you have a conference pass, go to the lift on the right.",
        "Take the lift to the third floor, go to the main desk.",
        "Show your pass from the conference to a member of staff at the desk.",
        "He or she will give you a seat number for the talk at the main hall.",
        "Once you enter the hall, someone will find the seat for you."
      ],
      "ex": [
        {
          "vi": "Khi đã có thẻ hội nghị, hãy đi tới thang máy bên phải.",
          "why": "Bước đầu sau khi vào tòa nhà (câu 0): có thẻ rồi → tới thang máy."
        },
        {
          "vi": "Lên thang máy đến tầng ba, đi tới quầy chính.",
          "why": "\"the lift\" trỏ về thang máy câu trước → lên tầng và tới quầy."
        },
        {
          "vi": "Xuất trình thẻ hội nghị cho một nhân viên ở quầy.",
          "why": "\"the desk\" trỏ về quầy chính câu trước → việc làm tại quầy."
        },
        {
          "vi": "Người đó sẽ cho bạn số ghế cho buổi nói chuyện ở hội trường chính.",
          "why": "\"He or she\" trỏ về nhân viên câu trước → cấp số ghế."
        },
        {
          "vi": "Khi bạn vào hội trường, sẽ có người tìm chỗ ngồi giúp bạn.",
          "why": "\"the hall\" trỏ về \"main hall\" câu trước → bước cuối: vào hội trường, được dẫn chỗ."
        }
      ]
    },
    "p4match": {
      "intro": "Read the four opinions on their holiday. Match each question to a person.",
      "people": {
        "A": "I visited there last summer and I also really enjoy watching the street performances that the city organizes. It adds a vibrant and entertaining element to my travel experience, and I feel immersed in the local atmosphere. I planned to buy some souvenirs but at the end of the trip, I ran out of money, which I deeply regret.",
        "B": "When I visit a new place, I tend to spend a bit more on shopping because I believe memorable experiences are worth it. I enjoy treating myself to delicious food, whether trying local specialties or dining at popular restaurants, as it allows me to explore the local cuisine. Buying souvenirs also reminds me of the unique experiences and culture I encountered during my journey.",
        "C": "Personally, I thought the city's public transport was really good. It was easy to use, efficient, and well-organized. It made getting around and exploring different areas of the city a breeze. It also relieved my worry about walking too much during my trip. I realized the importance of taking care of my feet and not pushing myself too hard. This way, I could enjoy my trip without feeling uncomfortable or tired.",
        "D": "I don't generally go to big cities, as I prefer staying in one area of the city to fully experience the local culture and attractions. I enjoy destinations that feature natural resorts, where I can relax and appreciate the beauty of nature. This way, I can escape the fast pace of city life and truly connect with my surroundings."
      },
      "questions": [
        {
          "q": "Who usually enjoys buying things when they travel?",
          "ans": "B",
          "vi": "Ai thường thích mua sắm khi đi du lịch?",
          "why": "Person B: \"I tend to spend a bit more on shopping... Buying souvenirs\" — thích mua sắm."
        },
        {
          "q": "Who enjoyed the street theatre that the city puts on?",
          "ans": "A",
          "vi": "Ai thích kịch đường phố mà thành phố tổ chức?",
          "why": "Person A: \"really enjoy watching the street performances that the city organizes\" — thích biểu diễn đường phố."
        },
        {
          "q": "Who paid a lot for their meal?",
          "ans": "B",
          "vi": "Ai chi nhiều tiền cho bữa ăn?",
          "why": "Person B: \"treating myself to delicious food... dining at popular restaurants\" — chi cho ẩm thực."
        },
        {
          "q": "Who spent their holiday in only 1 part of the city?",
          "ans": "D",
          "vi": "Ai chỉ ở một khu vực của thành phố trong kỳ nghỉ?",
          "why": "Person D: \"I prefer staying in one area of the city\" — chỉ ở một khu."
        },
        {
          "q": "Who enjoyed the natural resort there?",
          "ans": "D",
          "vi": "Ai thích khu nghỉ dưỡng thiên nhiên ở đó?",
          "why": "Person D: \"destinations that feature natural resorts, where I can relax and appreciate the beauty of nature\" — thích khu nghỉ thiên nhiên."
        },
        {
          "q": "Who thought the public transport system was good?",
          "ans": "C",
          "vi": "Ai cho rằng hệ thống giao thông công cộng tốt?",
          "why": "Person C: \"the city's public transport was really good... easy to use, efficient\" — khen giao thông công cộng."
        },
        {
          "q": "Who was concerned about too much walking causing a problem?",
          "ans": "C",
          "vi": "Ai lo việc đi bộ quá nhiều gây vấn đề?",
          "why": "Person C: \"relieved my worry about walking too much... taking care of my feet\" — lo đi bộ nhiều hại chân."
        }
      ],
      "peopleVi": {
        "A": "Tôi đã đến đó hè năm ngoái và tôi cũng rất thích xem các màn biểu diễn đường phố mà thành phố tổ chức. Nó thêm một nét sôi động, giải trí cho chuyến đi của tôi, và tôi thấy mình hòa vào bầu không khí địa phương. Tôi định mua vài món quà lưu niệm nhưng đến cuối chuyến đi thì hết tiền, điều mà tôi rất tiếc.",
        "B": "Khi đến một nơi mới, tôi có xu hướng chi nhiều hơn cho mua sắm vì tôi tin những trải nghiệm đáng nhớ là xứng đáng. Tôi thích tự thưởng cho mình những món ăn ngon, dù là thử đặc sản địa phương hay dùng bữa ở các nhà hàng nổi tiếng, vì nó cho tôi khám phá ẩm thực bản địa. Mua quà lưu niệm cũng nhắc tôi nhớ về những trải nghiệm và nền văn hóa độc đáo tôi gặp trong hành trình.",
        "C": "Cá nhân tôi thấy giao thông công cộng của thành phố thực sự tốt. Nó dễ sử dụng, hiệu quả và được tổ chức tốt. Nó khiến việc đi lại và khám phá các khu vực khác nhau của thành phố trở nên dễ dàng. Nó cũng giúp tôi bớt lo về việc phải đi bộ quá nhiều trong chuyến đi. Tôi nhận ra tầm quan trọng của việc chăm sóc đôi chân và không ép bản thân quá sức. Nhờ vậy, tôi có thể tận hưởng chuyến đi mà không thấy khó chịu hay mệt mỏi.",
        "D": "Tôi thường không đến các thành phố lớn, vì tôi thích ở lại một khu vực của thành phố để trải nghiệm trọn vẹn văn hóa và điểm tham quan địa phương. Tôi thích những điểm đến có khu nghỉ dưỡng thiên nhiên, nơi tôi có thể thư giãn và tận hưởng vẻ đẹp của thiên nhiên. Nhờ vậy, tôi có thể thoát khỏi nhịp sống hối hả của đô thị và thực sự kết nối với cảnh vật xung quanh."
      }
    },
    "p4head": {
      "title": "The early Australians — Choose a heading for each paragraph.",
      "note": "Số tiêu đề bằng số đoạn (7 đoạn, 7 tiêu đề).",
      "headings": [
        "New evidence to speculation",
        "A natural barrier to resettlement",
        "Technology helps uncover the sea's secrets",
        "A journey made in stages",
        "No precise figures available",
        "Lacking both knowledge and skills",
        "The determination of the explorer in ages"
      ],
      "paras": [
        {
          "text": "The history of early Australians stretches back much further than previously believed, with evidence suggesting human presence on the Australian continent dating back approximately 65,000 years. This timeline challenges traditional views held by historians regarding the first human settlers in Australia. Carbon analysis of archaeological sites has provided different results, leading to alternative hypotheses about the early inhabitants of the land Down Under. The findings shed new light on the ancient origins and rich cultural heritage of the Indigenous people who have inhabited the continent for millennia.",
          "ans": "New evidence to speculation",
          "vi": "Bằng chứng mới cho thấy người định cư ở Úc từ khoảng 65.000 năm trước, thách thức quan điểm cũ.",
          "why": "Từ khóa \"evidence suggesting\", \"alternative hypotheses\" → BẰNG CHỨNG MỚI dẫn tới suy đoán → \"New evidence to speculation\".",
          "paraVi": "Lịch sử của những người Úc đầu tiên kéo dài xa hơn nhiều so với suy nghĩ trước đây, với bằng chứng cho thấy sự hiện diện của con người trên lục địa Úc từ khoảng 65.000 năm trước. Mốc thời gian này thách thức những quan điểm truyền thống của các nhà sử học về những cư dân đầu tiên ở Úc. Phân tích cacbon tại các di chỉ khảo cổ đã cho ra những kết quả khác biệt, dẫn tới các giả thuyết thay thế về cư dân thuở ban đầu của vùng đất phương Nam. Những phát hiện này soi sáng nguồn gốc cổ xưa và di sản văn hóa phong phú của người bản địa vốn đã cư trú trên lục địa này hàng ngàn năm."
        },
        {
          "text": "Recent discoveries have revealed that the settlement of Australia was not a singular event. In addition to the early settlers, scientists have uncovered traces of two other human groups that migrated to the continent. The presence of multiple groups suggests a complex history of human migration and interaction. However, reaching the isolated continent would have posed significant challenges for ancient humans, as they would have needed to traverse vast stretches of open sea, a feat seemingly impossible with the technology available to them at the time.",
          "ans": "A natural barrier to resettlement",
          "vi": "Việc đến lục địa Úc cô lập rất khó vì phải vượt biển khơi rộng lớn với công nghệ thô sơ thời đó.",
          "why": "Từ khóa \"isolated continent\", \"traverse vast stretches of open sea\" → biển là RÀO CẢN TỰ NHIÊN khi di cư → \"A natural barrier to resettlement\".",
          "paraVi": "Những khám phá gần đây cho thấy việc định cư ở Úc không phải là một sự kiện đơn lẻ. Ngoài những cư dân ban đầu, các nhà khoa học đã phát hiện dấu vết của hai nhóm người khác từng di cư đến lục địa này. Sự hiện diện của nhiều nhóm gợi ý một lịch sử phức tạp về di cư và tương tác của con người. Tuy nhiên, việc đến được lục địa biệt lập này hẳn đã đặt ra những thách thức lớn cho người cổ đại, vì họ phải vượt qua những vùng biển khơi rộng lớn, một kỳ tích dường như bất khả thi với công nghệ họ có vào thời điểm đó."
        },
        {
          "text": "The aid of advanced equipment and techniques has allowed scientists to identify a series of small islands closely connected, forming a continuous pathway leading to Australia. Remote sensing technology has helped researchers identify and map small islands and potential migration routes. Geographic Information Systems (GIS) have integrated various data sets, to discover about the past migration corridors. This discovery provides insight into the probable routes taken by ancient migrants as they ventured across the vast expanse of the sea, providing a deeper understanding of the complex migration patterns that shaped the early history of the continent.",
          "ans": "Technology helps uncover the sea's secrets",
          "vi": "Công nghệ hiện đại (viễn thám, GIS) giúp xác định các tuyến đường di cư cổ qua biển.",
          "why": "Từ khóa \"advanced equipment\", \"Remote sensing technology\", \"GIS\" → CÔNG NGHỆ vén màn bí mật biển cả → \"Technology helps uncover the sea's secrets\".",
          "paraVi": "Nhờ trang thiết bị và kỹ thuật tiên tiến, các nhà khoa học đã xác định được một chuỗi các hòn đảo nhỏ liên kết chặt chẽ, tạo thành một lối đi liên tục dẫn tới Úc. Công nghệ viễn thám đã giúp các nhà nghiên cứu nhận diện và lập bản đồ các đảo nhỏ cũng như các tuyến di cư tiềm năng. Hệ thống Thông tin Địa lý (GIS) đã tích hợp nhiều bộ dữ liệu để khám phá về các hành lang di cư trong quá khứ. Phát hiện này cho cái nhìn sâu về những tuyến đường có thể mà người di cư cổ đại đã đi khi vượt qua vùng biển bao la, giúp hiểu sâu hơn về những khuôn mẫu di cư phức tạp đã định hình lịch sử ban đầu của lục địa."
        },
        {
          "text": "The migration patterns of early Australians reveal a gradual journey to the continent. Archaeological evidence points to the likelihood of different tribes arriving in Australia through a series of island-hopping journeys. Each island served as a resting point and a source of food, allowing them to continue their voyage. This gradual movement indicates an adaptive and resourceful approach taken by these ancient tribes, who navigated the challenges of the terrain to ultimately settle in Australia.",
          "ans": "A journey made in stages",
          "vi": "Người Úc cổ di cư dần qua nhiều hòn đảo, mỗi đảo là điểm nghỉ và nguồn thức ăn.",
          "why": "Từ khóa \"gradual journey\", \"island-hopping journeys\", \"Each island served as a resting point\" → hành trình theo TỪNG CHẶNG → \"A journey made in stages\".",
          "paraVi": "Các khuôn mẫu di cư của những người Úc đầu tiên cho thấy một hành trình đến lục địa diễn ra dần dần. Bằng chứng khảo cổ chỉ ra khả năng các bộ tộc khác nhau đã đến Úc thông qua một loạt hành trình nhảy từ đảo này sang đảo khác. Mỗi hòn đảo đóng vai trò như một điểm dừng chân và một nguồn thức ăn, cho phép họ tiếp tục hành trình. Sự di chuyển dần dần này cho thấy cách tiếp cận thích nghi và tháo vát của các bộ tộc cổ xưa, những người đã vượt qua thử thách của địa hình để cuối cùng định cư ở Úc."
        },
        {
          "text": "Scientists can only speculate about the exact number of individuals required to undertake such a migration, which could have ranged from a small group to several thousand people. The uncertainty stems from various factors, including the limitations of available archaeological evidence and the complexities of ancient human migration. The lack of exact statistics makes it challenging to determine the scale and composition of these early human journeys accurately. However, ongoing research and technological advancements may offer more insights in the future.",
          "ans": "No precise figures available",
          "vi": "Khó xác định chính xác số người tham gia di cư vì thiếu bằng chứng và số liệu cụ thể.",
          "why": "Từ khóa \"can only speculate about the exact number\", \"lack of exact statistics\" → KHÔNG CÓ CON SỐ CHÍNH XÁC → \"No precise figures available\".",
          "paraVi": "Các nhà khoa học chỉ có thể phỏng đoán về số lượng chính xác những cá nhân cần thiết để thực hiện một cuộc di cư như vậy, con số có thể dao động từ một nhóm nhỏ đến vài nghìn người. Sự không chắc chắn bắt nguồn từ nhiều yếu tố, bao gồm hạn chế của bằng chứng khảo cổ hiện có và sự phức tạp của di cư con người cổ đại. Việc thiếu số liệu thống kê chính xác khiến việc xác định quy mô và thành phần của những hành trình này một cách chuẩn xác trở nên khó khăn. Tuy nhiên, nghiên cứu liên tục và các tiến bộ công nghệ có thể mang lại nhiều hiểu biết hơn trong tương lai."
        },
        {
          "text": "Some skeptics argue that ancient humans didn't have enough the intellectual capacity, knowledge, and skills needed to undertake such journeys. They question whether early humans possessed the navigational and maritime expertise to traverse vast stretches of ocean. Critics contend that without advanced tools or navigational aids, navigating through open seas would have been beyond the capabilities of ancient civilizations. However, it is crucial to acknowledge that human ingenuity and adaptability have proven remarkable throughout history, enabling our ancestors to overcome various challenges and achieve extraordinary feats.",
          "ans": "Lacking both knowledge and skills",
          "vi": "Một số người hoài nghi cho rằng người cổ thiếu kiến thức và kỹ năng hàng hải để vượt biển.",
          "why": "Từ khóa \"didn't have enough... knowledge, and skills\", \"navigational and maritime expertise\" → THIẾU cả KIẾN THỨC lẫn KỸ NĂNG → \"Lacking both knowledge and skills\".",
          "paraVi": "Một số người hoài nghi lập luận rằng người cổ đại không có đủ năng lực trí tuệ, kiến thức và kỹ năng cần thiết để thực hiện những hành trình như vậy. Họ đặt câu hỏi liệu người cổ đại có sở hữu chuyên môn về định hướng và hàng hải để vượt qua những vùng đại dương rộng lớn hay không. Giới phê bình cho rằng nếu không có công cụ tiên tiến hay các thiết bị định hướng, việc vượt biển khơi hẳn nằm ngoài khả năng của các nền văn minh cổ đại. Tuy nhiên, điều quan trọng cần thừa nhận là sự khéo léo và khả năng thích nghi của con người đã chứng tỏ là phi thường xuyên suốt lịch sử, giúp tổ tiên ta vượt qua nhiều thử thách và đạt được những kỳ tích phi thường."
        },
        {
          "text": "History has demonstrated the unwavering determination and resilience of human explorers in the past. From deep-sea expeditions in ancient times to modern space travel, humans have showcased their resolve to explore and conquer the unknown. The same determination might have driven the early Australians to embark on perilous journeys across treacherous waters. While the challenges they faced were undoubtedly immense, the spirit of human curiosity and the desire to discover new lands and opportunities likely motivated these ancient explorers, leaving a remarkable legacy in the annals of history.",
          "ans": "The determination of the explorer in ages",
          "vi": "Lịch sử cho thấy ý chí bền bỉ của con người khi khám phá; chính tinh thần đó thúc đẩy người Úc cổ vượt biển.",
          "why": "Từ khóa \"unwavering determination and resilience of human explorers\" → SỰ QUYẾT TÂM của nhà thám hiểm qua các thời đại → \"The determination of the explorer in ages\".",
          "paraVi": "Lịch sử đã chứng minh ý chí kiên định và sự bền bỉ của những nhà thám hiểm trong quá khứ. Từ những chuyến thám hiểm biển sâu thời cổ đại đến du hành vũ trụ hiện đại, con người đã thể hiện quyết tâm khám phá và chinh phục những điều chưa biết. Chính quyết tâm ấy có thể đã thúc đẩy những người Úc đầu tiên dấn thân vào những hành trình hiểm nguy qua vùng nước dữ. Dù những thử thách họ đối mặt chắc chắn là vô cùng lớn, tinh thần tò mò của con người và khát khao khám phá những vùng đất, cơ hội mới có lẽ đã thúc đẩy những nhà thám hiểm cổ đại này, để lại một di sản đáng nhớ trong biên niên sử."
        }
      ]
    }
  },
  {
    "id": "Đề 14",
    "p1": {
      "title": "Read the email from Matthew to his friend, Alex. Choose one word for each gap.",
      "sample": "Hi David, Did you get the email I sent? The new contract is a very important documents.",
      "gaps": [
        {
          "pre": "The whole contract is fifty-five-page - it's very",
          "ans": "long",
          "opts": ["short", "longer", "long"],
          "post": ".",
          "vi": "Toàn bộ hợp đồng dài năm mươi lăm trang - nó rất dài.",
          "why": "Sau \"it's very\" cần tính từ. 55 trang → \"long\" (dài)."
        },
        {
          "pre": "Can you read it carefully and check every",
          "ans": "detail",
          "opts": ["detail", "details", "detailed"],
          "post": "?",
          "vi": "Bạn đọc kỹ và kiểm tra từng chi tiết được không?",
          "why": "\"every + danh từ số ít\". \"every detail\" = từng chi tiết."
        },
        {
          "pre": "I'm very",
          "ans": "busy",
          "opts": ["free", "busy", "business"],
          "post": "and don't have much free time.",
          "vi": "Tôi rất bận và không có nhiều thời gian rảnh.",
          "why": "Sau \"I'm very\" cần tính từ. \"busy\" = bận, hợp với \"don't have much free time\"."
        },
        {
          "pre": "I have a business meeting with an important",
          "ans": "client",
          "opts": ["clients", "office", "client"],
          "post": ".",
          "vi": "Tôi có một cuộc họp công việc với một khách hàng quan trọng.",
          "why": "\"an important client\" = một khách hàng quan trọng. Sau \"an important\" cần danh từ."
        },
        {
          "pre": "I will make a photocopy of it and give you a",
          "ans": "copy",
          "opts": ["copy", "copies", "copier"],
          "post": ".",
          "vi": "Tôi sẽ photo nó và đưa cho bạn một bản sao.",
          "why": "\"give you a copy\" = đưa một bản sao. \"copy\" = bản sao (đi với photocopy)."
        }
      ]
    },
    "p2": {
      "title": "Renting a bike — Put the sentences in the right order.",
      "sample": "0. When you arrive at the bike collection point, locate an available cycle.",
      "correct": [
        "Go to the collection point and touch the screen with your bank card.",
        "Choose \"Hire the cycle\", follow the instructions to get your release code.",
        "Enter your code in the lock on the bike and wait for the light green.",
        "When the light shows, you can unlock the bike and start your journey.",
        "At the end of your ride, return the bike at any collection point."
      ],
      "ex": [
        {
          "vi": "Đến điểm lấy xe và chạm thẻ ngân hàng vào màn hình.",
          "why": "Bước đầu: tới điểm lấy xe và quẹt thẻ — nối tiếp câu 0."
        },
        {
          "vi": "Chọn \"Thuê xe\", làm theo hướng dẫn để lấy mã mở khóa.",
          "why": "Sau khi chạm thẻ (câu trước) → chọn thuê và nhận mã."
        },
        {
          "vi": "Nhập mã vào ổ khóa trên xe và chờ đèn xanh.",
          "why": "\"your code\" trỏ về mã vừa nhận câu trước → nhập mã vào khóa."
        },
        {
          "vi": "Khi đèn báo, bạn có thể mở khóa xe và bắt đầu hành trình.",
          "why": "\"the light\" trỏ về đèn xanh câu trước → đèn sáng thì đi được."
        },
        {
          "vi": "Khi kết thúc chuyến đi, trả xe tại bất kỳ điểm lấy xe nào.",
          "why": "\"At the end of your ride\" → bước cuối: trả xe."
        }
      ]
    },
    "p3": {
      "title": "My first car — Put the sentences in the right order.",
      "sample": "0. I wanted to start driving as soon as possible after passing my test.",
      "correct": [
        "I had just passed my test and was excited to begin driving soon.",
        "However, I didn't have a car, so I started searching for one immediately.",
        "So, when I saw an advertisement for a used car, I was interested.",
        "I called the number on the advert to get more information about it.",
        "We agreed on a price that was reasonable for both after a short negotiation."
      ],
      "ex": [
        {
          "vi": "Tôi vừa thi đậu và háo hức muốn sớm bắt đầu lái xe.",
          "why": "Mở đầu cảm xúc sau khi đậu bằng — nối tiếp câu 0 \"after passing my test\"."
        },
        {
          "vi": "Tuy nhiên, tôi không có xe nên tôi bắt đầu tìm ngay.",
          "why": "\"However, I didn't have a car\" → vấn đề: chưa có xe nên đi tìm."
        },
        {
          "vi": "Vì vậy, khi thấy một quảng cáo bán xe cũ, tôi đã quan tâm.",
          "why": "\"So... an advertisement for a used car\" → trong lúc tìm thì thấy quảng cáo."
        },
        {
          "vi": "Tôi gọi số trên quảng cáo để hỏi thêm thông tin về nó.",
          "why": "\"the number on the advert\" trỏ về quảng cáo câu trước → gọi hỏi thông tin."
        },
        {
          "vi": "Sau một hồi thương lượng ngắn, chúng tôi thống nhất một mức giá hợp lý cho cả hai.",
          "why": "Sau khi liên hệ (câu trước) → bước cuối: thương lượng và chốt giá."
        }
      ]
    },
    "p4match": {
      "intro": "Four people review the quality of a restaurant. Match each question to a person.",
      "people": {
        "A": "The Menu I read has a lot of good reviews online and decided to try it out. The prices are reasonable, and the food is good and varied. My favorite part is the starters – there are so many things that I don't know what to choose from. My only criticism is the noise level. The live show was excellent, but the volume was a bit low; they should turn it up next time. Despite that, I enjoyed the food and the show overall.",
        "B": "I'm not sure if I'll return to it. The staff seemed like they just had an argument, making the atmosphere unpleasant. Maybe they had a rough day. I ordered fish and chips. It is not bad but not good either. People said this restaurant was excellent, but my experience might be an exception.",
        "C": "I was looking forward to visiting this restaurant, but my first visit left me certain that I won't come back. The staff wasn't friendly at all, and while the meal was huge, it made me question whether that was a good sign. The traditional style of the food didn't match the modern décor, creating an odd experience that I don't want to repeat. Additionally, the food was too expensive.",
        "D": "The newspaper I saw has lots of appetizing food. Unfortunately, on the day I arrived, I came late, so I couldn't order dinner. However, the drinks here were great. I tried a mango drink and it was delicious. The background music was just right, and the decor matched the atmosphere perfectly. Overall, it was great, I'll definitely come back on time next time to try their food."
      },
      "questions": [
        {
          "q": "Who definitely will not comeback the restaurant again?",
          "ans": "C",
          "vi": "Ai chắc chắn sẽ không quay lại nhà hàng nữa?",
          "why": "Person C: \"my first visit left me certain that I won't come back\" — chắc chắn không quay lại."
        },
        {
          "q": "Who was impressed by the range of the appetizers?",
          "ans": "A",
          "vi": "Ai ấn tượng với sự đa dạng của món khai vị?",
          "why": "Person A: \"My favorite part is the starters – so many things that I don't know what to choose\" — mê món khai vị đa dạng."
        },
        {
          "q": "Who didn't eat anything?",
          "ans": "D",
          "vi": "Ai không ăn gì cả?",
          "why": "Person D: \"I came late, so I couldn't order dinner\" — đến trễ nên không ăn được."
        },
        {
          "q": "Who enjoyed the atmosphere of the restaurant?",
          "ans": "D",
          "vi": "Ai thích không khí của nhà hàng?",
          "why": "Person D: \"The background music was just right, and the decor matched the atmosphere perfectly\" — thích không khí."
        },
        {
          "q": "Who thinks the quality of the food is average?",
          "ans": "B",
          "vi": "Ai cho rằng chất lượng đồ ăn ở mức trung bình?",
          "why": "Person B: \"I ordered fish and chips. It is not bad but not good either\" — đánh giá đồ ăn tầm tầm."
        },
        {
          "q": "Who thinks their bad experience was probably unusual?",
          "ans": "B",
          "vi": "Ai cho rằng trải nghiệm tệ của mình có lẽ là ngoại lệ?",
          "why": "Person B: \"People said this restaurant was excellent, but my experience might be an exception\" — nghĩ trải nghiệm tệ là cá biệt."
        },
        {
          "q": "Who thinks the music was too quiet?",
          "ans": "A",
          "vi": "Ai cho rằng nhạc quá nhỏ?",
          "why": "Person A: \"the volume was a bit low; they should turn it up\" — chê nhạc nhỏ."
        }
      ],
      "peopleVi": {
        "A": "Nhà hàng The Menu mà tôi đọc được có nhiều đánh giá tốt trên mạng nên tôi quyết định thử. Giá cả hợp lý, và món ăn ngon và đa dạng. Phần tôi thích nhất là các món khai vị — có nhiều đến mức tôi không biết chọn món nào. Điều duy nhất tôi chê là mức độ ồn. Buổi biểu diễn trực tiếp rất hay, nhưng âm lượng hơi nhỏ; lần sau họ nên chỉnh to lên. Dù vậy, nhìn chung tôi vẫn tận hưởng cả đồ ăn lẫn buổi diễn.",
        "B": "Tôi không chắc mình có quay lại đây không. Nhân viên trông như vừa mới cãi nhau, khiến bầu không khí khó chịu. Có lẽ họ có một ngày tồi tệ. Tôi gọi món cá và khoai tây chiên. Nó không tệ nhưng cũng không ngon. Người ta bảo nhà hàng này tuyệt lắm, nhưng có lẽ trải nghiệm của tôi là một ngoại lệ.",
        "C": "Tôi rất mong chờ được đến nhà hàng này, nhưng lần ghé đầu tiên khiến tôi chắc chắn rằng mình sẽ không quay lại. Nhân viên chẳng thân thiện chút nào, và dù suất ăn rất lớn, nó khiến tôi tự hỏi liệu đó có phải điều tốt. Phong cách món ăn truyền thống không ăn nhập với trang trí hiện đại, tạo ra một trải nghiệm kỳ cục mà tôi không muốn lặp lại. Thêm nữa, đồ ăn quá đắt.",
        "D": "Tờ báo tôi xem cho thấy nhiều món ăn hấp dẫn. Đáng tiếc, hôm tôi đến, tôi đến muộn nên không gọi được bữa tối. Tuy nhiên, đồ uống ở đây thì tuyệt. Tôi thử một ly đồ uống xoài và nó rất ngon. Nhạc nền vừa phải, và trang trí hợp với bầu không khí một cách hoàn hảo. Nhìn chung rất tuyệt, lần sau tôi chắc chắn sẽ đến đúng giờ để thử đồ ăn của họ."
      }
    },
    "p4head": {
      "title": "The history of zoos — Choose a heading for each paragraph.",
      "note": "Số tiêu đề bằng số đoạn (7 đoạn, 7 tiêu đề).",
      "headings": [
        "Symbols of privilege and wealth",
        "Opening the doors to everyone",
        "Away from amusement towards instruction",
        "Away from enclosure towards greater freedom",
        "A different set of values",
        "A new mission of conversation",
        "A modern-life alternative"
      ],
      "paras": [
        {
          "text": "Long time ago, zoos were reserved exclusively for monarchs and aristocrats, showcasing a grand collection of rare and exotic animals as symbols of their richness and social status. These animals served not only as a display of wealth but also as diplomatic tools, where animals were exchanged as prestigious gifts among the wealthy elite. Kings and emperors delighted in possessing the most diverse and extraordinary creatures from faraway lands, reflecting their dominion over nature and their realm.",
          "ans": "Symbols of privilege and wealth",
          "vi": "Ngày xưa, sở thú chỉ dành cho vua chúa và quý tộc, là biểu tượng của giàu sang và địa vị.",
          "why": "Từ khóa \"monarchs and aristocrats\", \"symbols of their richness and social status\" → BIỂU TƯỢNG của đặc quyền và giàu có → \"Symbols of privilege and wealth\".",
          "paraVi": "Ngày xưa, các sở thú được dành riêng cho vua chúa và giới quý tộc, phô bày một bộ sưu tập hoành tráng những con vật quý hiếm, ngoại lai như biểu tượng của sự giàu sang và địa vị xã hội. Những con vật này không chỉ để phô trương của cải mà còn là công cụ ngoại giao, khi chúng được trao đổi như những món quà danh giá giữa giới thượng lưu. Các vị vua và hoàng đế thích thú sở hữu những sinh vật đa dạng và phi thường nhất từ những vùng đất xa xôi, phản ánh quyền uy của họ đối với thiên nhiên và vương quốc."
        },
        {
          "text": "It wasn't until the reign of England's King John, in the early 13th century, that the concept of the zoo shifted dramatically. King John, a progressive ruler, opened the royal animal exhibit at the Tower of London to the public. This groundbreaking decision marked a turning point, as zoos gradually transitioned from being exclusive enclaves of royalty to inclusive spaces accessible to people from all walks of life. Zoos transformed into places where the general public could enjoy leisure and explore the wonders of the animal kingdom.",
          "ans": "Opening the doors to everyone",
          "vi": "Đến thời vua John (thế kỷ 13), sở thú hoàng gia mở cửa cho công chúng, ai cũng vào được.",
          "why": "Từ khóa \"opened... to the public\", \"accessible to people from all walks of life\" → MỞ CỬA cho mọi người → \"Opening the doors to everyone\".",
          "paraVi": "Mãi đến thời trị vì của vua John nước Anh, vào đầu thế kỷ 13, quan niệm về sở thú mới thay đổi đáng kể. Vua John, một vị vua có tư tưởng tiến bộ, đã mở cửa khu trưng bày động vật hoàng gia tại Tháp London cho công chúng. Quyết định mang tính đột phá này đánh dấu một bước ngoặt, khi các sở thú dần chuyển từ những khu vực dành riêng cho hoàng gia sang những không gian mở cho mọi tầng lớp. Các sở thú biến thành nơi công chúng có thể vui chơi và khám phá những kỳ diệu của thế giới động vật."
        },
        {
          "text": "As societal beliefs progressed, zoos took on a more educational role. Conservation efforts gained strength, and zoos began to focus on raising awareness about endangered species and the importance of preserving biodiversity. The purpose of zoos extended beyond entertainment to provide valuable learning experiences. Modern zoos now prioritize animal welfare, creating environments that mimic natural habitats to ensure the well-being of their residents. Educational programs are designed to inform visitors about wildlife conservation, fostering a deeper appreciation for the natural world.",
          "ans": "Away from amusement towards instruction",
          "vi": "Sở thú chuyển dần từ giải trí sang vai trò giáo dục, nâng cao nhận thức bảo tồn.",
          "why": "Từ khóa \"educational role\", \"beyond entertainment\", \"learning experiences\" → từ GIẢI TRÍ sang GIÁO DỤC → \"Away from amusement towards instruction\".",
          "paraVi": "Khi các quan niệm xã hội tiến bộ, sở thú đảm nhận vai trò giáo dục nhiều hơn. Các nỗ lực bảo tồn được củng cố, và sở thú bắt đầu tập trung nâng cao nhận thức về các loài nguy cấp và tầm quan trọng của việc gìn giữ đa dạng sinh học. Mục đích của sở thú vượt ra ngoài giải trí để mang lại những trải nghiệm học tập giá trị. Các sở thú hiện đại nay ưu tiên phúc lợi động vật, tạo ra những môi trường mô phỏng môi trường sống tự nhiên để đảm bảo sự an lành cho cư dân của mình. Các chương trình giáo dục được thiết kế để cung cấp cho khách tham quan kiến thức về bảo tồn động vật hoang dã, nuôi dưỡng sự trân trọng sâu sắc hơn với thế giới tự nhiên."
        },
        {
          "text": "In the 19th century, there was a significant change in how zoos treated animals, thanks to the pioneering work of Carl Hagenbeck, a renowned German animal dealer and zoo founder. Hagenbeck completely transformed the way zoos were designed. Instead of confining animals in small cages and enclosures, he introduced the concept of open enclosures. In these more naturalistic environments, animals had greater freedom to move around and express their natural behaviors. The shift from confinement to freedom not only improved the animals' quality of life but also allowed visitors to observe animals in a more authentic setting.",
          "ans": "Away from enclosure towards greater freedom",
          "vi": "Thế kỷ 19, Carl Hagenbeck đưa ra ý tưởng chuồng mở, cho động vật tự do hơn thay vì nhốt lồng nhỏ.",
          "why": "Từ khóa \"Instead of confining... open enclosures\", \"from confinement to freedom\" → từ NHỐT sang TỰ DO hơn → \"Away from enclosure towards greater freedom\".",
          "paraVi": "Vào thế kỷ 19, đã có một thay đổi đáng kể trong cách sở thú đối xử với động vật, nhờ công lao tiên phong của Carl Hagenbeck, một nhà buôn động vật và người sáng lập sở thú người Đức lừng danh. Hagenbeck đã hoàn toàn thay đổi cách thiết kế sở thú. Thay vì nhốt động vật trong những chuồng và lồng nhỏ, ông đưa ra ý tưởng về những khu chuồng mở. Trong những môi trường tự nhiên hơn này, động vật có nhiều tự do hơn để di chuyển và thể hiện hành vi tự nhiên. Sự chuyển dịch từ giam nhốt sang tự do không chỉ cải thiện chất lượng sống của động vật mà còn cho phép khách tham quan quan sát chúng trong một khung cảnh chân thực hơn."
        },
        {
          "text": "As culture and ethics evolve, zoos are reevaluating their beliefs. Instead of solely showcasing rare and exotic animals, modern zoos are now stressing the significance of protecting biodiversity and the environment. Their goal is to encourage visitors to appreciate and care for all forms of life on Earth. Zoos are now working towards practices that prioritize animal welfare and conservation, encouraging a stronger sense of responsibility towards our planet.",
          "ans": "A different set of values",
          "vi": "Khi văn hóa và đạo đức thay đổi, sở thú đề cao bảo vệ đa dạng sinh học và trách nhiệm với hành tinh.",
          "why": "Từ khóa \"reevaluating their beliefs\", \"stressing the significance of protecting biodiversity\" → một HỆ GIÁ TRỊ KHÁC → \"A different set of values\".",
          "paraVi": "Khi văn hóa và đạo đức tiến hóa, các sở thú đang đánh giá lại những quan niệm của mình. Thay vì chỉ trưng bày những con vật quý hiếm và ngoại lai, các sở thú hiện đại nay nhấn mạnh tầm quan trọng của việc bảo vệ đa dạng sinh học và môi trường. Mục tiêu của họ là khuyến khích khách tham quan trân trọng và quan tâm đến mọi hình thái sự sống trên Trái Đất. Các sở thú nay đang hướng tới những thực hành ưu tiên phúc lợi động vật và bảo tồn, khơi dậy một ý thức trách nhiệm mạnh mẽ hơn với hành tinh của chúng ta."
        },
        {
          "text": "As climate change and habitat destruction pose significant threats to wildlife, zoos have embraced a new mission - protecting animals on the brink of extinction. They play a crucial role in species recovery and act as sanctuaries for critically endangered creatures. Through dedicated conservation programs, zoos work tirelessly to ensure the survival and well-being of these vulnerable species. By taking a lead in conservation efforts, zoos aim to inspire visitors and the wider community to recognize the urgency of protecting our fragile ecosystems and the species that inhabit them.",
          "ans": "A new mission of conversation",
          "vi": "Trước biến đổi khí hậu, sở thú nhận sứ mệnh mới: bảo tồn các loài có nguy cơ tuyệt chủng.",
          "why": "Từ khóa \"a new mission - protecting animals on the brink of extinction\", \"conservation\" → SỨ MỆNH MỚI về bảo tồn → \"A new mission of conversation\" (theo tiêu đề trong đề; ý là conservation).",
          "paraVi": "Khi biến đổi khí hậu và sự tàn phá môi trường sống gây ra những mối đe dọa nghiêm trọng cho động vật hoang dã, các sở thú đã đón nhận một sứ mệnh mới — bảo vệ những loài đang trên bờ vực tuyệt chủng. Chúng đóng vai trò then chốt trong việc phục hồi loài và trở thành nơi trú ẩn cho những sinh vật cực kỳ nguy cấp. Thông qua các chương trình bảo tồn tận tâm, các sở thú nỗ lực không mệt mỏi để đảm bảo sự sống còn và an lành của những loài dễ tổn thương này. Bằng cách đi đầu trong các nỗ lực bảo tồn, sở thú hướng tới truyền cảm hứng cho khách tham quan và cộng đồng rộng lớn hơn để nhận ra tính cấp bách của việc bảo vệ những hệ sinh thái mong manh và các loài sống trong đó."
        },
        {
          "text": "While zoos have evolved to prioritize conservation and education, the question arises: Do modern humans still need zoos to learn about animals? Zoos aim to strike a delicate balance, simultaneously educating people, protecting animals, and ensuring their well-being. To achieve this, some zoos are exploring innovative approaches, such as virtual reality experiences and augmented reality exhibits, to offer visitors an immersive and educational experience without physical enclosure. By embracing these modern-life alternatives, zoos can effectively fulfill their educational objectives while also emphasizing the importance of animal welfare and freedom in their mission to protect and preserve wildlife.",
          "ans": "A modern-life alternative",
          "vi": "Một số sở thú dùng công nghệ thực tế ảo, thực tế tăng cường để dạy về động vật mà không cần nhốt.",
          "why": "Từ khóa \"virtual reality\", \"modern-life alternatives\" → GIẢI PHÁP THAY THẾ thời hiện đại → \"A modern-life alternative\".",
          "paraVi": "Dù các sở thú đã tiến hóa để ưu tiên bảo tồn và giáo dục, một câu hỏi nảy sinh: Liệu con người hiện đại có còn cần sở thú để tìm hiểu về động vật? Các sở thú hướng tới một sự cân bằng tinh tế, đồng thời giáo dục con người, bảo vệ động vật và đảm bảo sự an lành của chúng. Để đạt được điều này, một số sở thú đang khám phá những cách tiếp cận mới mẻ, như trải nghiệm thực tế ảo và triển lãm thực tế tăng cường, nhằm mang lại cho khách tham quan một trải nghiệm sống động và mang tính giáo dục mà không cần chuồng nhốt vật lý. Bằng cách đón nhận những giải pháp thay thế thời hiện đại này, sở thú có thể thực hiện hiệu quả mục tiêu giáo dục trong khi vẫn nhấn mạnh tầm quan trọng của phúc lợi và tự do cho động vật trong sứ mệnh bảo vệ và gìn giữ động vật hoang dã."
        }
      ]
    }
  },
  {
    "id": "Đề 15",
    "p1": {
      "title": "Read the email to Sam. Choose ONE word for each gap.",
      "sample": "Dear Sam, I hope you're doing (well)!",
      "gaps": [
        {
          "pre": "I wanted to tell you about my recent trip to the park. It was",
          "ans": "just",
          "opts": ["very", "just", "much"],
          "post": "a lovely day to be outside.",
          "vi": "Thật là một ngày đẹp trời để ra ngoài.",
          "why": "\"just\" ở đây = \"đúng là / quả thật\", nhấn mạnh tính chất của ngày hôm đó (It was just a lovely day = đúng là một ngày đẹp)."
        },
        {
          "pre": "I thought it was",
          "ans": "too",
          "opts": ["enough", "so", "too"],
          "post": "hot to walk around for long.",
          "vi": "Tôi thấy trời quá nóng để đi dạo lâu.",
          "why": "\"too + adj + to V\" = quá ... đến mức không thể làm gì. \"too hot to walk\" = quá nóng để đi bộ."
        },
        {
          "pre": "I met friends",
          "ans": "at",
          "opts": ["at", "on", "in"],
          "post": "my birthday party, and we had a great time.",
          "vi": "Tôi gặp bạn bè ở bữa tiệc sinh nhật của mình.",
          "why": "\"at + sự kiện/địa điểm\" = tại. \"at my birthday party\" = tại bữa tiệc sinh nhật (đã ở đó)."
        },
        {
          "pre": "We decided to grab",
          "ans": "some",
          "opts": ["any", "some", "much"],
          "post": "snacks for our picnic.",
          "vi": "Chúng tôi quyết định mua một ít đồ ăn vặt cho buổi dã ngoại.",
          "why": "\"some + danh từ số nhiều\" = một ít/một vài. Dùng trong câu khẳng định."
        },
        {
          "pre": "After you come, we will have",
          "ans": "dinner",
          "opts": ["kitchen", "dinners", "dinner"],
          "post": ".",
          "vi": "Sau khi bạn đến, chúng ta sẽ ăn tối.",
          "why": "\"have dinner\" = ăn tối (cụm cố định have + bữa ăn). Ngữ cảnh nói về bữa ăn buổi tối khi bạn đến."
        }
      ]
    },
    "p2": {
      "title": "Tom Harper — Put the sentences in the right order.",
      "sample": "0. This is the short summary of Tom Harper life.",
      "correct": [
        "When he was young, he began writing short stories for a magazine.",
        "He soon wrote regularly for that magazine, sharing his creative ideas with many readers.",
        "At one point, he almost left his job, but then he decided to create unusual characters.",
        "The characters he imagined became some of the most famous in literature.",
        "This popularity made him rich and successful."
      ],
      "ex": [
        {
          "vi": "Khi còn trẻ, ông bắt đầu viết truyện ngắn cho một tạp chí.",
          "why": "\"When he was young\" — mốc sớm nhất, khởi đầu sự nghiệp, nối tiếp câu 0 tóm tắt cuộc đời."
        },
        {
          "vi": "Chẳng bao lâu ông viết đều đặn cho tạp chí đó, chia sẻ ý tưởng sáng tạo với nhiều độc giả.",
          "why": "\"that magazine\" trỏ về tạp chí vừa nhắc ở câu trước — phát triển từ \"began\" thành \"wrote regularly\"."
        },
        {
          "vi": "Có lúc ông suýt bỏ việc, nhưng rồi quyết định tạo ra những nhân vật khác lạ.",
          "why": "\"At one point... but then\" tạo bước ngoặt — dẫn tới việc sáng tạo nhân vật."
        },
        {
          "vi": "Những nhân vật ông tưởng tượng ra trở thành những nhân vật nổi tiếng nhất trong văn học.",
          "why": "\"The characters he imagined\" trỏ về các nhân vật vừa tạo ở câu trước — kết quả: trở nên nổi tiếng."
        },
        {
          "vi": "Sự nổi tiếng này khiến ông giàu có và thành công.",
          "why": "\"This popularity\" trỏ về sự nổi tiếng vừa nói — kết thúc bằng kết quả cuối cùng: giàu có, thành công."
        }
      ]
    },
    "p3": {
      "title": "Key card information — Put the sentences in the right order.",
      "sample": "0. The following is the instruction of how to use the key card.",
      "correct": [
        "To access the building and use the lift, you need to use the key card.",
        "If you lose this, please see the staff member at the front desk.",
        "He or she will ask your name and flat number and will write these down.",
        "You will also need to show him or her your identification card.",
        "He or she will take a copy of it and give you a new card."
      ],
      "ex": [
        {
          "vi": "Để vào tòa nhà và dùng thang máy, bạn cần dùng thẻ từ.",
          "why": "Câu mở đầu giới thiệu công dụng của thẻ từ — nền tảng cho các bước sau."
        },
        {
          "vi": "Nếu bạn làm mất thẻ, hãy gặp nhân viên ở quầy lễ tân.",
          "why": "\"If you lose this\" trỏ về \"the key card\" vừa nhắc — đặt ra tình huống mất thẻ."
        },
        {
          "vi": "Người đó sẽ hỏi tên và số căn hộ của bạn rồi ghi lại.",
          "why": "\"He or she\" trỏ về \"staff member\" ở câu trước — bước nhân viên xử lý đầu tiên."
        },
        {
          "vi": "Bạn cũng cần đưa cho họ xem chứng minh thư của bạn.",
          "why": "\"You will also need\" — bước tiếp theo bạn phải làm sau khi cung cấp thông tin."
        },
        {
          "vi": "Người đó sẽ sao chụp lại và cấp cho bạn thẻ mới.",
          "why": "\"take a copy of it\" trỏ về chứng minh thư vừa đưa — bước cuối: cấp thẻ mới, khép lại quy trình."
        }
      ]
    },
    "p4match": {
      "intro": "Four people share their feelings about reading books. Match each question to a person.",
      "people": {
        "A": "I have to read a lot for my job, and I find that reading factual books is often boring. The material tends to be dry and lacks excitement. After a long day at work, I usually feel too exhausted to read much, which means I have limited time for reading anything enjoyable.",
        "B": "My wife is always complaining that she can't read many books. I don't have that problem because I plan the reading schedule carefully. I set aside specific times each week for reading, which helps me stay on track. This way, I can enjoy my books while she finds it challenging to keep up.",
        "C": "When I was a child, I struggled to finish one book at a time. It felt overwhelming to stay focused on a single story. However, now that I'm older, I enjoy exploring many genres and even read multiple books at once. I have a long list of books I want to read in the future, which keeps me excited.",
        "D": "I keep a novel on the bedside table because I want to read before sleeping. However, I often find myself getting sleepy as soon as I start reading, which makes it difficult to concentrate. As a result, it has taken me several months to finish this book, and I still haven't completed it."
      },
      "questions": [
        {
          "q": "Who wants to read more?",
          "ans": "C",
          "vi": "Ai muốn đọc nhiều hơn?",
          "why": "Person C: \"I have a long list of books I want to read in the future\" — háo hức muốn đọc thêm nhiều sách."
        },
        {
          "q": "Who thinks reading factual books is boring?",
          "ans": "A",
          "vi": "Ai cho rằng đọc sách thực tế (phi hư cấu) thì chán?",
          "why": "Person A: \"reading factual books is often boring... dry and lacks excitement\" — nói thẳng sách thực tế chán."
        },
        {
          "q": "Who reads more than another family member?",
          "ans": "B",
          "vi": "Ai đọc nhiều hơn một thành viên khác trong gia đình?",
          "why": "Person B: vợ phàn nàn không đọc được nhiều, còn anh ta \"I can enjoy my books while she finds it challenging\" — đọc nhiều hơn vợ."
        },
        {
          "q": "Who has limited time for reading?",
          "ans": "A",
          "vi": "Ai có ít thời gian để đọc?",
          "why": "Person A: \"too exhausted to read much, which means I have limited time\" — quá mệt nên ít thời gian đọc."
        },
        {
          "q": "Who has difficulty in finishing a book?",
          "ans": "D",
          "vi": "Ai gặp khó khăn trong việc đọc hết một cuốn sách?",
          "why": "Person D: \"taken me several months to finish this book, and I still haven't completed it\" — mãi chưa đọc xong."
        },
        {
          "q": "Who reads many books at once?",
          "ans": "C",
          "vi": "Ai đọc nhiều sách cùng lúc?",
          "why": "Person C: \"read multiple books at once\" — đọc nhiều cuốn cùng lúc."
        },
        {
          "q": "Who plans the reading schedule?",
          "ans": "B",
          "vi": "Ai lên lịch đọc sách?",
          "why": "Person B: \"I plan the reading schedule carefully... set aside specific times each week\" — lập kế hoạch đọc cẩn thận."
        }
      ],
      "peopleVi": {
        "A": "Tôi phải đọc rất nhiều cho công việc, và tôi thấy đọc sách phi hư cấu (sách kiến thức thực tế) thường khá chán. Nội dung có xu hướng khô khan và thiếu sự hấp dẫn. Sau một ngày dài làm việc, tôi thường quá mệt để đọc nhiều, nghĩa là tôi có ít thời gian để đọc bất cứ thứ gì thú vị.",
        "B": "Vợ tôi luôn than phiền rằng cô ấy không đọc được nhiều sách. Tôi thì không gặp vấn đề đó vì tôi lên kế hoạch đọc sách cẩn thận. Tôi dành ra những khung giờ cụ thể mỗi tuần để đọc, điều này giúp tôi giữ đúng tiến độ. Nhờ vậy, tôi có thể tận hưởng những cuốn sách của mình trong khi cô ấy lại thấy khó theo kịp.",
        "C": "Hồi nhỏ, tôi chật vật để đọc hết dù chỉ một cuốn sách. Việc tập trung vào một câu chuyện duy nhất khiến tôi thấy quá tải. Tuy nhiên, giờ khi lớn hơn, tôi thích khám phá nhiều thể loại và thậm chí đọc nhiều cuốn cùng lúc. Tôi có một danh sách dài những cuốn muốn đọc trong tương lai, điều đó khiến tôi luôn háo hức.",
        "D": "Tôi để một cuốn tiểu thuyết trên bàn đầu giường vì tôi muốn đọc trước khi ngủ. Tuy nhiên, tôi thường thấy buồn ngủ ngay khi vừa bắt đầu đọc, khiến việc tập trung trở nên khó khăn. Kết quả là tôi phải mất vài tháng để đọc cuốn sách này, và vẫn chưa đọc xong."
      }
    },
    "p4head": {
      "title": "Vegetarian Food — Choose a heading for each paragraph.",
      "note": "Mỗi đoạn (1–7) chọn 1 tiêu đề phù hợp.",
      "headings": [
        "Diverse types of vegetarian meals",
        "Various explanations behind dietary choices and preferences",
        "Understanding the possible global food crisis and its causes",
        "The ethical and environmental implications of factory farming",
        "Our global responsibility",
        "Numerous health benefits of plant-based diets",
        "Respect for life"
      ],
      "paras": [
        {
          "text": "Nowadays, there are many delicious options for those who choose not to eat meat. From vibrant salads loaded with fresh vegetables to hearty grain bowls filled with quinoa and beans, the possibilities are endless. Creative recipes often incorporate a variety of fruits, nuts, and plant-based proteins, providing a satisfying array of flavors and textures. International cuisines, such as Indian curries or Mediterranean mezze, showcase the versatility of meat-free dining and highlight the diverse ways people can enjoy plant-based meals.",
          "ans": "Diverse types of vegetarian meals",
          "vi": "Có rất nhiều món chay đa dạng và ngon miệng, từ salad đến các món quốc tế.",
          "why": "Đoạn liệt kê nhiều LOẠI món chay (salads, grain bowls, curries...) → \"Diverse types of vegetarian meals\".",
          "paraVi": "Ngày nay, có rất nhiều lựa chọn ngon miệng cho những ai chọn không ăn thịt. Từ những đĩa salad tươi mát đầy rau củ đến những tô ngũ cốc no nê với quinoa và các loại đậu, khả năng là vô tận. Các công thức sáng tạo thường kết hợp đa dạng trái cây, các loại hạt và đạm thực vật, mang lại một loạt hương vị và kết cấu thỏa mãn. Các nền ẩm thực quốc tế, như cà ri Ấn Độ hay mezze Địa Trung Hải, phô diễn sự linh hoạt của việc ăn không thịt và làm nổi bật những cách đa dạng để người ta thưởng thức các bữa ăn từ thực vật."
        },
        {
          "text": "The reasons behind dietary choices can be as diverse as the individuals making them. Many people opt for a vegetarian lifestyle due to ethical concerns, environmental awareness, or health considerations. Some may be motivated by cultural traditions or personal beliefs, while others seek new culinary experiences. Understanding these motivations fosters respectful discussions about food choices and their implications, promoting a more inclusive dialogue around dietary preferences.",
          "ans": "Various explanations behind dietary choices and preferences",
          "vi": "Có nhiều lý do khác nhau khiến người ta chọn ăn chay: đạo đức, môi trường, sức khỏe, văn hóa...",
          "why": "Đoạn nêu các LÝ DO/động cơ chọn chế độ ăn → \"Various explanations behind dietary choices and preferences\".",
          "paraVi": "Lý do đằng sau các lựa chọn ăn uống có thể đa dạng như chính những con người đưa ra chúng. Nhiều người chọn lối sống chay vì mối quan tâm đạo đức, ý thức về môi trường, hay cân nhắc về sức khỏe. Một số có thể được thúc đẩy bởi truyền thống văn hóa hoặc niềm tin cá nhân, trong khi những người khác tìm kiếm những trải nghiệm ẩm thực mới. Hiểu những động cơ này nuôi dưỡng các cuộc thảo luận tôn trọng về lựa chọn thực phẩm và hệ quả của chúng, thúc đẩy một cuộc đối thoại cởi mở hơn về sở thích ăn uống."
        },
        {
          "text": "As the global population continues to grow, concerns about food security and sustainability intensify. The increasing demand for resources puts immense pressure on agricultural systems, leading to potential shortages and rising prices. Without significant changes in our consumption patterns and food production methods, we may face a considerable crisis soon. This reality underscores the need for diverse dietary choices, including vegetarian options, which can alleviate some of the pressure on our food systems.",
          "ans": "Understanding the possible global food crisis and its causes",
          "vi": "Dân số tăng gây áp lực lên hệ thống nông nghiệp, có thể dẫn tới khủng hoảng lương thực.",
          "why": "Đoạn nói về \"food security\", \"considerable crisis\" và nguyên nhân (dân số, nhu cầu) → \"Understanding the possible global food crisis and its causes\".",
          "paraVi": "Khi dân số toàn cầu tiếp tục tăng, những lo ngại về an ninh lương thực và sự bền vững càng gay gắt. Nhu cầu tài nguyên ngày càng tăng gây áp lực khổng lồ lên các hệ thống nông nghiệp, dẫn tới nguy cơ thiếu hụt và giá cả leo thang. Nếu không có những thay đổi đáng kể trong khuôn mẫu tiêu thụ và phương pháp sản xuất thực phẩm, chúng ta có thể sớm đối mặt với một cuộc khủng hoảng đáng kể. Thực tế này nhấn mạnh nhu cầu về các lựa chọn ăn uống đa dạng, bao gồm cả món chay, vốn có thể giảm bớt áp lực lên hệ thống thực phẩm của chúng ta."
        },
        {
          "text": "The industrial approach to livestock production raises numerous ethical and environmental questions. Large-scale operations often prioritize efficiency over animal welfare, resulting in cramped living conditions and the overuse of antibiotics. This practice not only impacts the lives of animals but contributes to pollution and greenhouse gas emissions. As awareness of these issues grows, many advocates push for more humane and sustainable farming practices, which align better with the ethical motivations of those choosing plant-based diets.",
          "ans": "The ethical and environmental implications of factory farming",
          "vi": "Chăn nuôi công nghiệp gây vấn đề đạo đức (phúc lợi động vật) và môi trường (ô nhiễm, khí thải).",
          "why": "Đoạn xoay quanh \"industrial... livestock\", \"ethical and environmental questions\" → \"The ethical and environmental implications of factory farming\".",
          "paraVi": "Cách tiếp cận công nghiệp trong chăn nuôi làm nảy sinh nhiều câu hỏi về đạo đức và môi trường. Các hoạt động quy mô lớn thường ưu tiên hiệu suất hơn phúc lợi động vật, dẫn tới điều kiện sống chật chội và lạm dụng kháng sinh. Thực hành này không chỉ ảnh hưởng đến đời sống động vật mà còn góp phần gây ô nhiễm và phát thải khí nhà kính. Khi nhận thức về những vấn đề này tăng lên, nhiều người vận động cho các phương thức chăn nuôi nhân đạo và bền vững hơn, vốn phù hợp hơn với động cơ đạo đức của những người chọn chế độ ăn thực vật."
        },
        {
          "text": "In an interconnected world, our food consumption choices carry significant weight. Each individual's decisions can influence broader societal impacts, affecting everything from environmental sustainability to animal welfare. Embracing a sense of stewardship encourages us to consider how our eating habits impact not just our health, but also the health of the planet. By making conscious choices, such as incorporating more plant-based meals, we can collectively work towards a more equitable and sustainable future for all.",
          "ans": "Our global responsibility",
          "vi": "Lựa chọn ăn uống của mỗi người ảnh hưởng đến cả xã hội và hành tinh — đó là trách nhiệm chung.",
          "why": "Từ khóa \"interconnected world\", \"collectively\", \"sustainable future for all\" → trách nhiệm toàn cầu → \"Our global responsibility\".",
          "paraVi": "Trong một thế giới kết nối, các lựa chọn tiêu thụ thực phẩm của ta mang sức nặng đáng kể. Quyết định của mỗi cá nhân có thể ảnh hưởng đến những tác động xã hội rộng lớn hơn, tác động đến mọi thứ từ sự bền vững môi trường đến phúc lợi động vật. Đón nhận ý thức về trách nhiệm quản lý khuyến khích ta suy ngẫm xem thói quen ăn uống của mình tác động ra sao không chỉ đến sức khỏe của ta mà còn đến sức khỏe của hành tinh. Bằng cách lựa chọn có ý thức, như bổ sung thêm các bữa ăn từ thực vật, chúng ta có thể cùng nhau hướng tới một tương lai công bằng và bền vững hơn cho tất cả."
        },
        {
          "text": "Opting for a diet rich in plant-based foods offers numerous advantages for overall well-being. Research suggests that a variety of fruits, vegetables, whole grains, and legumes can lower the risk of chronic diseases such as heart disease and diabetes. These foods are often high in essential nutrients and low in unhealthy fats. Embracing a more plant-centered way of eating not only supports personal health but also aligns with global sustainability efforts, enhancing vitality and energy levels for everyone.",
          "ans": "Numerous health benefits of plant-based diets",
          "vi": "Ăn nhiều thực vật giúp giảm nguy cơ bệnh tim, tiểu đường và tăng cường sức khỏe.",
          "why": "Đoạn liệt kê \"lower the risk of chronic diseases\", \"high in essential nutrients\" → LỢI ÍCH SỨC KHỎE → \"Numerous health benefits of plant-based diets\".",
          "paraVi": "Chọn chế độ ăn giàu thực phẩm thực vật mang lại nhiều lợi ích cho sức khỏe tổng thể. Nghiên cứu cho thấy sự đa dạng của trái cây, rau củ, ngũ cốc nguyên hạt và các loại đậu có thể giảm nguy cơ mắc các bệnh mãn tính như bệnh tim và tiểu đường. Những thực phẩm này thường giàu dưỡng chất thiết yếu và ít chất béo không lành mạnh. Đón nhận cách ăn uống lấy thực vật làm trung tâm không chỉ hỗ trợ sức khỏe cá nhân mà còn phù hợp với các nỗ lực bền vững toàn cầu, tăng cường sức sống và mức năng lượng cho mọi người."
        },
        {
          "text": "Recognizing the intrinsic value of all living beings is essential for fostering a compassionate world. This perspective encourages reflection on our interactions with nature and other creatures, promoting empathy and kindness. By cultivating a mindset of respect, we can appreciate the interconnectedness of life and acknowledge the importance of coexisting harmoniously with all beings. Such an approach inspires actions that contribute to a more peaceful and sustainable planet, ultimately benefiting both individuals and society as a whole.",
          "ans": "Respect for life",
          "vi": "Trân trọng giá trị của mọi sinh vật giúp xây dựng một thế giới giàu lòng trắc ẩn.",
          "why": "Từ khóa \"intrinsic value of all living beings\", \"respect\", \"coexisting harmoniously\" → \"Respect for life\".",
          "paraVi": "Nhận ra giá trị nội tại của mọi sinh vật là điều thiết yếu để nuôi dưỡng một thế giới giàu lòng trắc ẩn. Góc nhìn này khuyến khích ta suy ngẫm về cách tương tác với thiên nhiên và các sinh vật khác, thúc đẩy sự đồng cảm và lòng tốt. Bằng cách nuôi dưỡng một tư duy tôn trọng, ta có thể trân trọng sự gắn kết của sự sống và thừa nhận tầm quan trọng của việc chung sống hài hòa với muôn loài. Cách tiếp cận như vậy truyền cảm hứng cho những hành động góp phần tạo nên một hành tinh hòa bình và bền vững hơn, cuối cùng mang lại lợi ích cho cả cá nhân lẫn toàn xã hội."
        }
      ]
    }
  },
  {
    "id": "Đề 16",
    "p1": {
      "title": "Choose one word from the list for each gap. (Email to Sally)",
      "sample": "Dear Sally, I am very happy (example) today because my family is coming.",
      "gaps": [
        {
          "pre": "Tomorrow, I have to go to the main train",
          "ans": "station",
          "opts": ["stop", "station", "center"],
          "post": "to meet my cousin.",
          "vi": "Ngày mai, tôi phải ra ga tàu chính để đón em họ.",
          "why": "\"train station\" = nhà ga tàu (cụm cố định); \"the main train station\" = ga tàu chính."
        },
        {
          "pre": "Luckily, one of the bus",
          "ans": "stops",
          "opts": ["stops", "parks", "stop"],
          "post": "is very close to my house.",
          "vi": "May mắn là một trong các trạm xe buýt ở rất gần nhà tôi.",
          "why": "\"one of the + danh từ SỐ NHIỀU\" → \"bus stops\", KHÔNG phải \"stop\". Danh sách trong đề: stops / parks / stop — bẫy là \"stop\" số ít."
        },
        {
          "pre": "To help my cousin recognize my place, I told him that my house is painted",
          "ans": "green",
          "opts": ["green", "hungry", "late"],
          "post": "and stands out from all the others.",
          "vi": "Để em họ nhận ra nhà, tôi bảo nhà tôi sơn màu xanh lá, nổi bật hẳn so với các nhà khác.",
          "why": "\"painted + màu\" = được sơn màu gì. Một màu dễ thấy giúp ngôi nhà \"stands out from all the others\"."
        },
        {
          "pre": "This evening I'll make some eggs for",
          "ans": "dinner",
          "opts": ["kitchen", "dinner", "table"],
          "post": "because it's quick and simple.",
          "vi": "Tối nay tôi sẽ làm vài món trứng cho bữa tối vì nhanh và đơn giản.",
          "why": "\"This evening\" → bữa tối = \"dinner\" (make something for dinner)."
        },
        {
          "pre": "After that, we can relax and watch some",
          "ans": "films",
          "opts": ["books", "radios", "films"],
          "post": "together on TV.",
          "vi": "Sau đó, chúng tôi có thể thư giãn và xem vài bộ phim cùng nhau trên TV.",
          "why": "\"watch films on TV\" = xem phim trên TV. \"some + danh từ số nhiều\" → \"films\"."
        }
      ]
    },
    "p2": {
      "title": "Preparing to write about a place — Put the sentences in the right order.",
      "sample": "0. Writing an article about a foreign country can be a difficult task.",
      "correct": [
        "Before writing, it is important to research the place carefully.",
        "To prepare well, you need to learn about the people and the history of the place.",
        "Comparing that place with your own country can be very useful.",
        "This comparison will help you develop a deeper understanding and write more effectively.",
        "Because of this, even if you may not be able to visit the place, your writing will still look like a real experience."
      ],
      "ex": [
        {
          "vi": "Trước khi viết, cần tìm hiểu kỹ về địa điểm đó.",
          "why": "\"Before writing\" nối thẳng với câu 0 \"Writing an article…\" → bước đầu tiên: tìm hiểu (research)."
        },
        {
          "vi": "Để chuẩn bị tốt, bạn cần tìm hiểu về con người và lịch sử của nơi đó.",
          "why": "\"To prepare well\" nói cụ thể việc research ở câu 1: tìm hiểu con người và lịch sử."
        },
        {
          "vi": "So sánh nơi đó với đất nước của bạn có thể rất hữu ích.",
          "why": "\"that place\" trỏ về \"the place\" vừa nhắc → bước tiếp theo sau khi tìm hiểu: so sánh."
        },
        {
          "vi": "Việc so sánh này giúp bạn hiểu sâu hơn và viết hiệu quả hơn.",
          "why": "\"This comparison\" trỏ về \"Comparing…\" ở câu 3 → luôn đứng ngay sau nó."
        },
        {
          "vi": "Nhờ vậy, dù có thể không đến được nơi đó, bài viết của bạn vẫn như một trải nghiệm thật.",
          "why": "\"Because of this\" = nhờ TẤT CẢ các bước trên (tìm hiểu + so sánh) → kết quả cuối cùng → câu cuối. BẪY: đừng đặt ngay sau câu 2. Mẹo nhớ: Before → people & history → compare → understanding → result."
        }
      ]
    },
    "p3": {
      "title": "A famous singer — Put the sentences in the right order.",
      "sample": "0. Michael Jackman is a famous stage singer and performer.",
      "correct": [
        "Before becoming famous at such a young age, he studied art and music at high school.",
        "During his education, he learned to be creative and practice singing on the stage.",
        "In his performances, he often wears bright clothes and paints his face.",
        "His strange ways of dressing and his songs make him stand out and attract attention.",
        "Because of this, many people follow him on social media, and this has helped him become a well-known singer."
      ],
      "ex": [
        {
          "vi": "Trước khi nổi tiếng từ khi còn rất trẻ, anh học mỹ thuật và âm nhạc ở trường cấp ba.",
          "why": "\"Before becoming famous\" → mốc thời gian sớm nhất (thời đi học) → câu đầu."
        },
        {
          "vi": "Trong thời gian học, anh học cách sáng tạo và luyện hát trên sân khấu.",
          "why": "\"During his education\" trỏ về việc học ở high school (câu 1)."
        },
        {
          "vi": "Khi biểu diễn, anh thường mặc quần áo sặc sỡ và vẽ mặt.",
          "why": "\"In his performances\" nối với \"singing on the stage\" (câu 2) → chuyển sang lúc biểu diễn."
        },
        {
          "vi": "Cách ăn mặc lạ và các bài hát giúp anh nổi bật và thu hút sự chú ý.",
          "why": "\"His strange ways of dressing\" tóm lại \"bright clothes and paints his face\" (câu 3)."
        },
        {
          "vi": "Nhờ vậy, nhiều người theo dõi anh trên mạng xã hội, giúp anh trở thành ca sĩ nổi tiếng.",
          "why": "\"Because of this\" trỏ về việc \"stand out and attract attention\" (câu 4) → kết quả: nổi tiếng → câu cuối."
        }
      ]
    },
    "p4match": {
      "intro": "Four people respond in the comments section of an online magazine article about Music Festivals. Read the texts and then answer the questions below. (A = Nadia, B = Cora, C = Alek, D = Farhan)",
      "people": {
        "A": "Nadia: I went to the music festival expecting great things, but the first few days were a real washout—it rained heavily, turning the whole site into a muddy area, and moving around was next to impossible. Despite that, every cloud has a silver lining: by the final day the skies cleared, the crowd's energy rose, making the experience enjoyable. Overall, the rough start was forgotten, and I'm really pleased I stuck it out instead of leaving early.",
        "B": "Cora: I've been to this festival several times before, so I had high expectations this year. Unfortunately, the whole thing felt quite disappointing overall. The organization was poor, the schedule kept changing without warning, and it lacked the energy and excitement I usually love about live music events. I'm not sure I'll bother coming back next time—it just didn't feel worth the time and money anymore.",
        "C": "Alek: I'm not usually a big fan of outdoor festivals because of the crowds, but I went anyway because some of my favorite bands were playing. The music was brilliant from beginning to end—full of energy and really well performed. However, the ticket fee felt ridiculously steep, especially with the extra costs for food and drinks. If they don't bring the prices down to a more reasonable level, fewer fans like me will bother showing up.",
        "D": "Farhan: As one of the performers at the festival, I had a great time catching up with some old bandmates I hadn't seen in years—it was really nice to share the stage with them again and play together. That said, the venue choice was a letdown; it was quite remote, the roads were bad, and getting there with equipment took forever. Despite the good vibes from the music, I really hope they pick a more accessible spot next year."
      },
      "questions": [
        {
          "q": "Who enjoyed the final day?",
          "ans": "A",
          "vi": "Ai thích ngày cuối cùng?",
          "why": "Nadia (A): \"by the final day the skies cleared, the crowd's energy rose, making the experience enjoyable\"."
        },
        {
          "q": "Who liked the music of the event?",
          "ans": "C",
          "vi": "Ai thích âm nhạc của sự kiện?",
          "why": "Alek (C): \"The music was brilliant from beginning to end\". BẪY: Farhan (D) cũng nhắc \"good vibes from the music\" nhưng ý chính của D là gặp bạn cũ và chê địa điểm."
        },
        {
          "q": "Who liked meeting old friends?",
          "ans": "D",
          "vi": "Ai thích gặp lại bạn cũ?",
          "why": "Farhan (D): \"catching up with some old bandmates I hadn't seen in years\"."
        },
        {
          "q": "Who was disappointed about the weather?",
          "ans": "A",
          "vi": "Ai thất vọng về thời tiết?",
          "why": "Nadia (A): \"the first few days were a real washout\", \"it rained heavily\"."
        },
        {
          "q": "Who thought the fee was expensive?",
          "ans": "C",
          "vi": "Ai cho rằng phí vé đắt?",
          "why": "Alek (C): \"the ticket fee felt ridiculously steep\" (steep = đắt cắt cổ)."
        },
        {
          "q": "Who didn't like the location?",
          "ans": "D",
          "vi": "Ai không thích địa điểm tổ chức?",
          "why": "Farhan (D): \"the venue choice was a letdown\", \"it was quite remote\"."
        },
        {
          "q": "Who is not impressed by the event overall?",
          "ans": "B",
          "vi": "Ai nhìn chung không ấn tượng với sự kiện?",
          "why": "Cora (B): \"the whole thing felt quite disappointing overall\"."
        }
      ],
      "peopleVi": {
        "A": "Nadia: Tôi đến lễ hội âm nhạc với kỳ vọng lớn, nhưng mấy ngày đầu thật sự hỏng bét — mưa rất to, biến cả khu vực thành bãi bùn, gần như không thể đi lại. Dù vậy, trong cái rủi có cái may: đến ngày cuối trời quang, đám đông sôi động hẳn lên, khiến trải nghiệm trở nên thú vị. Nhìn chung, khởi đầu tệ hại đã bị quên đi, và tôi rất vui vì đã trụ lại thay vì về sớm.",
        "B": "Cora: Tôi đã đến lễ hội này vài lần nên năm nay kỳ vọng rất cao. Đáng tiếc, nhìn chung mọi thứ khá đáng thất vọng. Khâu tổ chức kém, lịch trình liên tục thay đổi mà không báo trước, và thiếu hẳn năng lượng, sự sôi động mà tôi thường yêu thích ở các buổi nhạc sống. Tôi không chắc lần sau sẽ quay lại — nó không còn đáng thời gian và tiền bạc nữa.",
        "C": "Alek: Tôi vốn không mê lễ hội ngoài trời vì đông người, nhưng vẫn đi vì vài ban nhạc tôi yêu thích biểu diễn. Âm nhạc tuyệt vời từ đầu đến cuối — đầy năng lượng và trình diễn rất tốt. Tuy nhiên, giá vé đắt một cách vô lý, chưa kể thêm tiền đồ ăn và đồ uống. Nếu họ không giảm giá xuống mức hợp lý hơn, sẽ ngày càng ít người hâm mộ như tôi muốn đến.",
        "D": "Farhan: Là một trong những nghệ sĩ biểu diễn tại lễ hội, tôi đã có khoảng thời gian tuyệt vời gặp lại những người bạn cùng ban nhạc cũ đã nhiều năm không gặp — thật vui khi lại được đứng chung sân khấu và chơi nhạc cùng họ. Dù vậy, địa điểm tổ chức thật đáng thất vọng; nó khá xa xôi, đường sá tệ, và chở thiết bị đến đó mất cả buổi. Dù âm nhạc mang lại không khí tốt, tôi thật sự mong năm sau họ chọn một nơi dễ đến hơn."
      }
    },
    "p4head": {
      "title": "Mountain Summits — Choose a heading for each paragraph.",
      "note": "Có 8 tiêu đề cho 7 đoạn (1 tiêu đề thừa).",
      "headings": [
        "A disturbing revelation",
        "An intimate relationship",
        "The history of mountain rescue teams",
        "A unique sense of achievement",
        "A wrong priority",
        "Publicising one's achievements",
        "A new focus on sustainability",
        "Our changing perceptions toward mountains"
      ],
      "paras": [
        {
          "text": "Historical accounts often suggest that early nineteenth-century society viewed mountain climbing with indifference, if not outright aversion. It was only in subsequent decades that mountaineering emerged as a widely celebrated pastime. However, historical evidence indicates that humanity has long held a deep fascination with elevated landscapes. What has fundamentally transformed over time is our underlying motivation: whereas earlier explorers were driven by geographic curiosity and a desire to navigate uncharted terrain, modern climbers are primarily captivated by the ambition of standing upon the summit to behold awe-inspiring vistas.",
          "ans": "Our changing perceptions toward mountains",
          "vi": "Con người luôn mê núi cao, nhưng động cơ đã đổi: xưa leo vì tò mò khám phá, nay leo để đứng trên đỉnh ngắm cảnh.",
          "why": "Từ khóa \"What has fundamentally transformed over time\", \"whereas earlier explorers… modern climbers…\" → cách nhìn/động cơ với núi THAY ĐỔI theo thời gian → \"Our changing perceptions toward mountains\".",
          "paraVi": "Các ghi chép lịch sử thường cho rằng xã hội đầu thế kỷ 19 nhìn việc leo núi với sự thờ ơ, nếu không muốn nói là ác cảm. Chỉ trong những thập kỷ sau đó, leo núi mới trở thành một thú vui được tôn vinh rộng rãi. Tuy nhiên, bằng chứng lịch sử cho thấy loài người từ lâu đã có niềm say mê sâu sắc với những vùng đất cao. Điều đã thay đổi tận gốc theo thời gian là động cơ bên trong: trong khi các nhà thám hiểm trước đây được thúc đẩy bởi sự tò mò địa lý và mong muốn đi qua những vùng đất chưa được khám phá, người leo núi hiện đại chủ yếu bị cuốn hút bởi khát vọng đứng trên đỉnh để chiêm ngưỡng những khung cảnh hùng vĩ."
        },
        {
          "text": "Conquering a formidable peak undoubtedly triggers an intense adrenaline surge comparable to that of high-risk extreme sports. Yet, the psychological impact extends well beyond a fleeting chemical high. Due to the monumental scale and grandeur of high altitudes, the ascent frequently serves as a potent metaphor for personal triumph, leaving climbers with a profound sense of enlightenment. This emotional state can prove remarkably compelling—and even addictive—as individuals subconsciously feel compelled to pursue ever-higher summits in search of that unique feeling.",
          "ans": "A unique sense of achievement",
          "vi": "Chinh phục đỉnh núi mang lại adrenaline và cảm giác chiến thắng bản thân sâu sắc, đến mức gây nghiện.",
          "why": "Từ khóa \"personal triumph\", \"profound sense of enlightenment\", \"in search of that unique feeling\" → cảm giác chinh phục ĐẶC BIỆT → \"A unique sense of achievement\".",
          "paraVi": "Chinh phục một đỉnh núi hiểm trở chắc chắn tạo ra một cơn dâng trào adrenaline mãnh liệt, tương tự như các môn thể thao mạo hiểm. Tuy vậy, tác động tâm lý còn vượt xa một cơn hưng phấn hóa học thoáng qua. Do quy mô đồ sộ và sự hùng vĩ của độ cao, việc leo lên đỉnh thường trở thành một ẩn dụ mạnh mẽ cho chiến thắng bản thân, để lại cho người leo núi cảm giác giác ngộ sâu sắc. Trạng thái cảm xúc này có sức cuốn hút đáng kể — thậm chí gây nghiện — khiến người ta vô thức muốn chinh phục những đỉnh núi ngày càng cao hơn để tìm lại cảm giác độc nhất ấy."
        },
        {
          "text": "The impulse to record and share the moment of reaching a summit is by no means a contemporary phenomenon. Decades before the advent of digital communication, adventurers meticulously documented their achievements through journals, sketches, and oral accounts delivered to eager audiences back home. In the modern era, however, this impulse has been amplified by digital platforms. Reaching the top is now instantly immortalised through photographs and selfies, rapidly uploaded for global audiences to validate the climber's physical accomplishment.",
          "ans": "Publicising one's achievements",
          "vi": "Ghi lại và chia sẻ khoảnh khắc lên đỉnh có từ lâu (nhật ký, ký họa), nay được khuếch đại bởi ảnh selfie đăng mạng.",
          "why": "Từ khóa \"record and share the moment\", \"documented their achievements\", \"uploaded for global audiences\" → CÔNG KHAI thành tích → \"Publicising one's achievements\".",
          "paraVi": "Nhu cầu ghi lại và chia sẻ khoảnh khắc lên tới đỉnh hoàn toàn không phải là hiện tượng mới. Nhiều thập kỷ trước khi có truyền thông số, các nhà thám hiểm đã tỉ mỉ ghi lại thành tích của mình qua nhật ký, ký họa và những câu chuyện kể cho khán giả háo hức ở quê nhà. Tuy nhiên, trong thời hiện đại, nhu cầu này được khuếch đại bởi các nền tảng số. Việc lên tới đỉnh giờ đây được lưu giữ ngay lập tức qua ảnh chụp và ảnh selfie, nhanh chóng được đăng tải để khán giả toàn cầu công nhận thành tích thể chất của người leo núi."
        },
        {
          "text": "In recent years, a growing number of seasoned mountaineers have begun to question whether this overwhelming obsession with the summit is fundamentally misplaced. The most breathtaking perspectives are frequently encountered along the ascent rather than at the absolute peak. Furthermore, the relentless push toward the top demands extreme physical stamina, effectively excluding less conditioned enthusiasts and causing many to overlook the rich biodiversity and natural beauty present at lower elevations.",
          "ans": "A wrong priority",
          "vi": "Nhiều người leo núi lâu năm cho rằng ám ảnh lên đỉnh là sai chỗ: cảnh đẹp nhất nằm trên đường đi, và chỉ nhắm tới đỉnh khiến người ta bỏ lỡ thiên nhiên ở độ cao thấp.",
          "why": "Từ khóa \"obsession with the summit is fundamentally misplaced\" (misplaced = đặt sai chỗ) → ƯU TIÊN SAI → \"A wrong priority\".",
          "paraVi": "Những năm gần đây, ngày càng nhiều người leo núi dày dạn kinh nghiệm bắt đầu đặt câu hỏi liệu nỗi ám ảnh quá mức với việc lên đỉnh có phải là sai lầm về căn bản hay không. Những góc nhìn ngoạn mục nhất thường xuất hiện trên đường leo chứ không phải ở chính đỉnh núi. Hơn nữa, việc dốc sức không ngừng để lên đỉnh đòi hỏi thể lực cực cao, trên thực tế loại bỏ những người yêu núi có thể lực kém hơn và khiến nhiều người bỏ qua sự đa dạng sinh học phong phú cùng vẻ đẹp thiên nhiên ở những độ cao thấp hơn."
        },
        {
          "text": "A striking photograph captured on Mount Everest in 2020, depicting a dense queue of climbers standing shoulder-to-shoulder on a narrow ridge, sent shockwaves through the global community. The image laid bare the stark reality of severe overcrowding during brief windows of fair weather. It transformed public perception of Everest from that of a pristine, dangerous frontier into a chaotic venue characterized by intense rivalry, environmental degradation, and severe safety hazards caused by human congestion.",
          "ans": "A disturbing revelation",
          "vi": "Bức ảnh năm 2020 chụp hàng dài người leo Everest chen chúc đã gây chấn động, phơi bày cảnh quá tải, cạnh tranh và nguy hiểm.",
          "why": "Từ khóa \"sent shockwaves\", \"laid bare the stark reality\" (laid bare = phơi bày = revelation; gây sốc = disturbing) → \"A disturbing revelation\". BẪY: \"transformed public perception\" gợi \"Our changing perceptions\", nhưng ý chính là bức ảnh PHƠI BÀY một sự thật đáng sợ.",
          "paraVi": "Một bức ảnh gây ấn tượng mạnh chụp trên đỉnh Everest năm 2020, khắc họa một hàng dài người leo núi đứng sát vai nhau trên một sống núi hẹp, đã gây chấn động cộng đồng toàn cầu. Bức ảnh phơi bày thực tế phũ phàng về tình trạng quá tải nghiêm trọng trong những khoảng thời tiết tốt ngắn ngủi. Nó đã thay đổi cách công chúng nhìn nhận Everest, từ một vùng biên cương hoang sơ, nguy hiểm thành một địa điểm hỗn loạn với sự cạnh tranh gay gắt, môi trường xuống cấp và những mối nguy an toàn nghiêm trọng do sự chen chúc của con người."
        },
        {
          "text": "While the viral image led some critics to declare that high-altitude climbing had lost its romantic appeal, the fault lies not with the activity itself, but with human behavior. To preserve these iconic natural monuments, the global tourism industry and individual adventurers must critically re-evaluate their habits. Adopting a more mindful, eco-conscious approach to expedition planning is imperative if we are to ensure that future generations can encounter these majestic heights without destroying their fragile ecosystems.",
          "ans": "A new focus on sustainability",
          "vi": "Lỗi không nằm ở leo núi mà ở hành vi con người; cần lên kế hoạch thân thiện với môi trường để bảo tồn núi cho thế hệ sau.",
          "why": "Từ khóa \"preserve\", \"eco-conscious approach\", \"future generations\", \"without destroying their fragile ecosystems\" → BỀN VỮNG → \"A new focus on sustainability\". BẪY: câu đầu nhắc lại \"the viral image\" của đoạn 5, nhưng sau \"the fault lies… with human behavior\" đoạn chuyển sang việc phải làm gì.",
          "paraVi": "Dù bức ảnh lan truyền khiến một số nhà phê bình tuyên bố rằng leo núi độ cao đã mất đi sức hấp dẫn lãng mạn, lỗi không nằm ở bản thân hoạt động này mà ở hành vi của con người. Để bảo tồn những kỳ quan thiên nhiên mang tính biểu tượng này, ngành du lịch toàn cầu và từng nhà thám hiểm phải nghiêm túc đánh giá lại thói quen của mình. Áp dụng cách tiếp cận có ý thức hơn, thân thiện với môi trường trong việc lên kế hoạch thám hiểm là điều bắt buộc nếu chúng ta muốn các thế hệ tương lai vẫn được chiêm ngưỡng những đỉnh cao hùng vĩ này mà không phá hủy hệ sinh thái mong manh của chúng."
        },
        {
          "text": "Rather than treating mountains as formidable obstacles to be conquered or trophies to be claimed, a more harmonious approach lies in viewing them as enduring partners. This perspective was beautifully captured in Nan Shepherd's 1940 classic, The Living Mountain. Describing her lifelong journeys through the Scottish Highlands near her family home, Shepherd walked without rigid itineraries or the desire to claim victory over nature. Instead, she treated every ascent as a quiet, respectful visit to a cherished old friend.",
          "ans": "An intimate relationship",
          "vi": "Thay vì coi núi là chướng ngại để chinh phục, hãy coi núi là bạn đồng hành, như Nan Shepherd trong cuốn The Living Mountain (1940).",
          "why": "Từ khóa \"viewing them as enduring partners\", \"a cherished old friend\" → MỐI QUAN HỆ GẦN GŨI → \"An intimate relationship\". BẪY: \"trophies to be claimed\" gợi thành tích, nhưng nằm sau \"Rather than\" — là điều tác giả bác bỏ.",
          "paraVi": "Thay vì coi những ngọn núi là chướng ngại vật đáng gờm cần chinh phục hay chiến lợi phẩm cần giành lấy, một cách tiếp cận hài hòa hơn là xem chúng như những người bạn đồng hành lâu bền. Góc nhìn này được thể hiện tuyệt đẹp trong tác phẩm kinh điển năm 1940 của Nan Shepherd, The Living Mountain. Khi mô tả những chuyến đi suốt đời qua vùng Cao nguyên Scotland gần nhà, Shepherd đã đi bộ mà không có lịch trình cứng nhắc hay mong muốn chiến thắng thiên nhiên. Thay vào đó, bà xem mỗi lần leo núi là một chuyến thăm lặng lẽ, đầy trân trọng tới một người bạn cũ thân thương."
        }
      ]
    }
  },
  {
    "id": "Đề 17",
    "p1": {
      "title": "Choose one word from the list for each gap. (Email to Victor)",
      "sample": "Dear Victor, It is important to stay active (example) every single day.",
      "gaps": [
        {
          "pre": "In the",
          "ans": "morning",
          "opts": ["morning", "office", "tomorrow"],
          "post": ", I cycle to work instead of driving.",
          "vi": "Vào buổi sáng, tôi đạp xe đi làm thay vì lái xe.",
          "why": "\"in the morning\" là cụm cố định chỉ thời gian = vào buổi sáng. (in the morning/afternoon/evening nhưng AT night.)"
        },
        {
          "pre": "Luckily, my",
          "ans": "friends",
          "opts": ["friend", "friends", "bikes"],
          "post": "cycle to work with me.",
          "vi": "May mắn là bạn bè tôi đạp xe đi làm cùng tôi.",
          "why": "Động từ \"cycle\" KHÔNG có -s → chủ ngữ phải SỐ NHIỀU → \"friends\". BẪY: \"colleague\" số ít sẽ cần \"cycles\"."
        },
        {
          "pre": "Therefore, I can",
          "ans": "leave",
          "opts": ["ride", "drive", "leave"],
          "post": "my car at home and save money on petrol.",
          "vi": "Vì vậy, tôi có thể để xe hơi ở nhà và tiết kiệm tiền xăng.",
          "why": "\"leave + đồ vật + nơi chốn\" = để lại vật gì ở đâu. Đạp xe nên để xe hơi ở nhà."
        },
        {
          "pre": "I always feel",
          "ans": "good",
          "opts": ["good", "tired", "badly"],
          "post": "and full of energy after cycling.",
          "vi": "Tôi luôn thấy khỏe khoắn và tràn đầy năng lượng sau khi đạp xe.",
          "why": "\"feel good\" = thấy sảng khoái, dễ chịu — cụm tự nhiên nhất sau khi vận động. (\"feel well\" = không ốm, ít dùng ở đây.)"
        },
        {
          "pre": "When I arrive, I drink some water and eat healthy",
          "ans": "food",
          "opts": ["lunch", "food", "drinks"],
          "post": "for breakfast.",
          "vi": "Khi đến nơi, tôi uống nước và ăn đồ ăn lành mạnh cho bữa sáng.",
          "why": "\"healthy food\" = thức ăn lành mạnh; tính từ \"healthy\" cần danh từ \"food\" đi sau."
        }
      ]
    },
    "p2": {
      "title": "Family sport day — Put the sentences in the right order.",
      "sample": "0. This is what happened during the weekend race and games.",
      "correct": [
        "It started early on Saturday morning with a ten-kilometer race for adults.",
        "Sixty men and women ran in this, and Ms Kamur won with a very fast time.",
        "After receiving the prize, the children's activities and competitions began.",
        "These activities included football, jumping, and swimming, and they had lots of fun.",
        "They were all very hungry after all these, so they enjoyed tasty food and drinks with their parents."
      ],
      "ex": [
        {
          "vi": "Nó bắt đầu vào sáng sớm thứ Bảy với cuộc đua mười cây số dành cho người lớn.",
          "why": "Mốc thời gian đầu tiên: \"started early on Saturday morning\" — nối tiếp câu 0."
        },
        {
          "vi": "Sáu mươi người tham gia chạy, và cô Kamur thắng với thành tích rất nhanh.",
          "why": "\"ran in this\" trỏ về \"a ten-kilometer race\" câu trước → ai chạy và ai thắng."
        },
        {
          "vi": "Sau khi nhận giải, các hoạt động và cuộc thi cho trẻ em bắt đầu.",
          "why": "\"After receiving the prize\" trỏ về việc cô Kamur nhận giải → chuyển sang phần trẻ em."
        },
        {
          "vi": "Các hoạt động này gồm bóng đá, nhảy và bơi, và chúng rất vui.",
          "why": "\"These activities\" trỏ về \"the children's activities\" câu trước → liệt kê chi tiết."
        },
        {
          "vi": "Sau tất cả những hoạt động này, mọi người đều rất đói, nên họ thưởng thức đồ ăn ngon và nước uống cùng bố mẹ.",
          "why": "\"after all these\" tổng kết các hoạt động vừa nêu → kết thúc bằng ăn uống."
        }
      ]
    },
    "p3": {
      "title": "The development of films in 1985 — Put the sentences in the right order.",
      "sample": "0. Here are some ideas to help you talk about making films.",
      "correct": [
        "The films in that period were different from the films of today.",
        "This is because they were black and white, and there was no sound.",
        "In addition to these technical limitations, film producers also had a very low budget.",
        "This lack of money mostly affected actors, and they didn't earn much.",
        "Things have changed over time, and some of them have earned millions of dollars after appearing in films."
      ],
      "ex": [
        {
          "vi": "Phim ở thời kỳ đó khác với phim ngày nay.",
          "why": "Câu mở đầu giới thiệu chủ đề: phim thời xưa khác phim nay — nối tiếp câu 0."
        },
        {
          "vi": "Đó là vì chúng đen trắng và không có âm thanh.",
          "why": "\"This is because\" giải thích lý do vì sao phim xưa khác (câu trước)."
        },
        {
          "vi": "Ngoài những hạn chế kỹ thuật này, các nhà sản xuất phim còn có ngân sách rất thấp.",
          "why": "\"these technical limitations\" trỏ về việc đen trắng/không tiếng ở câu trước → thêm hạn chế về tiền."
        },
        {
          "vi": "Việc thiếu tiền này ảnh hưởng chủ yếu đến diễn viên, và họ kiếm được không nhiều.",
          "why": "\"This lack of money\" trỏ về ngân sách thấp câu trước → hệ quả lên diễn viên."
        },
        {
          "vi": "Mọi thứ đã thay đổi theo thời gian, và một số người đã kiếm hàng triệu đô sau khi đóng phim.",
          "why": "\"Things have changed over time\" tương phản với quá khứ 'kiếm ít' → kết thúc bằng hiện tại."
        }
      ]
    },
    "p4match": {
      "intro": "Four people respond to the request from the neighborhood leader for their childhood activities. Read their answers and answer the questions below.",
      "people": {
        "A": "When I was young, I spent countless hours playing simple board games with friends – the rules were easy and accessible for everyone. Now, to limit my two boys' screen time, I play computer games with them. Although my boys sometimes prefer solo play on tablets, we always laugh together during family game nights and we all enjoy this time. Today's games are far more complex with many rules and strategies, but the effort is worth it for bonding time.",
        "B": "As a child, I loved playing outdoors with friends – running in fields, jumping rope, kicking a football, or just lying on the grass making funny faces. Even on rainy days we'd sometimes play hide-and-seek indoors, but nothing beats fresh air. Those outdoor days built my love for team sports, which I still follow on TV. Those carefree moments shaped my need to always be around people; I still find it hard to stay home alone for long. Nowadays, I sometimes join my nephews for video games when the weather is bad, as it keeps us connected.",
        "C": "As a child, I couldn't move around much, so I was captivated by books and spent hours lost in library stories that sparked my imagination. These days I rarely read printed books – instead I enjoy modern interactive games with colorful graphics. They help me relax and let me socialise online with others. I even draw digital art in some games now.",
        "D": "When I was young, I absolutely loved outdoor activities and felt sad whenever I couldn't go outside. On gloomy or rainy days, which happened quite often, I would sit by the window staring outside, hoping the rain would stop soon so I could run and play. There wasn't much indoors until my mother gave me art supplies. That's when I discovered a new passion: drawing and painting – I could spend hours imagining pictures on blank paper, especially when stuck inside. On sunny days I'd sometimes sketch outside with friends."
      },
      "questions": [
        {
          "q": "Who enjoyed playing with their friends as a child?",
          "ans": "B",
          "vi": "Ai thích chơi với bạn bè khi còn nhỏ?",
          "why": "Person B: \"As a child, I loved playing outdoors with friends\", \"shaped my need to always be around people\". BẪY: A cũng chơi \"board games with friends\" nhưng ý chính của A là chơi với con và game ngày nay phức tạp."
        },
        {
          "q": "Who enjoyed playing games with their children?",
          "ans": "A",
          "vi": "Ai thích chơi trò chơi cùng con cái?",
          "why": "Person A: \"I play computer games with them\", \"we always laugh together during family game nights\". BẪY: B chơi với \"my nephews\" (cháu), không phải con."
        },
        {
          "q": "Who thought traditional games were much simpler?",
          "ans": "A",
          "vi": "Ai cho rằng trò chơi truyền thống đơn giản hơn nhiều?",
          "why": "Person A: \"simple board games\", \"the rules were easy and accessible for everyone\", \"Today's games are far more complex\"."
        },
        {
          "q": "Who wished they could spend more time outdoors?",
          "ans": "D",
          "vi": "Ai ước được ở ngoài trời nhiều hơn?",
          "why": "Person D: \"felt sad whenever I couldn't go outside\", \"hoping the rain would stop soon so I could run and play\"."
        },
        {
          "q": "Who enjoyed playing modern games?",
          "ans": "C",
          "vi": "Ai thích chơi trò chơi hiện đại?",
          "why": "Person C: \"I enjoy modern interactive games with colorful graphics\"."
        },
        {
          "q": "Who enjoyed doing arts as a child?",
          "ans": "D",
          "vi": "Ai thích làm nghệ thuật khi còn nhỏ?",
          "why": "Person D: \"my mother gave me art supplies\", \"drawing and painting\". BẪY: C cũng vẽ (\"draw digital art\") nhưng là \"now\" — câu hỏi hỏi \"as a child\"."
        },
        {
          "q": "Who preferred reading books as a child?",
          "ans": "C",
          "vi": "Ai thích đọc sách khi còn nhỏ?",
          "why": "Person C: \"I was captivated by books and spent hours lost in library stories\"."
        }
      ],
      "peopleVi": {
        "A": "Hồi nhỏ, tôi dành vô số giờ chơi các trò cờ bàn đơn giản với bạn bè — luật dễ hiểu và ai cũng chơi được. Giờ đây, để hạn chế thời gian dùng màn hình của hai cậu con trai, tôi chơi game máy tính cùng chúng. Dù đôi khi các con thích chơi một mình trên máy tính bảng, chúng tôi luôn cười đùa cùng nhau trong những buổi tối chơi game gia đình và ai cũng thích khoảng thời gian này. Trò chơi ngày nay phức tạp hơn nhiều với vô số luật và chiến thuật, nhưng công sức bỏ ra là xứng đáng để gắn kết.",
        "B": "Hồi nhỏ, tôi rất thích chơi ngoài trời với bạn bè — chạy trên cánh đồng, nhảy dây, đá bóng, hay chỉ nằm trên cỏ làm mặt hề. Ngay cả những ngày mưa chúng tôi đôi khi chơi trốn tìm trong nhà, nhưng không gì bằng không khí trong lành. Những ngày ngoài trời ấy hình thành tình yêu của tôi với các môn thể thao đồng đội, mà tôi vẫn theo dõi trên TV. Những khoảnh khắc vô tư ấy khiến tôi luôn cần có người xung quanh; tôi vẫn thấy khó ở nhà một mình lâu. Giờ đây, đôi khi tôi chơi điện tử với các cháu khi trời xấu, vì nó giúp chúng tôi gắn kết.",
        "C": "Hồi nhỏ, tôi không thể đi lại nhiều, nên tôi bị cuốn hút bởi sách và dành hàng giờ đắm chìm trong những câu chuyện ở thư viện, khơi gợi trí tưởng tượng của tôi. Bây giờ tôi hiếm khi đọc sách in — thay vào đó tôi thích các trò chơi tương tác hiện đại với đồ họa đầy màu sắc. Chúng giúp tôi thư giãn và cho phép tôi giao lưu trực tuyến với người khác. Giờ tôi còn vẽ tranh kỹ thuật số trong một số trò chơi.",
        "D": "Hồi nhỏ, tôi cực kỳ thích các hoạt động ngoài trời và buồn mỗi khi không được ra ngoài. Vào những ngày u ám hay mưa, vốn khá thường xuyên, tôi ngồi bên cửa sổ nhìn ra ngoài, mong mưa sớm tạnh để được chạy nhảy vui chơi. Trong nhà chẳng có gì nhiều để làm cho đến khi mẹ cho tôi bộ đồ vẽ. Đó là lúc tôi khám phá niềm đam mê mới: vẽ và tô màu — tôi có thể dành hàng giờ tưởng tượng những bức tranh trên giấy trắng, nhất là khi bị kẹt trong nhà. Những ngày nắng, đôi khi tôi ra ngoài phác họa cùng bạn bè."
      }
    },
    "p4head": {
      "title": "The arrival of the four-day working week — Choose a heading for each paragraph.",
      "note": "Có 8 tiêu đề cho 7 đoạn (1 tiêu đề thừa).",
      "headings": [
        "Benefits of employees",
        "Negative effects on productivity",
        "Unforeseen challenges for employees",
        "A way of life now out-of-date",
        "Unfair plan for some people",
        "Alternative solutions worth considering",
        "Difficult to give up old habits",
        "Undesirable financial consequences"
      ],
      "paras": [
        {
          "text": "The standard five-day working pattern was famously established by Henry Ford more than a century ago. While it represented a major breakthrough for industrial labor at the time, workplace technology and office culture have evolved beyond recognition in the modern era. As a result, a growing number of economists and business leaders now argue that this rigid schedule is ill-suited to modern professional life and that the traditional weekly structure requires a fundamental redesign.",
          "ans": "A way of life now out-of-date",
          "vi": "Lịch làm 5 ngày do Henry Ford đặt ra hơn 100 năm trước nay không còn hợp với đời sống công sở hiện đại.",
          "why": "Từ khóa \"more than a century ago\", \"ill-suited to modern professional life\", \"requires a fundamental redesign\" → cách làm việc cũ đã LỖI THỜI → \"A way of life now out-of-date\".",
          "paraVi": "Lịch làm việc năm ngày tiêu chuẩn nổi tiếng do Henry Ford thiết lập từ hơn một thế kỷ trước. Dù khi đó nó là một bước đột phá lớn cho lao động công nghiệp, công nghệ nơi làm việc và văn hóa công sở đã thay đổi đến mức không thể nhận ra trong thời hiện đại. Vì thế, ngày càng nhiều nhà kinh tế và lãnh đạo doanh nghiệp cho rằng lịch làm việc cứng nhắc này không còn phù hợp với đời sống công việc hiện đại và cấu trúc tuần làm việc truyền thống cần được thiết kế lại từ gốc."
        },
        {
          "text": "Securing an additional day of rest each week offers clear personal advantages for staff, allowing them far greater flexibility to spend quality time with their families. Furthermore, this shift can play a meaningful role in narrowing gender gaps. Because women continue to carry a disproportionate share of domestic and childcare duties, a reduced working week provides them with much-needed room to balance professional commitments alongside household responsibilities.",
          "ans": "Benefits of employees",
          "vi": "Thêm một ngày nghỉ mỗi tuần giúp nhân viên có thời gian cho gia đình, và giúp phụ nữ cân bằng công việc với việc nhà.",
          "why": "Từ khóa \"clear personal advantages for staff\", \"far greater flexibility\", \"much-needed room to balance\" → LỢI ÍCH cho nhân viên → \"Benefits of employees\".",
          "paraVi": "Có thêm một ngày nghỉ mỗi tuần mang lại lợi ích cá nhân rõ ràng cho nhân viên, giúp họ linh hoạt hơn nhiều để dành thời gian chất lượng bên gia đình. Hơn nữa, sự thay đổi này có thể góp phần đáng kể vào việc thu hẹp khoảng cách giới. Vì phụ nữ vẫn đang gánh phần lớn hơn hẳn việc nhà và chăm con, tuần làm việc rút ngắn cho họ khoảng trống rất cần thiết để cân bằng giữa công việc và trách nhiệm gia đình."
        },
        {
          "text": "Reducing total operational time by twenty percent poses significant risks to business output and broader economic expansion. When overall productivity drops, corporate profitability inevitably suffers. A notable example occurred in Japan following labor reforms in 1988 that cut the working week from 46 to 30 hours: by 1996, national revenue figures had fallen by nearly twenty percent, illustrating the potential financial hazards that commercial enterprises face under reduced hours.",
          "ans": "Undesirable financial consequences",
          "vi": "Giảm 20% thời gian làm việc khiến lợi nhuận giảm; ví dụ Nhật Bản: doanh thu quốc gia giảm gần 20%.",
          "why": "Câu kết \"illustrating the potential financial hazards\" cùng \"profitability suffers\", \"revenue figures had fallen\" → HẬU QUẢ TÀI CHÍNH xấu → \"Undesirable financial consequences\". BẪY: \"productivity\" có nguyên văn trong đoạn nhưng chỉ là nguyên nhân; trọng tâm là tiền (profit, revenue) → \"Negative effects on productivity\" là tiêu đề thừa.",
          "paraVi": "Cắt giảm 20% tổng thời gian hoạt động gây ra rủi ro đáng kể cho sản lượng kinh doanh và tăng trưởng kinh tế nói chung. Khi năng suất chung giảm, lợi nhuận doanh nghiệp chắc chắn bị ảnh hưởng. Một ví dụ đáng chú ý xảy ra ở Nhật Bản sau cuộc cải cách lao động năm 1988 cắt tuần làm việc từ 46 xuống 30 giờ: đến năm 1996, doanh thu quốc gia đã giảm gần 20%, cho thấy những rủi ro tài chính tiềm ẩn mà các doanh nghiệp phải đối mặt khi giảm giờ làm."
        },
        {
          "text": "When working days are compressed, staff are forced to deliver the same overall workload within a significantly tighter timeframe. Although several organizations reported an initial surge in output during early pilot schemes, researchers noted that this boost stemmed largely from the temporary novelty of the arrangement. Over longer periods, the intense daily pressure frequently triggers heightened stress and exhaustion, sometimes forcing firms to dismiss staff who struggle to maintain the required pace.",
          "ans": "Unforeseen challenges for employees",
          "vi": "Dồn cùng khối lượng việc vào ít ngày hơn: lúc đầu năng suất tăng vì mới lạ, nhưng lâu dài nhân viên căng thẳng, kiệt sức, thậm chí bị sa thải.",
          "why": "\"initial surge… stemmed largely from the temporary novelty\" (ban đầu tưởng tốt) → \"Over longer periods… stress and exhaustion… dismiss staff\" → khó khăn KHÔNG LƯỜNG TRƯỚC, đổ lên NHÂN VIÊN → \"Unforeseen challenges for employees\".",
          "paraVi": "Khi số ngày làm việc bị rút gọn, nhân viên buộc phải hoàn thành cùng một khối lượng công việc trong khoảng thời gian ngắn hơn đáng kể. Dù một số tổ chức báo cáo sản lượng tăng vọt ban đầu trong các chương trình thử nghiệm sớm, các nhà nghiên cứu nhận thấy sự tăng này chủ yếu đến từ cảm giác mới lạ tạm thời của cách sắp xếp này. Về lâu dài, áp lực dồn dập hằng ngày thường gây ra căng thẳng và kiệt sức nghiêm trọng hơn, đôi khi buộc các công ty phải sa thải những nhân viên không theo kịp nhịp độ yêu cầu."
        },
        {
          "text": "Because most professionals have spent their entire careers adhering to a five-day routine, adjusting to extended weekends can prove surprisingly difficult. Psychological research into personal satisfaction reveals that baseline happiness levels remain relatively fixed over time, meaning that extra leisure hours do not automatically translate into greater personal fulfillment. In fact, without a structured routine, many individuals report feelings of aimlessness and dissatisfaction during their expanded downtime.",
          "ans": "Difficult to give up old habits",
          "vi": "Cả sự nghiệp đã quen lịch làm 5 ngày nên khó thích nghi với cuối tuần dài; thêm giờ rảnh không làm người ta hạnh phúc hơn.",
          "why": "Từ khóa \"spent their entire careers adhering to a five-day routine\" (thói quen cũ) + \"adjusting… can prove surprisingly difficult\" (khó thay đổi) → \"Difficult to give up old habits\".",
          "paraVi": "Vì hầu hết người đi làm đã gắn bó với lịch làm việc năm ngày suốt cả sự nghiệp, việc thích nghi với những kỳ cuối tuần dài hơn có thể khó khăn một cách bất ngờ. Nghiên cứu tâm lý học về sự hài lòng cá nhân cho thấy mức hạnh phúc nền tảng tương đối cố định theo thời gian, nghĩa là có thêm giờ rảnh không tự động mang lại cảm giác viên mãn hơn. Thực tế, khi không có một lịch sinh hoạt có cấu trúc, nhiều người cho biết họ cảm thấy vô định và không hài lòng trong khoảng thời gian rảnh kéo dài."
        },
        {
          "text": "A shortened working week cannot be applied equally across every sector of the economy. In education, for instance, classroom hours cannot simply be cut without compromising student learning. Similarly, emergency personnel, police forces, and healthcare workers must maintain continuous operational coverage regardless of the calendar, as public safety needs do not disappear. Applying a four-day model exclusively to office-based roles inevitably creates a sharp divide between different categories of workers.",
          "ans": "Unfair plan for some people",
          "vi": "Tuần làm 4 ngày không áp dụng được cho mọi ngành (giáo dục, cấp cứu, cảnh sát, y tế) → tạo chia rẽ giữa các nhóm người lao động.",
          "why": "Từ khóa \"cannot be applied equally\", \"exclusively to office-based roles\", \"a sharp divide between different categories of workers\" → KHÔNG CÔNG BẰNG với một số người → \"Unfair plan for some people\".",
          "paraVi": "Tuần làm việc rút ngắn không thể áp dụng như nhau cho mọi lĩnh vực của nền kinh tế. Chẳng hạn trong giáo dục, giờ học trên lớp không thể cắt giảm mà không ảnh hưởng đến việc học của học sinh. Tương tự, nhân viên cấp cứu, lực lượng cảnh sát và nhân viên y tế phải duy trì hoạt động liên tục bất kể ngày nào trong tuần, vì nhu cầu an toàn công cộng không biến mất. Chỉ áp dụng mô hình bốn ngày cho công việc văn phòng chắc chắn sẽ tạo ra sự chia rẽ rõ rệt giữa các nhóm người lao động khác nhau."
        },
        {
          "text": "Rather than enforcing a sweeping reduction in weekly working days, organizations could explore more flexible arrangements to improve employee well-being. Options such as expanded annual leave allowances or flexible \"holiday bank\" systems permit staff to take paid time off whenever personal needs arise. Such approaches offer meaningful rest without disrupting regular business operations or forcing a complete overhaul of the working week.",
          "ans": "Alternative solutions worth considering",
          "vi": "Thay vì cắt hẳn ngày làm, công ty có thể dùng cách linh hoạt hơn: tăng ngày phép năm, hệ thống \"holiday bank\".",
          "why": "Từ khóa \"Rather than…\", \"could explore more flexible arrangements\", \"Options such as…\", \"Such approaches\" → các GIẢI PHÁP THAY THẾ đáng cân nhắc → \"Alternative solutions worth considering\".",
          "paraVi": "Thay vì áp đặt việc cắt giảm hàng loạt số ngày làm việc mỗi tuần, các tổ chức có thể tìm đến những cách sắp xếp linh hoạt hơn để cải thiện sức khỏe tinh thần của nhân viên. Những lựa chọn như tăng số ngày phép năm hoặc hệ thống \"ngân hàng ngày nghỉ\" linh hoạt cho phép nhân viên nghỉ có lương bất cứ khi nào họ có nhu cầu cá nhân. Những cách này mang lại sự nghỉ ngơi thực sự mà không làm gián đoạn hoạt động kinh doanh thường ngày hay buộc phải thay đổi toàn bộ tuần làm việc."
        }
      ]
    }
  },
  {
    "id": "Đề 18",
    "p1": {
      "title": "Choose one word from the list for each gap. (Email to Mia)",
      "sample": "Hi Mia, How are you doing (example) these days?",
      "gaps": [
        {
          "pre": "I",
          "ans": "love",
          "opts": ["live", "hate", "love"],
          "post": "the new area where I live now because it's so peaceful.",
          "vi": "Tôi rất thích khu mới mình đang sống vì nó rất yên bình.",
          "why": "\"I love + danh từ\" = rất thích cái gì; lý do \"because it's so peaceful\" là cảm xúc tích cực."
        },
        {
          "pre": "I have a modern kitchen, but it's very",
          "ans": "small",
          "opts": ["small", "big", "quickly"],
          "post": "and lacks space.",
          "vi": "Tôi có căn bếp hiện đại, nhưng nó rất nhỏ và thiếu chỗ.",
          "why": "\"but\" đối lập với \"modern\"; \"lacks space\" (thiếu chỗ) → bếp \"small\"."
        },
        {
          "pre": "To earn a living, I work at a local",
          "ans": "shop",
          "opts": ["school", "shop", "bank"],
          "post": "and sell clothes.",
          "vi": "Để kiếm sống, tôi làm ở một cửa hàng địa phương và bán quần áo.",
          "why": "\"sell clothes\" → nơi làm là cửa hàng: \"a local shop\"."
        },
        {
          "pre": "Every day, I have the chance to talk to many",
          "ans": "people",
          "opts": ["person", "places", "people"],
          "post": "from different places.",
          "vi": "Mỗi ngày tôi có dịp nói chuyện với nhiều người từ khắp nơi.",
          "why": "\"talk to many + danh từ số nhiều\" → \"people\"; \"from different places\" chỉ người."
        },
        {
          "pre": "I am on holiday next week, so I am excited to",
          "ans": "visit",
          "opts": ["meet", "come", "visit"],
          "post": "you soon.",
          "vi": "Tuần sau tôi được nghỉ, nên tôi háo hức sẽ sớm đến thăm bạn.",
          "why": "Danh sách: meet / come / visit. \"come you\" SAI (come không có tân ngữ đi thẳng sau). \"on holiday\" = có thời gian rảnh để đi → \"visit you\" (đến thăm) hợp nhất."
        }
      ]
    },
    "p2": {
      "title": "Music show at the park — Put the sentences in the right order.",
      "sample": "0. Here are some directions and activities when visiting my place.",
      "correct": [
        "The local authority planned, sponsored, and paid for everything.",
        "Because of this, it was free and five thousand people attended it.",
        "Many of them arrived early and visited nearby shops while they were waiting for it to begin.",
        "The staff there had a busy day, but they were able to close early and watch the famous singer perform.",
        "He performed for two hours and everyone had great fun."
      ],
      "ex": [
        {
          "vi": "Chính quyền địa phương lên kế hoạch, tài trợ và chi trả mọi thứ.",
          "why": "Câu mở đầu giới thiệu sự kiện do chính quyền tổ chức — nền tảng cho các câu sau."
        },
        {
          "vi": "Nhờ vậy, sự kiện miễn phí và năm nghìn người tham dự.",
          "why": "\"Because of this\" trỏ về việc chính quyền chi trả → miễn phí nên đông người đến."
        },
        {
          "vi": "Nhiều người đến sớm và ghé các cửa hàng gần đó trong lúc chờ bắt đầu.",
          "why": "\"Many of them\" trỏ về \"five thousand people\" → kể chi tiết khán giả làm gì khi chờ."
        },
        {
          "vi": "Nhân viên ở đó có một ngày bận rộn nhưng vẫn được đóng cửa sớm để xem ca sĩ nổi tiếng biểu diễn.",
          "why": "Chuyển sang nhân viên cửa hàng (vừa nhắc ở câu trên) → dẫn tới phần ca sĩ biểu diễn."
        },
        {
          "vi": "Anh ấy biểu diễn hai tiếng và mọi người đều rất vui.",
          "why": "\"He\" trỏ về \"the famous singer\" → kết thúc bằng buổi diễn và cảm xúc chung."
        }
      ]
    },
    "p3": {
      "title": "Transport — Put the sentences in the right order.",
      "sample": "0. Travelling has changed over time.",
      "correct": [
        "In the past, only very rich people could afford to travel long distances.",
        "The invention of cars and trains had changed everything and made travelling cheaper.",
        "After these two means of transport, travelling becomes even easier with aeroplanes.",
        "Because flying with them is so fast, more people now go abroad for holiday and business.",
        "Nowadays, it is more convenient to travel to other part of the world with these improvements."
      ],
      "ex": [
        {
          "vi": "Trước đây, chỉ người rất giàu mới đủ khả năng đi xa.",
          "why": "\"In the past\" mở đầu dòng thời gian — bối cảnh xa xưa, nối câu 0 \"changed over time\"."
        },
        {
          "vi": "Sự ra đời của ô tô và tàu hỏa đã thay đổi mọi thứ và khiến việc đi lại rẻ hơn.",
          "why": "Bước tiếp theo trong lịch sử: phát minh xe/tàu → đi lại rẻ hơn quá khứ."
        },
        {
          "vi": "Sau hai phương tiện này, việc đi lại còn dễ hơn nhờ máy bay.",
          "why": "\"these two means of transport\" trỏ về cars and trains ở câu trước → tiếp đến máy bay."
        },
        {
          "vi": "Vì bay nhanh nên ngày nay nhiều người ra nước ngoài du lịch và công tác.",
          "why": "\"flying with them\" trỏ về aeroplanes vừa nhắc → hệ quả: nhiều người đi nước ngoài."
        },
        {
          "vi": "Ngày nay, nhờ những cải tiến này, đi tới các nơi khác trên thế giới thuận tiện hơn.",
          "why": "\"Nowadays\" + \"these improvements\" tổng kết mọi thay đổi ở các câu trước → câu cuối."
        }
      ]
    },
    "p4match": {
      "intro": "Four people respond in the comments section of an online magazine article about Extreme sport - Everest. Read the texts and then answer the questions below.",
      "people": {
        "A": "For me, the key to any high-risk activity isn't raw courage—it's instruction and practice. Many people assume it's all about thrill-seeking, but jumping into something like rock climbing without completing a structured safety course is a recipe for disaster. Before I even touched a real cliff, I spent weeks mastering the gear and safety protocols. Although the stunning natural surroundings during my first climb were incredible, what really gave me peace of mind was knowing I had prepared thoroughly.",
        "B": "I've always stuck to standard exercise like pool swimming to stay fit, mainly because I'm not a fan of unnecessary dangers. However, during a trip last year, my friends talked me into trying a bungee jump. I was terrified beforehand, but to my surprise, the rush was incredible and left a lasting impression. However, I still prefer my regular swim sessions for day-to-day health, but that single experience proved to me that high-adrenaline sports can actually be a lot of fun when given a chance.",
        "C": "Taking part in extreme sports gives me a unique feeling, especially because I get to fully immerse myself in nature and fresh air while scaling mountains or riding wild rivers. That connection to the open environment is what makes these activities so rewarding for me. In fact, after my recent kayaking trip, I caught the bug, and I desperately hope to attempt skydiving and high-altitude trekking in the near future.",
        "D": "I've never understood the interesting things of dangerous sports, and I consider them completely useless for a good quality of life. To me, risking an injury for a temporary adrenaline rush makes no sense. When friends ask me to go snowboarding or mountain biking, I always decline. I'm quite happy keeping active with casual outdoor walks or tennis in the city park, so I make a point of steering clear of extreme sports altogether."
      },
      "questions": [
        {
          "q": "Who still likes extreme sports after playing once?",
          "ans": "B",
          "vi": "Ai vẫn thích thể thao mạo hiểm sau khi chơi một lần?",
          "why": "Person B: \"that single experience proved to me that high-adrenaline sports can actually be a lot of fun\"."
        },
        {
          "q": "Who enjoys being outdoors when doing extreme sports?",
          "ans": "C",
          "vi": "Ai thích được ở ngoài trời khi chơi thể thao mạo hiểm?",
          "why": "Person C: \"fully immerse myself in nature and fresh air\", \"That connection to the open environment is what makes these activities so rewarding for me\". BẪY: A khen \"stunning natural surroundings\" nhưng ngay sau đó \"what really gave me peace of mind was knowing I had prepared thoroughly\" — ý chính của A là chuẩn bị."
        },
        {
          "q": "Who finds training before participating important?",
          "ans": "A",
          "vi": "Ai cho rằng tập luyện trước khi tham gia là quan trọng?",
          "why": "Person A: \"without completing a structured safety course is a recipe for disaster\", \"I spent weeks mastering the gear and safety protocols\"."
        },
        {
          "q": "Who usually does traditional sports?",
          "ans": "B",
          "vi": "Ai thường chơi các môn thể thao truyền thống?",
          "why": "Person B: \"I've always stuck to standard exercise like pool swimming\", \"I still prefer my regular swim sessions\" (standard/regular = truyền thống, thường xuyên)."
        },
        {
          "q": "Who always avoids playing extreme sports?",
          "ans": "D",
          "vi": "Ai luôn tránh chơi thể thao mạo hiểm?",
          "why": "Person D: \"I always decline\", \"steering clear of extreme sports altogether\"."
        },
        {
          "q": "Who finds extreme sports unimportant?",
          "ans": "D",
          "vi": "Ai cho rằng thể thao mạo hiểm không quan trọng?",
          "why": "Person D: \"completely useless for a good quality of life\"."
        },
        {
          "q": "Who wishes to do more extreme sports in the future?",
          "ans": "C",
          "vi": "Ai mong được chơi thêm thể thao mạo hiểm trong tương lai?",
          "why": "Person C: \"I desperately hope to attempt skydiving and high-altitude trekking in the near future\"."
        }
      ],
      "peopleVi": {
        "A": "Với tôi, chìa khóa của mọi hoạt động mạo hiểm không phải là lòng can đảm thuần túy — mà là được hướng dẫn và luyện tập. Nhiều người nghĩ tất cả chỉ là tìm cảm giác mạnh, nhưng lao vào leo núi đá mà chưa hoàn thành một khóa an toàn bài bản là công thức dẫn đến thảm họa. Trước khi chạm vào vách đá thật, tôi đã dành nhiều tuần để thành thạo dụng cụ và quy trình an toàn. Dù cảnh thiên nhiên tuyệt đẹp trong lần leo đầu tiên thật tuyệt vời, điều thực sự giúp tôi yên tâm là biết mình đã chuẩn bị kỹ lưỡng.",
        "B": "Tôi luôn gắn bó với các môn tập thông thường như bơi ở hồ để giữ dáng, chủ yếu vì tôi không thích những nguy hiểm không cần thiết. Tuy nhiên, trong một chuyến đi năm ngoái, bạn bè đã thuyết phục tôi thử nhảy bungee. Trước đó tôi sợ khiếp vía, nhưng thật bất ngờ, cảm giác phấn khích thật tuyệt vời và để lại ấn tượng sâu sắc. Dù tôi vẫn thích các buổi bơi đều đặn cho sức khỏe hằng ngày, trải nghiệm duy nhất đó đã chứng minh với tôi rằng thể thao mạo hiểm thực sự có thể rất vui nếu ta cho nó một cơ hội.",
        "C": "Tham gia thể thao mạo hiểm mang lại cho tôi một cảm giác đặc biệt, nhất là vì tôi được hòa mình hoàn toàn vào thiên nhiên và không khí trong lành khi leo núi hay vượt những dòng sông dữ. Sự kết nối với không gian mở chính là điều khiến những hoạt động này đáng giá với tôi. Thực tế, sau chuyến chèo kayak gần đây, tôi đã 'nghiện', và tôi khao khát được thử nhảy dù và đi bộ đường dài ở độ cao lớn trong tương lai gần.",
        "D": "Tôi chưa bao giờ hiểu nổi cái hay của các môn thể thao nguy hiểm, và tôi coi chúng hoàn toàn vô ích cho một cuộc sống chất lượng. Với tôi, liều mình chấn thương chỉ để đổi lấy cơn hưng phấn adrenaline nhất thời là vô lý. Khi bạn bè rủ đi trượt ván tuyết hay đạp xe địa hình, tôi luôn từ chối. Tôi khá hài lòng với việc vận động nhẹ nhàng như đi bộ ngoài trời hay chơi tennis ở công viên thành phố, nên tôi luôn tránh xa hoàn toàn các môn thể thao mạo hiểm."
      }
    },
    "p4head": {
      "title": "Women Mathematician — Choose a heading for each paragraph.",
      "note": "Có 8 tiêu đề cho 7 đoạn (1 tiêu đề thừa).",
      "headings": [
        "Labels can change perspective on people",
        "Uniformity is not always beneficial/ disadvantage",
        "Gender obscured achievements",
        "A long career showing exceptional ability",
        "Acknowledging the achievement of the pioneer",
        "Attempting to create a gender balance",
        "Men unfairly credited",
        "Challenging traditional gender stereotypes"
      ],
      "paras": [
        {
          "text": "For centuries, the academic world systematically prioritized a scholar's social identity over their intellectual output. In the realm of mathematics, the work of female researchers was frequently dismissed or undervalued simply because contemporary society focused on their gender rather than the rigor of their proof. Consequently, groundbreaking mathematical breakthroughs achieved by women were regularly overlooked, obscured by deep-seated cultural biases that refused to acknowledge female scientific authority.",
          "ans": "Gender obscured achievements",
          "vi": "Suốt nhiều thế kỷ, giới học thuật chú ý giới tính hơn chất lượng công trình, nên các đột phá toán học của phụ nữ bị bỏ qua, bị che khuất.",
          "why": "Từ khóa \"focused on their gender rather than the rigor of their proof\", \"regularly overlooked, obscured by deep-seated cultural biases\" → giới tính CHE KHUẤT thành tựu → \"Gender obscured achievements\". BẪY: dễ nhầm với Labels (đoạn 5) — đoạn này nói về LỊCH SỬ bỏ qua thành tựu, không bàn về cách gọi tên.",
          "paraVi": "Suốt nhiều thế kỷ, giới học thuật luôn đặt danh tính xã hội của một học giả lên trên thành quả trí tuệ của họ. Trong lĩnh vực toán học, công trình của các nhà nghiên cứu nữ thường bị gạt bỏ hoặc đánh giá thấp chỉ vì xã hội đương thời chú ý đến giới tính của họ hơn là sự chặt chẽ của chứng minh. Vì thế, những đột phá toán học mang tính bước ngoặt do phụ nữ đạt được thường xuyên bị bỏ qua, bị che khuất bởi những định kiến văn hóa ăn sâu vốn không chịu thừa nhận thẩm quyền khoa học của phụ nữ."
        },
        {
          "text": "Despite widespread institutional resistance, one extraordinary mathematician managed to shatter academic barriers and secure long-overdue recognition for her fundamental discoveries. By earning high honors and holding positions previously reserved exclusively for men, her success served as a crucial turning point. Her breakthrough demonstrated beyond doubt that female intellect could excel at the highest theoretical levels, effectively clearing a path for subsequent generations of female scholars to enter academia.",
          "ans": "Acknowledging the achievement of the pioneer",
          "vi": "Một nhà toán học nữ xuất chúng phá vỡ rào cản, được công nhận và mở đường cho các thế hệ nữ học giả sau.",
          "why": "Từ khóa \"one extraordinary mathematician\", \"secure long-overdue recognition\", \"a crucial turning point\", \"clearing a path for subsequent generations\" → ghi nhận NGƯỜI TIÊN PHONG → \"Acknowledging the achievement of the pioneer\". BẪY: câu \"female intellect could excel\" nghe giống \"Challenging traditional gender stereotypes\" (tiêu đề thừa).",
          "paraVi": "Bất chấp sự phản đối rộng rãi từ các thể chế, một nhà toán học phi thường đã phá vỡ những rào cản học thuật và giành được sự công nhận muộn màng cho những khám phá nền tảng của mình. Bằng việc nhận những vinh dự cao quý và nắm giữ những vị trí trước đây chỉ dành riêng cho nam giới, thành công của bà trở thành một bước ngoặt quan trọng. Đột phá của bà chứng minh không thể nghi ngờ rằng trí tuệ phụ nữ có thể xuất sắc ở những cấp độ lý thuyết cao nhất, mở đường cho các thế hệ nữ học giả tiếp theo bước vào giới học thuật."
        },
        {
          "text": "The historical record of mathematical discovery contains numerous instances where the intellectual property of female researchers was appropriated by their male counterparts. Co-authored papers, collaborative research, and independent breakthroughs by women were routinely published under the names of male colleagues, professors, or husbands. This systematic denial of authorship obscured the true extent of female contributions and delayed the proper historical recognition of women in mathematics for decades.",
          "ans": "Men unfairly credited",
          "vi": "Công trình của phụ nữ thường bị đứng tên đồng nghiệp nam, giáo sư hoặc chồng, khiến đóng góp của họ bị che lấp.",
          "why": "Từ khóa \"appropriated by their male counterparts\", \"published under the names of male colleagues, professors, or husbands\", \"denial of authorship\" → nam giới được ghi công BẤT CÔNG → \"Men unfairly credited\". BẪY: cuối đoạn có \"recognition\" dễ kéo sang \"Acknowledging…\".",
          "paraVi": "Lịch sử các khám phá toán học ghi nhận rất nhiều trường hợp tài sản trí tuệ của các nhà nghiên cứu nữ bị chính đồng nghiệp nam chiếm đoạt. Các bài báo đồng tác giả, nghiên cứu hợp tác và cả những đột phá độc lập của phụ nữ thường xuyên được công bố dưới tên đồng nghiệp nam, giáo sư hoặc chồng của họ. Việc tước quyền tác giả có hệ thống này đã che lấp quy mô thật sự của những đóng góp của phụ nữ và làm chậm sự công nhận xứng đáng dành cho phụ nữ trong toán học suốt nhiều thập kỷ."
        },
        {
          "text": "Maintaining a scientific career over several decades requires remarkable perseverance, particularly when faced with continuous professional marginalization. One notable scholar sustained an extraordinarily productive career spanning over forty years, consistently producing seminal papers in complex algebra and theoretical geometry. Her enduring dedication and prolific output under adverse conditions left an indelible legacy that continue to influence contemporary mathematical research.",
          "ans": "A long career showing exceptional ability",
          "vi": "Một nữ học giả duy trì sự nghiệp hơn 40 năm với rất nhiều công trình quan trọng dù bị gạt ra lề.",
          "why": "Từ khóa \"career spanning over forty years\", \"extraordinarily productive\", \"prolific output\" → SỰ NGHIỆP DÀI với năng lực xuất sắc → \"A long career showing exceptional ability\".",
          "paraVi": "Duy trì một sự nghiệp khoa học qua nhiều thập kỷ đòi hỏi sự bền bỉ phi thường, nhất là khi liên tục bị gạt ra lề trong nghề nghiệp. Một học giả nổi bật đã duy trì sự nghiệp cực kỳ năng suất kéo dài hơn bốn mươi năm, liên tục cho ra những công trình có ảnh hưởng lớn về đại số phức tạp và hình học lý thuyết. Sự cống hiến bền bỉ và khối lượng công trình đồ sộ trong điều kiện khó khăn của bà đã để lại một di sản không phai mờ, tiếp tục ảnh hưởng đến nghiên cứu toán học đương đại."
        },
        {
          "text": "The terminology and societal categories applied to individuals exert a powerful influence on how their professional contributions are evaluated by the public and academic peers. Classifying a researcher as a \"female mathematician\" rather than simply a \"mathematician\" subtly shifts attention away from their work and onto their identity. Gradually altering these linguistic frameworks and societal descriptors has proven essential in transforming public perceptions, allowing female scholars to be judged solely on the merit of their scientific contributions.",
          "ans": "Labels can change perspective on people",
          "vi": "Gọi ai đó là \"nhà toán học nữ\" thay vì \"nhà toán học\" khiến người ta chú ý vào danh tính; đổi cách gọi giúp thay đổi cách nhìn.",
          "why": "Từ khóa \"terminology and societal categories\", \"Classifying a researcher\", \"linguistic frameworks\", \"transforming public perceptions\" → NHÃN/cách gọi làm thay đổi cách nhìn → \"Labels can change perspective on people\". Mẹo: đoạn trích một cụm trong ngoặc kép (female mathematician) để bàn về CÁCH GỌI → Labels.",
          "paraVi": "Thuật ngữ và các phân loại xã hội gán cho mỗi người có ảnh hưởng mạnh mẽ đến cách công chúng và đồng nghiệp học thuật đánh giá đóng góp chuyên môn của họ. Việc gọi một nhà nghiên cứu là \"nhà toán học nữ\" thay vì đơn giản là \"nhà toán học\" âm thầm kéo sự chú ý khỏi công trình sang danh tính của họ. Việc dần thay đổi những khuôn khổ ngôn ngữ và cách gọi xã hội này đã chứng tỏ là thiết yếu để thay đổi nhận thức của công chúng, giúp các nữ học giả được đánh giá chỉ dựa trên giá trị đóng góp khoa học của họ."
        },
        {
          "text": "Modern academic institutions have increasingly recognized the necessity of implementing structured initiatives aimed at addressing historical gender disparities in STEM fields. Targeted mentorship schemes, specialized university grants, and revised hiring policies are now actively deployed to recruit and retain female researchers. These institutional measures aim to establish a more equitable distribution within research departments, ensuring that future generations of scholars enjoy equal access to resources and academic advancement.",
          "ans": "Attempting to create a gender balance",
          "vi": "Các trường đại học triển khai chương trình cố vấn, học bổng, chính sách tuyển dụng mới để thu hẹp chênh lệch giới.",
          "why": "Từ khóa \"addressing historical gender disparities\", \"recruit and retain female researchers\", \"a more equitable distribution\" → nỗ lực CÂN BẰNG GIỚI → \"Attempting to create a gender balance\".",
          "paraVi": "Các tổ chức học thuật hiện đại ngày càng nhận ra sự cần thiết của các sáng kiến có cấu trúc nhằm giải quyết sự chênh lệch giới tính tồn tại lâu nay trong các ngành STEM. Các chương trình cố vấn có mục tiêu, các khoản tài trợ đại học chuyên biệt và chính sách tuyển dụng sửa đổi đang được tích cực áp dụng để thu hút và giữ chân các nhà nghiên cứu nữ. Những biện pháp này nhằm tạo ra sự phân bổ công bằng hơn trong các khoa nghiên cứu, bảo đảm các thế hệ học giả tương lai được tiếp cận bình đẳng với nguồn lực và cơ hội thăng tiến học thuật."
        },
        {
          "text": "Forcing all scholars to conform to a rigid, traditional standard of academic success often works to the detriment of scientific progress. Rigid career trajectories and narrow metrics of achievement fail to accommodate diverse working styles, alternative research methodologies, and non-linear career paths. Embracing varied approaches and distinct analytical perspectives enriches the broader mathematical community, whereas demanding absolute conformity ultimately stifles innovation and disadvantages non-traditional researchers.",
          "ans": "Uniformity is not always beneficial/ disadvantage",
          "vi": "Ép mọi học giả theo một chuẩn thành công cứng nhắc gây hại cho khoa học; đa dạng cách làm mới làm cộng đồng phong phú.",
          "why": "Từ khóa \"conform to a rigid, traditional standard\", \"to the detriment of scientific progress\", \"demanding absolute conformity ultimately stifles innovation\" → sự ĐỒNG NHẤT không có lợi → \"Uniformity is not always beneficial\". BẪY: chữ \"traditional\" gợi \"Challenging traditional gender stereotypes\" nhưng đoạn KHÔNG nói về giới tính.",
          "paraVi": "Buộc mọi học giả tuân theo một chuẩn mực thành công học thuật cứng nhắc, truyền thống thường gây bất lợi cho tiến bộ khoa học. Những lộ trình sự nghiệp cứng nhắc và thước đo thành tích hạn hẹp không dung nạp được những phong cách làm việc đa dạng, phương pháp nghiên cứu khác và những con đường sự nghiệp không theo đường thẳng. Đón nhận những cách tiếp cận đa dạng và góc nhìn phân tích khác biệt làm phong phú cộng đồng toán học, trong khi đòi hỏi sự rập khuôn tuyệt đối rốt cuộc sẽ bóp nghẹt đổi mới và gây bất lợi cho những nhà nghiên cứu không theo lối truyền thống."
        }
      ]
    }
  },
  {
    "id": "Đề 19",
    "p1": {
      "title": "Choose one word (A, B or C) to complete each gap. (Email from Billy to Mia)",
      "sample": "Hi Mia, I start work at nine o'clock (example) every weekday.",
      "gaps": [
        {
          "pre": "I am never",
          "ans": "late",
          "opts": ["late", "lately", "tired"],
          "post": "for work.",
          "vi": "Tôi không bao giờ đi làm muộn.",
          "why": "\"be late for + việc/nơi\" = trễ, muộn. \"never late for work\" = không bao giờ đi làm muộn, nối ý câu 0 bắt đầu làm lúc 9 giờ."
        },
        {
          "pre": "In the mornings, I attend",
          "ans": "meetings",
          "opts": ["meeting", "meetings", "offices"],
          "post": "with my team.",
          "vi": "Vào buổi sáng, tôi dự các cuộc họp với nhóm của tôi.",
          "why": "\"attend meetings\" = dự họp (cụm cố định). \"with my team\" = với nhóm → họp nhóm."
        },
        {
          "pre": "I eat lunch in the",
          "ans": "park",
          "opts": ["desk", "road", "park"],
          "post": "near my office.",
          "vi": "Tôi ăn trưa ở công viên gần văn phòng.",
          "why": "\"in the + nơi chốn\". \"in the park\" = trong công viên; \"near my office\" cho biết đó là một địa điểm gần chỗ làm."
        },
        {
          "pre": "I buy food from the",
          "ans": "shop",
          "opts": ["shop", "school", "bed"],
          "post": "on my way home.",
          "vi": "Tôi mua đồ ăn ở cửa hàng trên đường về nhà.",
          "why": "\"buy food from the shop\" = mua đồ ăn ở cửa hàng. Mua đồ thì ở \"shop\"."
        },
        {
          "pre": "I always",
          "ans": "cook",
          "opts": ["cooks", "cook", "cooking"],
          "post": "dinner for myself after work.",
          "vi": "Tôi luôn tự nấu bữa tối cho mình sau giờ làm.",
          "why": "Sau \"I always\" cần động từ. \"cook dinner\" = nấu bữa tối; nối với việc mua đồ ăn ở câu trước."
        }
      ]
    },
    "p2": {
      "title": "Repairing the Main Road — Put the sentences in the right order.",
      "sample": "0. The main road into the city has finally been repaired and is now open again.",
      "correct": [
        "The repairs took six months, and during that time it was difficult for local residents to get into the city.",
        "With the main road closed, drivers had to use a narrow country road instead.",
        "This alternative route caused two main problems for people travelling into the city.",
        "The first was that traffic often backed up on the narrow road, causing long delays during the morning rush hour.",
        "The other problem was the low speed limit, which made the journey longer."
      ],
      "ex": [
        {
          "vi": "Việc sửa chữa mất sáu tháng, và trong thời gian đó người dân địa phương rất khó vào thành phố.",
          "why": "\"The repairs\" trỏ về \"has finally been repaired\" ở câu 0 → kể lại quá trình sửa đường."
        },
        {
          "vi": "Khi đường chính bị đóng, tài xế phải đi một con đường quê hẹp thay thế.",
          "why": "\"With the main road closed\" giải thích vì sao \"difficult... to get into the city\" ở câu trước."
        },
        {
          "vi": "Tuyến đường thay thế này gây ra hai vấn đề chính cho người đi vào thành phố.",
          "why": "\"This alternative route\" trỏ về \"a narrow country road instead\" ở câu trước."
        },
        {
          "vi": "Vấn đề thứ nhất là xe cộ thường ùn lại trên con đường hẹp, gây chậm trễ lâu vào giờ cao điểm buổi sáng.",
          "why": "\"The first\" mở đầu liệt kê \"two main problems\" ở câu trước."
        },
        {
          "vi": "Vấn đề còn lại là giới hạn tốc độ thấp, khiến chuyến đi lâu hơn.",
          "why": "\"The other problem\" = vấn đề thứ hai, đi sau \"The first\" → câu cuối."
        }
      ]
    },
    "p3": {
      "title": "How to Make Fresh Orange Juice — Put the sentences in the right order.",
      "sample": "0. Ben decided to make fresh apple and orange juice for breakfast.",
      "correct": [
        "He started by cutting an apple into small pieces.",
        "He then peeled an orange and cut it into pieces about the same size as the apple pieces.",
        "Once both fruits were cut, he put the apple and orange pieces into a blender.",
        "With both fruits already in the blender, he poured in a little cold water and ice.",
        "With the fruit and water in the blender, he put the lid on and blended everything until smooth."
      ],
      "ex": [
        {
          "vi": "Anh ấy bắt đầu bằng việc cắt một quả táo thành miếng nhỏ.",
          "why": "\"He started by\" = bước đầu tiên. \"He\" trỏ về Ben ở câu 0."
        },
        {
          "vi": "Sau đó anh gọt một quả cam và cắt thành miếng to cỡ miếng táo.",
          "why": "\"then\" + \"the apple pieces\" trỏ về táo đã cắt ở câu trước → bước 2: cam."
        },
        {
          "vi": "Khi cả hai loại quả đã cắt xong, anh cho táo và cam vào máy xay.",
          "why": "\"Once both fruits were cut\" = sau khi cắt xong táo (câu 1) và cam (câu 2)."
        },
        {
          "vi": "Khi cả hai loại quả đã ở trong máy xay, anh đổ vào một ít nước lạnh và đá.",
          "why": "\"already in the blender\" trỏ về việc cho vào máy xay ở câu trước."
        },
        {
          "vi": "Khi quả và nước đã ở trong máy xay, anh đậy nắp và xay mọi thứ cho đến khi mịn.",
          "why": "\"the fruit and water\" = quả (câu 3) + nước (câu 4) → bước cuối: xay."
        }
      ]
    },
    "p4match": {
      "intro": "Eating habits — Four people give their views on the topic. For questions 1–7, choose the person (A–D) who matches each statement. You may use each letter more than once.",
      "people": {
        "A": "I grew up in a house where everyone ordered something different on Fridays, and I still enjoy choosing dinner on the way home. If I feel like eating noodles three days in a row, that is what I have. My sister keeps sending me articles about eating better, and a colleague recently offered to plan my lunches for me. I know they mean well, but I leave those messages unread and make up my own mind. The one thing I will change is the time I eat if a friend is joining me.",
        "B": "I used to ask friends what they ate before a long run, but their suggestions rarely agreed. Now, if I want to change anything about my diet, I check what a registered dietitian recommends. I will try a neighbour's recipe because it sounds tasty, but I would never treat the recipe as advice about what my body needs. I often cook in batches, although on busy days I buy a hot lunch near work. The number of meals I have depends on when I finish my shift.",
        "C": "When I was at school, we learned to make a cake but nobody showed us how to put together a balanced lunch. I would put that on the timetable now, while children still have a chance to practise. At work I sometimes suggest small changes to teammates who ask me how to eat better. Last week I showed someone how to make his usual sandwich more filling. I enjoy a meal out now and then, though, and I hardly ever eat at exactly the same time two days in a row.",
        "D": "I take a packed lunch even when everyone from work is going to a café. If we meet a friend in town, I have something at home first and just order a drink while they eat. I have three meals every day, whether I am working or on holiday. The times can move a little if I travel, but there are always three. My son sometimes passes on ideas from his cookery class, and I am happy to give them a try as long as I can make them in my own kitchen."
      },
      "questions": [
        {
          "q": "Which person eats whatever they feel like having?",
          "ans": "A",
          "vi": "Người nào thích ăn gì thì ăn nấy?",
          "why": "A: \"If I feel like eating noodles three days in a row, that is what I have\" — thèm gì ăn nấy."
        },
        {
          "q": "Which person takes dietary guidance only from qualified experts?",
          "ans": "B",
          "vi": "Người nào chỉ nghe lời khuyên ăn uống từ chuyên gia có chuyên môn?",
          "why": "B: \"I check what a registered dietitian recommends\" (chuyên gia dinh dưỡng có chứng chỉ), và \"would never treat the recipe as advice about what my body needs\" — không nghe bạn bè hay hàng xóm."
        },
        {
          "q": "Which person believes schools should teach pupils to prepare healthy meals?",
          "ans": "C",
          "vi": "Người nào tin rằng trường học nên dạy học sinh chuẩn bị bữa ăn lành mạnh?",
          "why": "C: \"nobody showed us how to put together a balanced lunch\", \"I would put that on the timetable now\" — muốn đưa vào thời khóa biểu."
        },
        {
          "q": "Which person never has a meal when they go out?",
          "ans": "D",
          "vi": "Người nào không bao giờ ăn bữa chính khi ra ngoài?",
          "why": "D: \"I take a packed lunch even when everyone from work is going to a café\", \"have something at home first and just order a drink\" — ra ngoài chỉ gọi đồ uống. BẪY: C nói \"I enjoy a meal out now and then\" = C CÓ ăn ngoài."
        },
        {
          "q": "Which person always has the same number of meals a day?",
          "ans": "D",
          "vi": "Người nào luôn ăn cùng một số bữa mỗi ngày?",
          "why": "D: \"I have three meals every day\", \"there are always three\". BẪY: B có nói số bữa nhưng nó \"depends on when I finish my shift\" (thay đổi); C nói về GIỜ ăn, không phải số bữa."
        },
        {
          "q": "Which person gives other people tips on healthier eating?",
          "ans": "C",
          "vi": "Người nào cho người khác lời khuyên để ăn lành mạnh hơn?",
          "why": "C: \"I sometimes suggest small changes to teammates who ask me how to eat better\", \"showed someone how to make his usual sandwich more filling\"."
        },
        {
          "q": "Which person ignores other people's advice about what to eat?",
          "ans": "A",
          "vi": "Người nào phớt lờ lời khuyên của người khác về việc ăn gì?",
          "why": "A: \"I leave those messages unread and make up my own mind\" — chị gái và đồng nghiệp khuyên nhưng A không đọc. BẪY: B cũng không nghe bạn bè, nhưng B vẫn nghe chuyên gia → câu 2."
        }
      ],
      "peopleVi": {
        "A": "Tôi lớn lên trong một gia đình mà tối thứ Sáu ai cũng gọi một món khác nhau, và đến giờ tôi vẫn thích chọn bữa tối trên đường về nhà. Nếu tôi thèm ăn mì ba ngày liền thì tôi ăn mì. Chị gái tôi cứ gửi cho tôi các bài báo về ăn uống lành mạnh hơn, và một đồng nghiệp gần đây còn đề nghị lên thực đơn bữa trưa cho tôi. Tôi biết họ có ý tốt, nhưng tôi để những tin nhắn đó chưa đọc và tự quyết định. Điều duy nhất tôi chịu thay đổi là giờ ăn, nếu có bạn ăn cùng.",
        "B": "Trước đây tôi hay hỏi bạn bè họ ăn gì trước khi chạy đường dài, nhưng gợi ý của họ hiếm khi giống nhau. Bây giờ, nếu muốn thay đổi gì trong chế độ ăn, tôi xem chuyên gia dinh dưỡng có chứng chỉ khuyên gì. Tôi sẽ thử công thức của hàng xóm vì nghe có vẻ ngon, nhưng tôi sẽ không bao giờ coi công thức đó là lời khuyên về những gì cơ thể tôi cần. Tôi thường nấu một lần nhiều phần, dù những ngày bận tôi mua bữa trưa nóng gần chỗ làm. Số bữa tôi ăn phụ thuộc vào lúc tôi tan ca.",
        "C": "Hồi đi học, chúng tôi được dạy làm bánh ngọt nhưng không ai chỉ cách chuẩn bị một bữa trưa cân bằng. Bây giờ tôi sẽ đưa việc đó vào thời khóa biểu, khi trẻ em vẫn còn cơ hội để luyện tập. Ở chỗ làm, đôi khi tôi gợi ý vài thay đổi nhỏ cho đồng đội hỏi tôi cách ăn uống tốt hơn. Tuần trước tôi chỉ một người cách làm chiếc bánh mì kẹp quen thuộc của anh ấy no lâu hơn. Dù vậy, tôi thỉnh thoảng thích ăn ngoài, và tôi hầu như không bao giờ ăn đúng cùng một giờ hai ngày liền.",
        "D": "Tôi mang cơm hộp ngay cả khi cả công ty đi ăn ở quán cà phê. Nếu chúng tôi gặp bạn trong thị trấn, tôi ăn gì đó ở nhà trước rồi chỉ gọi đồ uống trong lúc họ ăn. Tôi ăn ba bữa mỗi ngày, dù đang đi làm hay đi nghỉ. Giờ ăn có thể xê dịch một chút nếu tôi đi xa, nhưng lúc nào cũng là ba bữa. Con trai tôi thỉnh thoảng kể lại các ý tưởng từ lớp nấu ăn, và tôi sẵn lòng thử, miễn là tôi có thể làm chúng trong bếp nhà mình."
      }
    },
    "p4head": {
      "title": "Ecotourism — Choose a heading for each paragraph.",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa).",
      "headings": [
        "Being Open to New Experiences",
        "Creating New Tourist Destinations",
        "Environmental Concerns",
        "Getting to Know the Local Way of Life",
        "Understanding What Matters",
        "A Shortage of Satisfying Travel Experiences",
        "Famous Tourist Attractions",
        "An Alternative Way to Travel"
      ],
      "paras": [
        {
          "text": "The expansion of popular resorts brought jobs, but by the late 1970s it was also leaving behind litter on mountain paths and untreated waste in rivers. Visitors who returned to the same valleys every summer began to notice the damage. As awareness grew, some travellers started asking whether a holiday could be organised in a way that left the places they enjoyed in better condition.",
          "ans": "Environmental Concerns",
          "vi": "Các khu nghỉ dưỡng mở rộng để lại rác và nước thải; du khách bắt đầu lo cho môi trường.",
          "why": "Từ khóa \"litter on mountain paths\", \"untreated waste in rivers\", \"notice the damage\" → lo ngại về MÔI TRƯỜNG → \"Environmental Concerns\". BẪY: \"expansion of popular resorts\" gợi \"Creating New Tourist Destinations\", nhưng đoạn này nói hậu quả ô nhiễm, không phải tạo điểm đến mới.",
          "paraVi": "Việc mở rộng các khu nghỉ dưỡng nổi tiếng mang lại việc làm, nhưng đến cuối thập niên 1970 nó cũng để lại rác trên các lối mòn trên núi và nước thải chưa xử lý trong sông. Những du khách mùa hè nào cũng quay lại cùng các thung lũng ấy bắt đầu nhận ra sự hư hại. Khi nhận thức tăng lên, một số du khách bắt đầu đặt câu hỏi liệu có thể tổ chức một kỳ nghỉ theo cách khiến những nơi họ yêu thích được giữ gìn tốt hơn hay không."
        },
        {
          "text": "The idea that emerged was eventually described as ecotourism. An overnight stay in a forest was hardly new, and the label did not simply refer to the scenery. It meant responsible travel in natural areas, with visits arranged to support conservation and benefit local residents. For example, a small group might pay a local guide, with part of the fee going towards maintaining trails.",
          "ans": "An Alternative Way to Travel",
          "vi": "Ý tưởng du lịch sinh thái ra đời: du lịch có trách nhiệm, hỗ trợ bảo tồn và người dân địa phương.",
          "why": "Từ khóa \"described as ecotourism\", \"responsible travel in natural areas\" → định nghĩa một CÁCH DU LỊCH KHÁC → \"An Alternative Way to Travel\". BẪY: \"hardly new\" = chẳng mới mẻ gì → không phải \"Being Open to New Experiences\".",
          "paraVi": "Ý tưởng nảy sinh khi đó cuối cùng được gọi là du lịch sinh thái. Ngủ qua đêm trong rừng thì chẳng có gì mới, và cái tên này cũng không chỉ nói đến cảnh đẹp. Nó có nghĩa là du lịch có trách nhiệm ở các vùng thiên nhiên, với các chuyến đi được sắp xếp để hỗ trợ bảo tồn và mang lại lợi ích cho người dân địa phương. Ví dụ, một nhóm nhỏ có thể thuê một hướng dẫn viên địa phương, và một phần phí được dùng để bảo dưỡng các lối mòn."
        },
        {
          "text": "Some visitors were dissatisfied for reasons that had little to do with conservation. A family might spend six days abroad, pass through four towns and return with a camera full of pictures, yet still struggle to describe anything memorable. When every stop allowed barely enough time to get off the coach, a widely advertised itinerary could leave people feeling that they had missed the trip itself.",
          "ans": "A Shortage of Satisfying Travel Experiences",
          "vi": "Tour đi vội qua nhiều nơi khiến du khách không nhớ được gì, thấy chuyến đi không trọn vẹn.",
          "why": "Từ khóa \"dissatisfied\", \"struggle to describe anything memorable\", \"missed the trip itself\" → THIẾU trải nghiệm làm du khách HÀI LÒNG → \"A Shortage of Satisfying Travel Experiences\". BẪY: \"widely advertised itinerary\" gợi \"Famous Tourist Attractions\".",
          "paraVi": "Một số du khách không hài lòng vì những lý do chẳng liên quan gì đến bảo tồn. Một gia đình có thể ở nước ngoài sáu ngày, đi qua bốn thị trấn và về nhà với một máy ảnh đầy hình, vậy mà vẫn khó kể ra được điều gì đáng nhớ. Khi mỗi điểm dừng chỉ vừa đủ thời gian để bước xuống xe khách, một lịch trình được quảng cáo rầm rộ có thể khiến người ta cảm thấy mình đã bỏ lỡ chính chuyến đi."
        },
        {
          "text": "Small tours can require visitors to give up some control over what happens next. If wind makes a boat trip impossible, a guide might suggest looking for animal tracks instead. A traveller who arrives with a strict list may regard that change as a lost morning. Someone willing to follow an unexpected lead can end up remembering the substitute outing long after the planned activities have faded.",
          "ans": "Being Open to New Experiences",
          "vi": "Tour nhỏ hay đổi kế hoạch; ai sẵn lòng đón nhận điều bất ngờ sẽ có kỷ niệm đáng nhớ hơn.",
          "why": "Từ khóa \"give up some control\", \"willing to follow an unexpected lead\", \"remembering the substitute outing\" → CỞI MỞ với trải nghiệm mới → \"Being Open to New Experiences\". BẪY: \"Small tours\" gợi \"An Alternative Way to Travel\", nhưng cách du lịch mới đã được định nghĩa ở đoạn 2; đoạn này nói về THÁI ĐỘ của du khách.",
          "paraVi": "Các tour nhỏ có thể đòi hỏi du khách từ bỏ phần nào quyền kiểm soát việc gì sẽ xảy ra tiếp theo. Nếu gió khiến chuyến đi thuyền không thể thực hiện, hướng dẫn viên có thể gợi ý đi tìm dấu chân động vật thay thế. Một du khách đến với một danh sách cứng nhắc có thể coi sự thay đổi đó là một buổi sáng bị mất. Còn người sẵn lòng đi theo một hướng bất ngờ có thể nhớ mãi chuyến đi thay thế ấy, rất lâu sau khi các hoạt động đã lên kế hoạch phai nhạt."
        },
        {
          "text": "A guide at a coastal reserve may spend the first hour pointing out birds that visitors could identify from a phone app. The value of the talk becomes clearer when the guide explains why a nesting area is fenced off each spring. The restriction then makes sense because guests understand how quickly eggs can cool when frightened adults leave. A rule has become a lesson about what the site needs.",
          "ans": "Understanding What Matters",
          "vi": "Khi hướng dẫn viên giải thích lý do của quy định, du khách hiểu điều gì thật sự quan trọng với nơi đó.",
          "why": "Từ khóa \"explains why a nesting area is fenced off\", \"The restriction then makes sense\", \"a lesson about what the site needs\" → HIỂU điều gì QUAN TRỌNG → \"Understanding What Matters\". BẪY: chuyện chim làm tổ gợi \"Environmental Concerns\", nhưng ý chính là du khách HIỂU ra lý do.",
          "paraVi": "Một hướng dẫn viên ở khu bảo tồn ven biển có thể dành giờ đầu tiên chỉ cho du khách những loài chim mà họ có thể tự nhận ra bằng một ứng dụng điện thoại. Giá trị của bài nói chỉ rõ hơn khi hướng dẫn viên giải thích vì sao một khu làm tổ được rào lại mỗi mùa xuân. Khi đó quy định hạn chế trở nên hợp lý, vì khách hiểu trứng có thể nguội nhanh thế nào khi chim bố mẹ bị hoảng sợ bỏ đi. Một quy định đã trở thành một bài học về những gì nơi này cần."
        },
        {
          "text": "In one farming village, visitors used to pass the workshop on their way to a viewpoint. Now they can spend the afternoon there, preparing a meal and talking to families between tasks. Recipes matter less than the conversations about who grows the ingredients, which dishes are kept for celebrations and why younger cooks have changed some of them. The visit begins to reveal how daily life is organised.",
          "ans": "Getting to Know the Local Way of Life",
          "vi": "Du khách nấu ăn, trò chuyện với các gia đình trong làng và hiểu cuộc sống hằng ngày ở đó.",
          "why": "Từ khóa \"talking to families between tasks\", \"who grows the ingredients\", \"how daily life is organised\" → TÌM HIỂU LỐI SỐNG ĐỊA PHƯƠNG → \"Getting to Know the Local Way of Life\". BẪY: \"on their way to a viewpoint\" gợi \"Famous Tourist Attractions\".",
          "paraVi": "Ở một ngôi làng nông nghiệp, du khách trước đây chỉ đi ngang xưởng nấu ăn trên đường đến điểm ngắm cảnh. Giờ họ có thể dành cả buổi chiều ở đó, chuẩn bị một bữa ăn và trò chuyện với các gia đình giữa các công việc. Công thức nấu ăn không quan trọng bằng những cuộc trò chuyện về việc ai trồng nguyên liệu, món nào được để dành cho dịp lễ và vì sao những người nấu trẻ tuổi đã thay đổi vài món. Chuyến thăm bắt đầu cho thấy cuộc sống hằng ngày được tổ chức như thế nào."
        },
        {
          "text": "For years, a stretch of marshland was treated as somewhere to drive past on the way to the coast. A village association later raised money for a raised footpath and trained six residents to lead short walks. The first groups came to watch migrating birds. Within three seasons, the walks appeared in regional guides and the marsh itself became a reason for people to visit the area.",
          "ans": "Creating New Tourist Destinations",
          "vi": "Một vùng đầm lầy bị bỏ qua được làng biến thành điểm đến mới nhờ làm lối đi và đào tạo hướng dẫn viên.",
          "why": "Từ khóa \"somewhere to drive past\", \"raised money for a raised footpath\", \"became a reason for people to visit the area\" → TẠO RA điểm du lịch MỚI → \"Creating New Tourist Destinations\". BẪY: \"appeared in regional guides\" gợi \"Famous Tourist Attractions\", nhưng nơi này mới được tạo ra, trước đó chẳng ai ghé.",
          "paraVi": "Trong nhiều năm, một dải đầm lầy chỉ được coi là nơi lái xe ngang qua trên đường ra biển. Sau đó, một hội của làng đã quyên tiền làm một lối đi bộ nâng cao và đào tạo sáu người dân dẫn các chuyến đi bộ ngắn. Những nhóm đầu tiên đến để ngắm chim di cư. Chỉ trong ba mùa, các chuyến đi bộ đã xuất hiện trong sách hướng dẫn du lịch của vùng và chính đầm lầy trở thành lý do để mọi người đến thăm khu vực."
        }
      ]
    }
  },
  {
    "id": "Đề 4",
    "p1": {
      "title": "Read the email from Janice to her friend. Choose one word from the list for each gap. The first one is done for you.",
      "sample": "Hi Lona, I hope you are having a great (example) week.",
      "gaps": [
        {
          "pre": "I am writing to let you know that I am",
          "ans": "staying",
          "opts": ["stay", "visiting", "staying"],
          "post": "at a small cottage near the coast.",
          "vi": "Mình viết để báo bạn biết là mình đang ở (tạm) tại một căn nhà nhỏ gần bờ biển.",
          "why": "\"be staying at + nơi ở tạm\" = đang ở tạm, nghỉ tại đâu (khách sạn, nhà nghỉ, cottage). BẪY: \"renting\" cần tân ngữ ngay sau (renting a cottage), không đi với \"at\"; \"living\" thường đi với \"in\" (live in a house) và chỉ nơi ở lâu dài, còn đây là căn nhà nghỉ mùa hè."
        },
        {
          "pre": "The property has a beautiful",
          "ans": "garden",
          "opts": ["garden", "garage", "kitchen"],
          "post": "full of colorful summer flowers.",
          "vi": "Ngôi nhà có một khu vườn đẹp đầy hoa mùa hè rực rỡ.",
          "why": "\"a beautiful + danh từ\". \"full of ... flowers\" (đầy hoa) → \"garden\" = khu vườn."
        },
        {
          "pre": "Every afternoon, I can see local",
          "ans": "children",
          "opts": ["child", "children", "cars"],
          "post": "playing happily outside.",
          "vi": "Chiều nào mình cũng thấy trẻ con trong vùng chơi vui vẻ bên ngoài.",
          "why": "\"local + danh từ chỉ người\". \"playing happily outside\" (chơi vui ngoài trời) → \"children\" = trẻ em."
        },
        {
          "pre": "You are always welcome to",
          "ans": "visit",
          "opts": ["visiting", "go", "visit"],
          "post": "me for a cup of coffee.",
          "vi": "Bạn lúc nào cũng có thể đến thăm mình uống tách cà phê.",
          "why": "\"be welcome to + động từ nguyên thể\". \"visit me\" = đến thăm mình."
        },
        {
          "pre": "Since my",
          "ans": "old",
          "opts": ["old", "ago", "always"],
          "post": "car is at the mechanic, please take the train here.",
          "vi": "Vì chiếc xe cũ của mình đang ở tiệm sửa, bạn hãy đi tàu đến đây nhé.",
          "why": "\"my + tính từ + car\". Xe đang phải sửa (\"at the mechanic\") → \"old car\" = xe cũ."
        }
      ]
    },
    "p2": {
      "title": "The dream of space travel — Put the sentences in the right order.",
      "sample": "0. Mae's father was a skilled worker and her mother was a teacher.",
      "correct": [
        "With the support from her parents, she went to university to study science.",
        "Her degree enabled her to get a place on the training course in USA.",
        "This is about space, and it helps Mae to become a member of a research team.",
        "As part of this group, she traveled to space and did a lot of experiments.",
        "Some of those were about growing plants and some animals in a spaceship."
      ],
      "ex": [
        {
          "vi": "Với sự ủng hộ của cha mẹ, cô vào đại học học khoa học.",
          "why": "\"her parents\" trỏ về bố (skilled worker) và mẹ (teacher) ở câu 0 → bước đầu: được bố mẹ ủng hộ đi học đại học."
        },
        {
          "vi": "Tấm bằng giúp cô có một suất trong khóa huấn luyện ở Mỹ.",
          "why": "\"Her degree\" trỏ về việc học đại học ở câu trước → có bằng rồi mới vào khóa huấn luyện."
        },
        {
          "vi": "Khóa này về không gian, giúp Mae trở thành thành viên một nhóm nghiên cứu.",
          "why": "\"This\" trỏ về training course; kết quả là gia nhập nhóm nghiên cứu."
        },
        {
          "vi": "Là một phần của nhóm này, cô bay vào không gian và làm nhiều thí nghiệm.",
          "why": "\"this group\" trỏ về research team vừa nhắc → cô đi vào vũ trụ cùng nhóm."
        },
        {
          "vi": "Một số thí nghiệm là về trồng cây và nuôi vài con vật trên tàu vũ trụ.",
          "why": "\"Some of those\" trỏ về \"experiments\" ở câu trước → nói chi tiết các thí nghiệm. Câu khép lại."
        }
      ]
    },
    "p3": {
      "title": "University/ College Welcome Day — Put the sentences in the right order.",
      "sample": "0. This year, the university will hold its Opening Day in June.",
      "correct": [
        "The program officially began at 10 a.m with a short welcome introduction about the university in the main hall.",
        "At the end of the talk, you are going to meet the heads of departments and teachers.",
        "After meeting the faculty, there will be friendly staff members giving you a guided tour of the building and our sports facilities.",
        "During the visit, you need to stay with these other students until lunch break.",
        "The lunch will be on the second floor of the engineering building."
      ],
      "ex": [
        {
          "vi": "Chương trình chính thức bắt đầu lúc 10 giờ sáng với phần giới thiệu ngắn về trường ở hội trường chính.",
          "why": "Mốc giờ đầu tiên \"began at 10 a.m\" của \"Opening Day\" nêu ở câu 0."
        },
        {
          "vi": "Cuối buổi nói chuyện, bạn sẽ gặp các trưởng khoa và giáo viên.",
          "why": "\"the talk\" trỏ về \"a short welcome introduction\" ở câu trước."
        },
        {
          "vi": "Sau khi gặp giảng viên, sẽ có nhân viên thân thiện dẫn bạn tham quan tòa nhà và khu thể thao.",
          "why": "\"After meeting the faculty\" trỏ về việc gặp \"heads of departments and teachers\" ở câu trước."
        },
        {
          "vi": "Trong lúc tham quan, bạn cần đi cùng nhóm sinh viên này đến giờ nghỉ trưa.",
          "why": "\"the visit\" trỏ về \"a guided tour\" ở câu trước; câu này nhắc \"lunch break\" lần đầu."
        },
        {
          "vi": "Bữa trưa sẽ ở tầng hai của tòa nhà kỹ thuật.",
          "why": "\"The lunch\" trỏ về \"lunch break\" ở câu trước → câu cuối."
        }
      ]
    },
    "p4match": {
      "intro": "Four people respond in the comments section of an online magazine article about Job and training/ Choosing a career. Read the texts and then answer the questions below.",
      "people": {
        "A": "When I finished school, I was completely undecided about my future. Some friends suggested getting a paid job straight away or doing short online courses, but I chose to join several volunteer programs instead. Even though I worked without pay, it helped me gain hands-on skills, try different roles, and support people in need. My friends questioned my choice, but looking back, I benefited hugely from working for free because it helped me find my true passion.",
        "B": "I've always known I wanted to become a teacher, so there was never any need to consider other career paths. I studied education at university, and last term I did my practical training as an intern in a local school. Although the workload was heavier than expected, I was enthusiastic throughout my training and enjoyed every single moment in the classroom. The children and the atmosphere confirmed I'd made the right decision, and I certainly won't change my career.",
        "C": "As a kid, I often helped my neighbor—a plumber—with manual work like measuring pipes, fastening screws, and using heavy tools. Working with my hands felt very natural to me, so I decided to study for two years at university to become an electrician. However, now that I see some short, two-month training courses available, I regret spending so much time on my degree and wish I could have finished my training much earlier to start earning sooner.",
        "D": "After I graduated, I found out that getting my first job was really difficult. I sent out many applications, but I kept getting rejected because I had no experience. Finally, I got a freelance job at a gaming company. It's a mix of working from home and going to the office, with a very flexible schedule — I usually work at home in the evenings, while my colleagues work during the day. It's not a normal 9-to-5 job, but I really like the freedom it gives me."
      },
      "questions": [
        {
          "q": "Who thinks it was hard to get the first job?",
          "ans": "D",
          "vi": "Ai cho rằng tìm công việc đầu tiên rất khó?",
          "why": "Person D: \"getting my first job was really difficult\", \"I kept getting rejected because I had no experience\"."
        },
        {
          "q": "Who thinks they benefited from working for free?",
          "ans": "A",
          "vi": "Ai cho rằng mình được lợi từ việc làm không công?",
          "why": "Person A: \"I benefited hugely from working for free\" (volunteer programs)."
        },
        {
          "q": "Who thinks their training was too long?",
          "ans": "C",
          "vi": "Ai cho rằng quá trình đào tạo của mình quá dài?",
          "why": "Person C: \"I regret spending so much time on my degree\", \"wish I could have finished my training much earlier\"."
        },
        {
          "q": "Who did not want to change to other careers?",
          "ans": "B",
          "vi": "Ai không muốn đổi sang nghề khác?",
          "why": "Person B: \"there was never any need to consider other career paths\", \"I certainly won't change my career\"."
        },
        {
          "q": "Who enjoys working in a flexible work environment?",
          "ans": "D",
          "vi": "Ai thích làm việc trong môi trường linh hoạt?",
          "why": "Person D: \"with a very flexible schedule\", \"I really like the freedom it gives me\"."
        },
        {
          "q": "Who enjoyed doing things with their hands?",
          "ans": "C",
          "vi": "Ai thích làm việc bằng tay?",
          "why": "Person C: \"Working with my hands felt very natural to me\" (manual work)."
        },
        {
          "q": "Who enjoyed working when training?",
          "ans": "B",
          "vi": "Ai thích làm việc trong lúc được đào tạo?",
          "why": "Person B: \"I was enthusiastic throughout my training and enjoyed every single moment in the classroom\". BẪY: A cũng làm việc (tình nguyện) nhưng không phải đang \"training\"."
        }
      ],
      "peopleVi": {
        "A": "Khi học xong phổ thông, tôi hoàn toàn chưa biết tương lai mình sẽ ra sao. Vài người bạn khuyên tôi đi làm có lương ngay hoặc học các khóa online ngắn hạn, nhưng tôi lại chọn tham gia một số chương trình tình nguyện. Dù làm không lương, nó giúp tôi có kỹ năng thực tế, thử nhiều vai trò khác nhau và giúp đỡ những người khó khăn. Bạn bè từng nghi ngờ lựa chọn của tôi, nhưng nhìn lại, tôi đã được lợi rất nhiều từ việc làm không công vì nó giúp tôi tìm ra đam mê thật sự.",
        "B": "Tôi luôn biết mình muốn trở thành giáo viên, nên chưa bao giờ cần cân nhắc con đường nghề nghiệp khác. Tôi học ngành sư phạm ở đại học, và kỳ trước tôi đã thực tập tại một trường học địa phương. Dù khối lượng công việc nặng hơn tôi nghĩ, tôi vẫn hăng hái suốt quá trình thực tập và tận hưởng từng khoảnh khắc trong lớp học. Bọn trẻ và bầu không khí ở đó khẳng định tôi đã chọn đúng, và tôi chắc chắn sẽ không đổi nghề.",
        "C": "Hồi nhỏ, tôi thường giúp ông hàng xóm — một thợ sửa ống nước — làm các việc tay chân như đo ống, vặn ốc và dùng các dụng cụ nặng. Làm việc bằng tay rất tự nhiên với tôi, nên tôi quyết định học hai năm ở đại học để trở thành thợ điện. Tuy nhiên, giờ thấy có những khóa đào tạo ngắn chỉ hai tháng, tôi hối tiếc vì đã tốn quá nhiều thời gian cho tấm bằng và ước gì mình đã học xong sớm hơn nhiều để đi làm kiếm tiền sớm hơn.",
        "D": "Sau khi tốt nghiệp, tôi nhận ra tìm công việc đầu tiên thật sự rất khó. Tôi gửi rất nhiều hồ sơ nhưng liên tục bị từ chối vì chưa có kinh nghiệm. Cuối cùng, tôi có được một công việc tự do ở một công ty game. Công việc vừa làm ở nhà vừa đến văn phòng, với lịch làm rất linh hoạt — tôi thường làm ở nhà vào buổi tối, còn đồng nghiệp làm ban ngày. Đó không phải công việc giờ hành chính bình thường, nhưng tôi rất thích sự tự do nó mang lại."
      }
    },
    "p4head": {
      "title": "Early Australia — Choose a heading for each paragraph.",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa). Ví dụ — Đoạn 0 (Evidence preserved in unusual places): The surviving archaeological record is shaped by processes that have little to do with where people actually settled. Objects important to the history of settlement do not always survive where they first came to rest. A tool exposed on the surface can be displaced or destroyed, while another sealed under accumulated sediment may retain its context. This uneven survival affects what researchers can see. A seemingly unpromising site can yield better evidence than one that is easier to inspect.",
      "headings": [
        "No precise figures available",
        "Technology helps uncover the ocean's secret",
        "A written record of the crossing",
        "A natural barrier to resettlement",
        "A Journey made in stages",
        "The determination of the explorers through ages",
        "A new evidence to speculation",
        "Lacking both knowledge and skills"
      ],
      "paras": [
        {
          "text": "At the peak of the last ice age, sea levels were roughly 120 metres lower than today. This exposed extensive plains that have since disappeared. This did not, however, give travellers a continuous stretch of dry ground between Southeast Asia and Australia. Deep channels remained even when the distance between islands was reduced. Anyone moving far enough south would still have had to cross open water, a difficulty that no change in walking route could remove.",
          "ans": "A natural barrier to resettlement",
          "vi": "Dù mực nước biển thấp hơn, giữa châu Á và Úc vẫn còn eo biển sâu; người di cư vẫn phải vượt biển.",
          "why": "Từ khóa \"did not, however, give travellers a continuous stretch of dry ground\", \"Deep channels remained\", \"still have had to cross open water\" → biển là RÀO CẢN TỰ NHIÊN.",
          "paraVi": "Vào đỉnh điểm của kỷ băng hà gần nhất, mực nước biển thấp hơn ngày nay khoảng 120 mét. Điều này làm lộ ra những đồng bằng rộng lớn mà nay đã biến mất. Tuy nhiên, điều đó không tạo cho người đi đường một dải đất khô liền mạch giữa Đông Nam Á và Úc. Những eo biển sâu vẫn còn, kể cả khi khoảng cách giữa các đảo đã thu hẹp. Bất kỳ ai đi đủ xa về phía nam vẫn phải vượt qua vùng biển mở, một khó khăn mà không cách đổi đường đi bộ nào xóa được."
        },
        {
          "text": "A site can establish that people were present by a certain date without saying much about how many arrived. The people who left the tools may represent a single visit or successive groups returning to the same place. Nor can the size of a group be reliably calculated from the number of objects it left behind. Estimates of population and crossing frequency therefore remain approximate.",
          "ans": "No precise figures available",
          "vi": "Di chỉ cho biết có người ở đó, nhưng không cho biết có bao nhiêu người; mọi con số chỉ là ước lượng.",
          "why": "Từ khóa \"without saying much about how many arrived\", \"Nor can the size of a group be reliably calculated\", \"remain approximate\" → KHÔNG CÓ SỐ LIỆU CHÍNH XÁC.",
          "paraVi": "Một di chỉ có thể xác định rằng con người đã có mặt trước một thời điểm nào đó, nhưng không nói được nhiều về số người đã đến. Những người để lại công cụ có thể chỉ đến một lần, hoặc là nhiều nhóm nối tiếp nhau quay lại cùng một chỗ. Cũng không thể tính chắc chắn quy mô một nhóm dựa trên số đồ vật họ để lại. Vì vậy, các ước tính về dân số và tần suất vượt biển vẫn chỉ là gần đúng."
        },
        {
          "text": "Evidence of occupation at some northern sites has been dated to tens of thousands of years ago. An artefact recovered from a layer older than researchers expected can reopen an apparently settled question. It does not identify the route its makers took, but it may oblige researchers to consider routes that had previously seemed unlikely. The significance of a find lies partly in the new possibilities it makes reasonable to explore.",
          "ans": "A new evidence to speculation",
          "vi": "Một hiện vật cổ hơn dự kiến mở lại câu hỏi tưởng đã xong và khiến người ta suy đoán thêm các tuyến đường mới.",
          "why": "Từ khóa \"older than researchers expected\", \"reopen an apparently settled question\", \"the new possibilities it makes reasonable to explore\" → bằng chứng MỚI dẫn tới SUY ĐOÁN.",
          "paraVi": "Dấu vết cư trú ở một số di chỉ phía bắc đã được xác định niên đại cách đây hàng chục nghìn năm. Một hiện vật được tìm thấy trong lớp đất cổ hơn các nhà nghiên cứu dự đoán có thể mở lại một câu hỏi tưởng như đã có lời đáp. Nó không cho biết những người làm ra nó đã đi tuyến đường nào, nhưng có thể buộc các nhà nghiên cứu xem xét những tuyến trước đây có vẻ khó xảy ra. Ý nghĩa của một phát hiện nằm một phần ở những khả năng mới mà nó khiến việc tìm hiểu trở nên hợp lý."
        },
        {
          "text": "The voyage is often pictured as one departure followed by one arrival. A more plausible reconstruction involves a succession of shorter moves, with periods of settlement between them. What looked like an endpoint to one generation may have been the starting point for another. Reaching Australia could therefore have been the cumulative result of journeys taken at different times.",
          "ans": "A Journey made in stages",
          "vi": "Việc đến Úc có lẽ không phải một chuyến đi duy nhất mà là nhiều chặng ngắn qua nhiều thế hệ.",
          "why": "Từ khóa \"a succession of shorter moves\", \"periods of settlement between them\", \"the cumulative result of journeys\" → hành trình đi THEO TỪNG CHẶNG.",
          "paraVi": "Chuyến đi thường được hình dung là một lần khởi hành rồi một lần đến nơi. Một cách tái hiện hợp lý hơn là chuỗi những chặng di chuyển ngắn, xen giữa là những thời kỳ định cư. Điều mà một thế hệ coi là điểm cuối có thể lại là điểm xuất phát của thế hệ sau. Vì vậy, việc đến được Úc có thể là kết quả cộng dồn của những chuyến đi diễn ra vào những thời điểm khác nhau."
        },
        {
          "text": "Much of the coast once available to travellers now lies beneath the sea. Instead of relying solely on finds made on dry land, researchers can use sonar to map the submerged terrain. Unlike a depth reading at a single point, a sonar survey can reveal the outlines of entire landforms. Computer models then help identify former river mouths and sheltered bays where people might have stopped. The survey does not prove occupation, but it gives divers much better places to look.",
          "ans": "Technology helps uncover the ocean's secret",
          "vi": "Sóng âm (sonar) và mô hình máy tính giúp vẽ lại vùng bờ biển cũ nay đã chìm dưới biển.",
          "why": "Từ khóa \"use sonar to map the submerged terrain\", \"a sonar survey\", \"Computer models\" → CÔNG NGHỆ giúp khám phá bí mật dưới BIỂN.",
          "paraVi": "Phần lớn vùng bờ biển mà người xưa từng đi qua nay đã nằm dưới đáy biển. Thay vì chỉ dựa vào những phát hiện trên đất liền, các nhà nghiên cứu có thể dùng sóng âm (sonar) để lập bản đồ địa hình bị chìm. Không giống việc đo độ sâu ở một điểm, một cuộc khảo sát bằng sonar có thể cho thấy đường nét của cả một dạng địa hình. Sau đó, mô hình máy tính giúp xác định những cửa sông và vịnh kín gió trước đây, nơi con người có thể đã dừng chân. Khảo sát không chứng minh được đã có người ở, nhưng nó cho thợ lặn những chỗ đáng tìm hơn nhiều."
        },
        {
          "text": "It is possible to draw the shortest crossing on a map without knowing what it took to make it. Few early boats survive, and there is substantial uncertainty about how they were built, steered or provisioned. A crossing that appears manageable to a modern navigator tells us little about the practical experience or equipment available to the earliest travellers.",
          "ans": "Lacking both knowledge and skills",
          "vi": "Ta biết đường vượt biển ngắn nhất, nhưng không biết thuyền thời đó được đóng, lái ra sao, hay người đi có kinh nghiệm, dụng cụ gì.",
          "why": "Từ khóa \"without knowing what it took to make it\", \"substantial uncertainty about how they were built, steered or provisioned\", \"practical experience or equipment\" → thiếu cả HIỂU BIẾT (về thuyền) lẫn KỸ NĂNG, kinh nghiệm. BẪY: \"draw the shortest crossing on a map\" gợi \"A written record of the crossing\", nhưng đó là bản đồ người nay vẽ, không phải ghi chép thời ấy.",
          "paraVi": "Ta có thể vẽ đường vượt biển ngắn nhất trên bản đồ mà không biết cần những gì để thực hiện nó. Rất ít chiếc thuyền thời đầu còn sót lại, và có rất nhiều điều không chắc chắn về cách chúng được đóng, được lái hay được chuẩn bị lương thực. Một chuyến vượt biển trông có vẻ khả thi với một người đi biển hiện đại hầu như không cho ta biết gì về kinh nghiệm thực tế hay dụng cụ mà những người đi đầu tiên có được."
        },
        {
          "text": "People continued to attempt journeys into unfamiliar waters long after the first settlements were established. The vessels, purposes and sources of support changed, but there were still occasions when a crew had to press on without knowing what conditions lay ahead. Read across different periods, their accounts show a recurring willingness to persist despite setbacks.",
          "ans": "The determination of the explorers through ages",
          "vi": "Qua nhiều thời kỳ, người đi biển vẫn tiếp tục ra những vùng biển lạ và kiên trì bất chấp khó khăn.",
          "why": "Từ khóa \"continued to attempt journeys\", \"press on without knowing what conditions lay ahead\", \"a recurring willingness to persist despite setbacks\" → QUYẾT TÂM của nhà thám hiểm QUA CÁC THỜI ĐẠI. BẪY: có chữ \"journeys\" nhưng không nói đi theo chặng (đoạn 4); \"their accounts\" gợi \"A written record of the crossing\", nhưng ý chính là sự kiên trì.",
          "paraVi": "Con người vẫn tiếp tục thử đi vào những vùng biển xa lạ rất lâu sau khi các khu định cư đầu tiên được lập. Thuyền bè, mục đích và nguồn hỗ trợ đã thay đổi, nhưng vẫn có những lúc một đoàn thủy thủ phải tiến lên mà không biết điều kiện phía trước ra sao. Đọc qua các thời kỳ khác nhau, những ghi chép của họ cho thấy một tinh thần kiên trì lặp đi lặp lại bất chấp thất bại."
        }
      ]
    }
  },
  {
    "id": "Đề 5",
    "p1": {
      "title": "Read the email from Janice to her friend. Choose one word from the list for each gap. The first one is done for you.",
      "sample": "Hi Mia, How are you doing (example) these days?",
      "gaps": [
        {
          "pre": "I",
          "ans": "love",
          "opts": ["live", "love", "hate"],
          "post": "the new area where I live now because it's so peaceful.",
          "vi": "Tôi rất thích khu vực mới nơi tôi đang sống vì nó rất yên bình.",
          "why": "Sau chủ ngữ \"I\" cần động từ. \"because it's so peaceful\" (vì rất yên bình) là lý do tích cực → \"love\" = rất thích."
        },
        {
          "pre": "I have a modern kitchen, but it's very",
          "ans": "small",
          "opts": ["big", "quickly", "small"],
          "post": "and lacks space.",
          "vi": "Tôi có một căn bếp hiện đại, nhưng nó rất nhỏ và thiếu chỗ.",
          "why": "Sau \"it's very\" cần tính từ. \"but\" báo ý trái với \"modern\", và \"lacks space\" (thiếu chỗ) → \"small\" = nhỏ."
        },
        {
          "pre": "To earn a living, I work at a local",
          "ans": "shop",
          "opts": ["shop", "school", "bank"],
          "post": "and sell clothes.",
          "vi": "Để kiếm sống, tôi làm ở một cửa hàng gần nhà và bán quần áo.",
          "why": "\"work at a local + nơi chốn\". \"sell clothes\" (bán quần áo) → nơi làm là \"shop\" = cửa hàng."
        },
        {
          "pre": "Every day, I have the chance to talk to many",
          "ans": "people",
          "opts": ["person", "people", "places"],
          "post": "from different places.",
          "vi": "Mỗi ngày, tôi có dịp nói chuyện với nhiều người đến từ nhiều nơi khác nhau.",
          "why": "\"many + danh từ số nhiều\", \"talk to\" + người → \"people\" (số nhiều của person)."
        },
        {
          "pre": "I am on holiday next week, so I am excited to",
          "ans": "visit",
          "opts": ["meet", "come", "visit"],
          "post": "you soon.",
          "vi": "Tuần sau tôi được nghỉ, nên tôi rất háo hức được sớm đến thăm bạn.",
          "why": "\"excited to + động từ nguyên thể\". Được nghỉ nên đi thăm bạn → \"visit you\" = đến thăm bạn."
        }
      ]
    },
    "p2": {
      "title": "New Café in Town — Put the sentences in the right order.",
      "sample": "0. There was a new café in town so I decided to give it a try.",
      "correct": [
        "When I arrived, the place was very crowded, and the staff were working hard on their first day.",
        "Even though it was crowded, they found me a nice table and brought me a menu.",
        "When I first looked at the menu, I was disappointed since I hoped to see a variety of dishes.",
        "I had to choose one of those, so I decided to choose the most expensive sandwich.",
        "It was really good with cheese topping, and I would definitely go back to this place."
      ],
      "ex": [
        {
          "vi": "Khi tôi đến, quán rất đông, và nhân viên làm việc vất vả trong ngày đầu tiên.",
          "why": "\"When I arrived\" = lúc vừa tới, nối tiếp \"decided to give it a try\" ở câu 0."
        },
        {
          "vi": "Dù đông, họ vẫn tìm cho tôi một bàn đẹp và mang thực đơn ra.",
          "why": "\"Even though it was crowded\" trỏ về \"very crowded\" ở câu trước."
        },
        {
          "vi": "Khi nhìn thực đơn lần đầu, tôi thất vọng vì mong có nhiều món đa dạng.",
          "why": "\"the menu\" vừa được mang ra ở câu trước → phản ứng khi xem thực đơn."
        },
        {
          "vi": "Tôi phải chọn một trong số đó, nên quyết định chọn chiếc bánh mì kẹp đắt nhất.",
          "why": "\"one of those\" trỏ về số ít món trong thực đơn → hành động chọn món."
        },
        {
          "vi": "Nó thực sự ngon với lớp phô mai phủ trên, và chắc chắn tôi sẽ quay lại nơi này.",
          "why": "\"It\" trỏ về chiếc bánh vừa chọn → đánh giá, kết bằng ý sẽ quay lại."
        }
      ]
    },
    "p3": {
      "title": "End of the Term Project — Put the sentences in the right order.",
      "sample": "0. This year we have studied several chapters about local history.",
      "correct": [
        "Your end of term project needs to focus on at least two of them.",
        "It has to include relevant pictures and your own written text about the topic.",
        "You then have to use these pictures and your written work to create a presentation for the class.",
        "This talk will give your key points and it should be around five minutes.",
        "After this time, other students will be able to ask some questions and you will answer those."
      ],
      "ex": [
        {
          "vi": "Dự án cuối kỳ của bạn cần tập trung vào ít nhất hai chương trong số đó.",
          "why": "\"two of them\" trỏ về \"several chapters\" ở câu 0."
        },
        {
          "vi": "Nó phải có hình ảnh liên quan và phần viết của riêng bạn về chủ đề.",
          "why": "\"It\" trỏ về \"your end of term project\". Câu này giới thiệu \"pictures\" và \"written text\" lần đầu."
        },
        {
          "vi": "Sau đó bạn phải dùng những hình ảnh này và bài viết để làm một bài thuyết trình cho cả lớp.",
          "why": "\"then\" + \"these pictures\" và \"your written work\" trỏ về câu trước → phải đứng sau câu \"It has to include...\"."
        },
        {
          "vi": "Bài nói này sẽ trình bày các ý chính của bạn và nên dài khoảng năm phút.",
          "why": "\"This talk\" trỏ về \"a presentation for the class\" ở câu trước."
        },
        {
          "vi": "Sau thời gian này, các bạn khác sẽ được đặt câu hỏi và bạn sẽ trả lời.",
          "why": "\"After this time\" trỏ về \"around five minutes\" ở câu trước → bước cuối: hỏi đáp."
        }
      ]
    },
    "p4match": {
      "intro": "Four people respond in the comments section of an online magazine article about Volunteering. Read the texts and then answer the questions below.",
      "people": {
        "A": "My job keeps me so tied up that taking even a couple of hours off work for community service is almost out of the question. I know some people manage to build houses or travel abroad to help out, but my schedule just doesn't allow it. Luckily, my position pays quite well, so I prefer setting aside a fixed monthly sum for charities instead. In my view, providing financial aid to local families in need is just as meaningful as hands-on work, especially for people who lack spare time.",
        "B": "A lot of people love going overseas for volunteer trips, but if we're being honest, many of them just want an excuse to travel and post photos of new cultures. I think our time is far better spent right where we live. Every town has elderly residents and struggling families who need a helping hand. Sitting down to chat with them not only supports our neighborhood, but also gives us a fascinating look into local history, old traditions, and the cultural roots of different generations.",
        "C": "Now that I've retired, I like keeping active rather than sitting at home all day. Joining an organized aid group to construct low-cost housing has been brilliant for me—the heavy manual labor actually keeps my body fit and improves my overall health much better than a gym membership! On top of that, our construction projects often take us to remote regions and different countries, giving me a fantastic chance to experience diverse cultures and see the world while staying physically active.",
        "D": "My mother is heavily involved in a local charity and kept pushing me to join her team, but local projects just don't appeal to me. I've always set my sights on volunteering abroad instead. Working with international teams gives me the exact environment I need to polish my soft skills and build a solid foundation for my future career. Plus, meeting like-minded people from different backgrounds allows me to widen my professional network and make lasting friendships along the way."
      },
      "questions": [
        {
          "q": "Who thinks it is a way to travel?",
          "ans": "C",
          "vi": "Ai cho rằng tình nguyện là một cách để đi du lịch?",
          "why": "C: \"take us to remote regions and different countries\", \"see the world\" — tình nguyện giúp C đi khắp nơi. BẪY: B có chữ ‘an excuse to travel’ nhưng B CHÊ những người đi tình nguyện chỉ để du lịch."
        },
        {
          "q": "Who wants to make new friends?",
          "ans": "D",
          "vi": "Ai muốn kết bạn mới?",
          "why": "D: \"meeting like-minded people\", \"make lasting friendships along the way\"."
        },
        {
          "q": "Who helps support charity work with money?",
          "ans": "A",
          "vi": "Ai hỗ trợ công việc từ thiện bằng tiền?",
          "why": "A: \"setting aside a fixed monthly sum for charities\", \"providing financial aid\" — đóng góp tiền hằng tháng."
        },
        {
          "q": "Who thinks it should help the local community?",
          "ans": "B",
          "vi": "Ai cho rằng tình nguyện nên giúp cộng đồng địa phương?",
          "why": "B: \"our time is far better spent right where we live\", \"supports our neighborhood\". BẪY: A có nhắc ‘local families’ nhưng ý chính của A là góp tiền; D thì nói ‘local projects just don't appeal to me’."
        },
        {
          "q": "Who wants to enhance their future career?",
          "ans": "D",
          "vi": "Ai muốn nâng cao sự nghiệp tương lai?",
          "why": "D: \"polish my soft skills\", \"build a solid foundation for my future career\"."
        },
        {
          "q": "Who thinks it can improve knowledge about culture?",
          "ans": "B",
          "vi": "Ai cho rằng tình nguyện giúp hiểu biết thêm về văn hóa?",
          "why": "B: \"a fascinating look into local history, old traditions, and the cultural roots\" — trò chuyện với người già giúp hiểu văn hóa. BẪY: C cũng nhắc ‘experience diverse cultures’, nhưng đó là phần phụ của việc đi du lịch (câu 1) và giữ sức khỏe (câu 7)."
        },
        {
          "q": "Who thinks volunteering helps improve physical health?",
          "ans": "C",
          "vi": "Ai cho rằng tình nguyện giúp cải thiện sức khỏe thể chất?",
          "why": "C: \"keeps my body fit and improves my overall health\", \"staying physically active\"."
        }
      ],
      "peopleVi": {
        "A": "Công việc khiến tôi bận đến mức xin nghỉ dù chỉ vài tiếng để làm việc cộng đồng cũng gần như là không thể. Tôi biết có người xoay xở được để đi xây nhà hoặc ra nước ngoài giúp đỡ, nhưng lịch của tôi không cho phép. May là vị trí của tôi lương khá cao, nên tôi thích để dành một khoản cố định mỗi tháng cho các tổ chức từ thiện. Theo tôi, hỗ trợ tài chính cho các gia đình khó khăn ở địa phương cũng ý nghĩa không kém việc trực tiếp xắn tay vào làm, nhất là với những người không có thời gian rảnh.",
        "B": "Nhiều người thích ra nước ngoài đi tình nguyện, nhưng thật lòng mà nói, nhiều người trong số đó chỉ muốn có cớ để đi du lịch và đăng ảnh về những nền văn hóa mới. Tôi nghĩ thời gian của chúng ta dùng ngay tại nơi mình sống thì tốt hơn nhiều. Thị trấn nào cũng có người già và những gia đình khó khăn cần được giúp một tay. Ngồi xuống trò chuyện với họ không chỉ hỗ trợ khu phố của chúng ta mà còn cho ta một cái nhìn thú vị về lịch sử địa phương, truyền thống xưa và cội nguồn văn hóa của các thế hệ.",
        "C": "Giờ đã nghỉ hưu, tôi thích vận động hơn là ngồi ở nhà cả ngày. Tham gia một nhóm cứu trợ có tổ chức để xây nhà giá rẻ thật tuyệt với tôi: lao động chân tay nặng nhọc giúp cơ thể tôi khỏe mạnh và cải thiện sức khỏe tổng thể tốt hơn nhiều so với tập gym! Hơn nữa, các dự án xây dựng của chúng tôi thường đưa chúng tôi đến những vùng xa xôi và nhiều quốc gia khác nhau, cho tôi cơ hội tuyệt vời để trải nghiệm các nền văn hóa đa dạng và đi khắp thế giới trong khi vẫn giữ được sự năng động.",
        "D": "Mẹ tôi rất gắn bó với một tổ chức từ thiện ở địa phương và cứ thúc tôi tham gia nhóm của bà, nhưng các dự án địa phương không hấp dẫn tôi. Tôi luôn đặt mục tiêu đi tình nguyện ở nước ngoài. Làm việc với các nhóm quốc tế cho tôi đúng môi trường cần thiết để trau dồi kỹ năng mềm và xây nền tảng vững chắc cho sự nghiệp tương lai. Thêm vào đó, gặp gỡ những người cùng chí hướng từ nhiều hoàn cảnh khác nhau giúp tôi mở rộng mạng lưới quan hệ nghề nghiệp và có những tình bạn lâu bền trên đường đi."
      }
    },
    "p4head": {
      "title": "The Film Critic — Choose a heading for each paragraph.",
      "note": "Có 1 tiêu đề bạn sẽ không dùng (1 tiêu đề thừa). Ví dụ — Đoạn 0 (Writing against the clock): When a preview ends late in the evening, a critic may have less than an hour to send a review. There is rarely time to watch a scene again or set the draft aside until morning. The writer has to decide which observations can be supported from the notes and turn them into an article before the editor closes the next edition.",
      "headings": [
        "Why word of mouth can be the strongest recommendation",
        "Critics do not always get it right",
        "Places for discussion",
        "Keeping reviews independent",
        "The power to influence others",
        "How cinema and its audiences changed",
        "The knowledge behind a review",
        "How star ratings are decided"
      ],
      "paras": [
        {
          "text": "As cinema developed, the questions people asked about films changed with it. An early audience could be impressed by the sight of an ordinary street projected on a screen. Once such images became familiar, viewers began paying more attention to how shots were arranged to tell a story. The arrival of spoken dialogue brought a fresh set of expectations, and later styles of filmmaking changed them again. A review from an earlier era can therefore tell us what audiences of its time found remarkable, as well as what they watched.",
          "ans": "How cinema and its audiences changed",
          "vi": "Điện ảnh phát triển thì khán giả cũng thay đổi điều họ mong đợi ở phim.",
          "why": "Từ khóa \"As cinema developed\", \"changed with it\", \"a fresh set of expectations\" → điện ảnh và khán giả THAY ĐỔI qua thời gian.",
          "paraVi": "Khi điện ảnh phát triển, những câu hỏi người ta đặt ra về phim cũng thay đổi theo. Khán giả thời đầu có thể bị ấn tượng chỉ vì thấy một con phố bình thường được chiếu lên màn ảnh. Khi những hình ảnh như vậy đã quen thuộc, người xem bắt đầu chú ý hơn đến cách các cảnh quay được sắp xếp để kể chuyện. Sự xuất hiện của lời thoại mang đến những kỳ vọng mới, và các phong cách làm phim về sau lại thay đổi chúng lần nữa. Vì vậy, một bài phê bình từ thời trước có thể cho ta biết khán giả thời đó thấy điều gì đáng chú ý, chứ không chỉ họ đã xem gì."
        },
        {
          "text": "A reviewer who has seen many courtroom dramas may recognise a familiar trick before the first witness speaks. Another, with a background in music, may hear the score quietly preparing the audience for an unexpected ending. Neither observation comes simply from having a better seat or paying closer attention on the day. Each draws on a body of knowledge built up over time. A thoughtful review makes that knowledge useful to ordinary viewers by showing how a particular choice affects the scene, rather than assuming everyone already understands it.",
          "ans": "The knowledge behind a review",
          "vi": "Nhà phê bình nhận ra điều người thường bỏ qua nhờ vốn hiểu biết tích lũy lâu năm.",
          "why": "Từ khóa \"a background in music\", \"a body of knowledge built up over time\" → KIẾN THỨC đứng sau bài phê bình.",
          "paraVi": "Một nhà phê bình đã xem nhiều phim về tòa án có thể nhận ra một thủ thuật quen thuộc ngay trước khi nhân chứng đầu tiên lên tiếng. Một người khác, có nền tảng về âm nhạc, có thể nghe ra phần nhạc nền đang lặng lẽ chuẩn bị cho khán giả một cái kết bất ngờ. Cả hai nhận xét đó đều không đơn giản đến từ việc ngồi ghế tốt hơn hay chú ý kỹ hơn hôm đó. Mỗi nhận xét đều dựa trên một vốn kiến thức tích lũy theo thời gian. Một bài phê bình sâu sắc giúp kiến thức ấy hữu ích với người xem bình thường bằng cách chỉ ra một lựa chọn cụ thể ảnh hưởng đến cảnh phim thế nào, thay vì cho rằng ai cũng đã hiểu."
        },
        {
          "text": "A critic can give clear reasons for a judgement and still fail to see what later audiences will value. A slow opening may be dismissed as unnecessary on a first viewing, only to turn out to be essential once the ending is known. Sometimes a film dismissed on release finds a new audience whose experience changes how it is understood. This does not make every negative review unfair. It does show why the earliest verdict, however confidently expressed, should never be treated as the final word.",
          "ans": "Critics do not always get it right",
          "vi": "Nhà phê bình có lý lẽ rõ ràng nhưng vẫn có thể đánh giá sai điều khán giả sau này coi trọng.",
          "why": "Từ khóa \"still fail to see\", \"a film dismissed on release finds a new audience\", \"never be treated as the final word\" → nhà phê bình không phải lúc nào cũng ĐÚNG.",
          "paraVi": "Một nhà phê bình có thể đưa ra lý do rõ ràng cho nhận định của mình mà vẫn không nhìn ra điều khán giả về sau sẽ coi trọng. Một đoạn mở đầu chậm có thể bị gạt đi là thừa trong lần xem đầu, rồi hóa ra lại thiết yếu khi đã biết cái kết. Đôi khi một bộ phim bị chê lúc ra mắt lại tìm được lớp khán giả mới, và trải nghiệm của họ thay đổi cách bộ phim được hiểu. Điều này không có nghĩa mọi bài chê đều bất công. Nhưng nó cho thấy vì sao nhận định đầu tiên, dù được nói ra tự tin đến đâu, cũng không bao giờ nên được coi là lời cuối cùng."
        },
        {
          "text": "Sometimes a single line in a review can change what happens to a film. A small cinema with a nearly empty evening programme may add a screening after a respected writer recommends a release that had received little publicity. The effect can reach beyond ticket sales. A director whose work receives serious attention may find it easier to persuade someone to finance another project. An article written as one person's response can therefore shape decisions made by audiences, cinema managers and even people within the industry.",
          "ans": "The power to influence others",
          "vi": "Chỉ một câu trong bài phê bình cũng có thể ảnh hưởng đến khán giả, rạp phim và cả người trong ngành.",
          "why": "Từ khóa \"a single line in a review can change\", \"persuade someone to finance\", \"shape decisions\" → SỨC ẢNH HƯỞNG đến người khác.",
          "paraVi": "Đôi khi chỉ một câu trong bài phê bình cũng có thể thay đổi số phận một bộ phim. Một rạp nhỏ có lịch chiếu buổi tối gần như trống có thể thêm một suất sau khi một cây bút có uy tín giới thiệu một bộ phim ít được quảng bá. Tác động có thể vượt ra ngoài doanh thu vé. Một đạo diễn có tác phẩm được chú ý nghiêm túc có thể dễ thuyết phục ai đó tài trợ cho dự án tiếp theo hơn. Vì thế, một bài viết thể hiện cảm nhận của một người có thể định hình quyết định của khán giả, người quản lý rạp và cả những người trong ngành."
        },
        {
          "text": "Some cinemas and film societies set aside time for people to stay after the screening. A critic may open the conversation with a question about a scene that divided the room. The most interesting moment often comes when someone in the audience offers an explanation the speaker had never considered. In that setting, the review becomes a starting point for an exchange. A written verdict may tell readers what one person thought, while a shared space gives them room to test their own readings with others.",
          "ans": "Places for discussion",
          "vi": "Một số rạp và câu lạc bộ phim dành thời gian sau buổi chiếu để mọi người cùng thảo luận.",
          "why": "Từ khóa \"stay after the screening\", \"open the conversation\", \"a starting point for an exchange\", \"a shared space\" → NƠI để THẢO LUẬN. BẪY: \"A written verdict\" gợi chấm sao, nhưng đoạn này không nói cách cho điểm.",
          "paraVi": "Một số rạp chiếu phim và câu lạc bộ điện ảnh dành thời gian để mọi người ở lại sau buổi chiếu. Nhà phê bình có thể mở đầu cuộc trò chuyện bằng một câu hỏi về một cảnh khiến cả phòng chia rẽ ý kiến. Khoảnh khắc thú vị nhất thường đến khi một khán giả đưa ra một cách giải thích mà người nói chưa từng nghĩ tới. Trong bối cảnh đó, bài phê bình trở thành điểm khởi đầu cho một cuộc trao đổi. Một nhận định viết ra có thể cho người đọc biết một người nghĩ gì, còn một không gian chung cho họ chỗ để thử cách hiểu của mình với người khác."
        },
        {
          "text": "A reviewer may receive an invitation to a festival from the company promoting a film. The offer can make it possible to attend, but it also raises a question about how freely the reviewer can respond afterwards. Some publications choose to pay their own travel costs. Others tell readers who covered the visit and leave the judgement entirely to the writer. The underlying concern is whether a favour, a friendship or the promise of another invitation could quietly change what appears in print.",
          "ans": "Keeping reviews independent",
          "vi": "Nhận lời mời từ công ty quảng bá phim có thể làm bài phê bình mất khách quan; báo chí tìm cách giữ độc lập.",
          "why": "Từ khóa \"how freely the reviewer can respond\", \"pay their own travel costs\", \"quietly change what appears in print\" → giữ bài phê bình ĐỘC LẬP.",
          "paraVi": "Một nhà phê bình có thể nhận lời mời dự liên hoan phim từ chính công ty đang quảng bá bộ phim. Lời mời đó giúp họ có thể tham dự, nhưng cũng đặt ra câu hỏi về việc sau đó họ có thể nhận xét tự do đến đâu. Một số tờ báo chọn tự trả chi phí đi lại. Số khác cho độc giả biết ai đã chi trả chuyến đi và để người viết hoàn toàn tự đánh giá. Mối lo cốt lõi là liệu một ân huệ, một mối quan hệ thân thiết hay lời hứa về một lời mời khác có thể lặng lẽ thay đổi những gì được đăng lên hay không."
        },
        {
          "text": "For many viewers, the recommendation that finally settles the choice comes from someone they know. A colleague who usually dislikes long films might insist that this one is worth the time, or a friend might explain why a story reminded them of home. Such advice carries weight because the listener knows how that person's tastes compare with their own. A published review can provide useful context, but a conversation about what stayed with a trusted friend can give the most persuasive reason to go.",
          "ans": "Why word of mouth can be the strongest recommendation",
          "vi": "Lời giới thiệu từ người quen thường thuyết phục nhất, hơn cả bài phê bình đăng báo.",
          "why": "Từ khóa \"comes from someone they know\", \"Such advice carries weight\", \"the most persuasive reason to go\" → truyền miệng là lời giới thiệu MẠNH NHẤT.",
          "paraVi": "Với nhiều người xem, lời giới thiệu cuối cùng quyết định lựa chọn của họ đến từ một người họ quen. Một đồng nghiệp vốn không thích phim dài có thể khăng khăng rằng phim này đáng thời gian, hoặc một người bạn có thể giải thích vì sao câu chuyện khiến họ nhớ nhà. Lời khuyên như vậy có trọng lượng vì người nghe biết gu của người đó so với gu của mình thế nào. Một bài phê bình đăng báo có thể cung cấp bối cảnh hữu ích, nhưng một cuộc trò chuyện về điều đọng lại với một người bạn tin cậy có thể đưa ra lý do thuyết phục nhất để đi xem."
        }
      ]
    }
  }
];
/* ---- Part 4 (chọn tiêu đề): từ khóa → nghĩa tiếng Việt → nghĩa đáp án. Khóa = số đề gốc.
   headVi: nghĩa từng tiêu đề (kể cả tiêu đề thừa). kw[i] = các từ khóa của đoạn i: [cụm trong đoạn, nghĩa] hoặc [cụm, ghi chú, 1] = BẪY.
   Cụm không phải bẫy được tô đậm trong đoạn văn khi xem đáp án (cụm phải trùng nguyên văn; "…" tách thành nhiều cụm). */
const P4KW={
16:{headVi:{"A disturbing revelation":"Một sự thật gây sốc được phơi bày","An intimate relationship":"Một mối quan hệ gần gũi","The history of mountain rescue teams":"Lịch sử các đội cứu hộ trên núi","A unique sense of achievement":"Cảm giác thành tựu đặc biệt","A wrong priority":"Một ưu tiên sai lầm","Publicising one's achievements":"Công khai thành tích của mình","A new focus on sustainability":"Sự chú trọng mới vào tính bền vững","Our changing perceptions toward mountains":"Cách nhìn của chúng ta về núi đang thay đổi"},
kw:[
[["What has fundamentally transformed over time","Điều đã thay đổi tận gốc theo thời gian"],["earlier explorers","những nhà thám hiểm ngày xưa"],["modern climbers","người leo núi ngày nay"]],
[["personal triumph","chiến thắng bản thân"],["profound sense of enlightenment","cảm giác giác ngộ sâu sắc"],["that unique feeling","cảm giác độc nhất ấy"]],
[["record and share the moment","ghi lại và chia sẻ khoảnh khắc"],["documented their achievements","ghi chép lại thành tích"],["uploaded for global audiences","đăng lên cho khán giả toàn cầu"]],
[["obsession with the summit","nỗi ám ảnh phải lên đỉnh"],["fundamentally misplaced","sai chỗ về căn bản (= ưu tiên sai)"],["overlook","bỏ qua, bỏ lỡ"]],
[["sent shockwaves","gây chấn động"],["laid bare the stark reality","phơi bày sự thật phũ phàng"],["severe overcrowding","quá tải nghiêm trọng"],["transformed public perception","Gợi \"Our changing perceptions\", nhưng ý chính là bức ảnh PHƠI BÀY sự thật gây sốc",1]],
[["the fault lies not with the activity itself, but with human behavior","lỗi không nằm ở hoạt động mà ở hành vi con người"],["preserve","bảo tồn"],["eco-conscious approach","cách làm có ý thức bảo vệ môi trường"],["future generations","thế hệ tương lai"]],
[["enduring partners","những người bạn đồng hành lâu bền"],["a cherished old friend","một người bạn cũ thân thương"],["respectful visit","chuyến thăm đầy trân trọng"],["trophies to be claimed","Đứng sau \"Rather than\" = ý tác giả BÁC BỎ, không phải chuyện thành tích",1]]]},
17:{headVi:{"Benefits of employees":"Lợi ích cho nhân viên","Negative effects on productivity":"Tác động xấu đến năng suất","Unforeseen challenges for employees":"Khó khăn không lường trước cho nhân viên","A way of life now out-of-date":"Một lối sống/cách làm nay đã lỗi thời","Unfair plan for some people":"Kế hoạch bất công với một số người","Alternative solutions worth considering":"Các giải pháp thay thế đáng cân nhắc","Difficult to give up old habits":"Khó bỏ thói quen cũ","Undesirable financial consequences":"Hậu quả tài chính không mong muốn"},
kw:[
[["more than a century ago","hơn một thế kỷ trước"],["ill-suited to modern professional life","không phù hợp với công việc hiện đại"],["requires a fundamental redesign","cần thiết kế lại tận gốc"]],
[["clear personal advantages for staff","lợi ích cá nhân rõ ràng cho nhân viên"],["far greater flexibility","linh hoạt hơn nhiều"],["much-needed room to balance","khoảng trống rất cần để cân bằng"]],
[["profitability inevitably suffers","lợi nhuận chắc chắn bị ảnh hưởng"],["revenue figures had fallen","doanh thu đã giảm"],["financial hazards","rủi ro tài chính"],["overall productivity drops","Có chữ \"productivity\" nhưng trọng tâm là TIỀN → không chọn \"Negative effects on productivity\"",1]],
[["temporary novelty","sự mới mẻ nhất thời"],["stress and exhaustion","căng thẳng và kiệt sức"],["dismiss staff","sa thải nhân viên"]],
[["adhering to a five-day routine","bám theo thói quen làm 5 ngày"],["surprisingly difficult","khó một cách bất ngờ"],["without a structured routine","khi không có nếp sinh hoạt cố định"]],
[["cannot be applied equally","không thể áp dụng như nhau"],["exclusively to office-based roles","chỉ cho công việc văn phòng"],["a sharp divide","sự chia rẽ rõ rệt"]],
[["Rather than enforcing","Thay vì áp đặt"],["more flexible arrangements","cách sắp xếp linh hoạt hơn"],["Options such as","Các lựa chọn như"]]]},
18:{headVi:{"Labels can change perspective on people":"Cách gọi tên có thể thay đổi cách nhìn về con người","Uniformity is not always beneficial/ disadvantage":"Sự đồng nhất không phải lúc nào cũng có lợi / gây bất lợi","Gender obscured achievements":"Giới tính che khuất thành tựu","A long career showing exceptional ability":"Sự nghiệp dài cho thấy năng lực xuất sắc","Acknowledging the achievement of the pioneer":"Ghi nhận thành tựu của người tiên phong","Attempting to create a gender balance":"Nỗ lực tạo cân bằng giới","Men unfairly credited":"Nam giới được ghi công một cách bất công","Challenging traditional gender stereotypes":"Thách thức định kiến giới truyền thống"},
kw:[
[["focused on their gender rather than the rigor of their proof","chú ý giới tính thay vì độ chặt chẽ của chứng minh"],["regularly overlooked","thường xuyên bị bỏ qua"],["obscured by deep-seated cultural biases","bị che khuất bởi định kiến văn hóa ăn sâu"]],
[["one extraordinary mathematician","một nhà toán học phi thường"],["long-overdue recognition","sự công nhận lẽ ra phải có từ lâu"],["a crucial turning point","bước ngoặt quan trọng"],["clearing a path for subsequent generations","mở đường cho các thế hệ sau"]],
[["appropriated by their male counterparts","bị đồng nghiệp nam chiếm đoạt"],["published under the names of male colleagues","được xuất bản dưới tên đồng nghiệp nam"],["denial of authorship","bị chối bỏ quyền tác giả"]],
[["career spanning over forty years","sự nghiệp kéo dài hơn 40 năm"],["extraordinarily productive","làm việc năng suất phi thường"],["prolific output","số lượng công trình dồi dào"]],
[["terminology and societal categories","thuật ngữ và cách phân loại xã hội"],["Classifying a researcher","Việc xếp loại một nhà nghiên cứu"],["linguistic frameworks","khung ngôn ngữ (cách gọi)"],["transforming public perceptions","thay đổi cách công chúng nhìn nhận"]],
[["addressing historical gender disparities","giải quyết chênh lệch giới trong lịch sử"],["recruit and retain female researchers","tuyển và giữ chân nhà nghiên cứu nữ"],["a more equitable distribution","sự phân bổ công bằng hơn"]],
[["conform to a rigid, traditional standard","tuân theo một tiêu chuẩn cứng nhắc, truyền thống"],["to the detriment of scientific progress","gây hại cho tiến bộ khoa học"],["absolute conformity ultimately stifles innovation","sự rập khuôn tuyệt đối bóp nghẹt đổi mới"],["traditional","Gợi \"Challenging traditional gender stereotypes\", nhưng đoạn KHÔNG nói về giới tính",1]]]},
19:{headVi:{"Being Open to New Experiences": "Cởi mở với những trải nghiệm mới", "Creating New Tourist Destinations": "Tạo ra những điểm du lịch mới", "Environmental Concerns": "Những lo ngại về môi trường", "Getting to Know the Local Way of Life": "Tìm hiểu lối sống địa phương", "Understanding What Matters": "Hiểu điều gì là quan trọng", "A Shortage of Satisfying Travel Experiences": "Thiếu những trải nghiệm du lịch đáng hài lòng", "Famous Tourist Attractions": "Những điểm tham quan nổi tiếng", "An Alternative Way to Travel": "Một cách du lịch khác"},
kw:[
[["litter on mountain paths", "rác trên lối mòn núi"],["untreated waste in rivers", "nước thải chưa xử lý trong sông"],["notice the damage", "nhận ra sự hư hại"],["in better condition", "trong tình trạng tốt hơn"],["The expansion of popular resorts", "Gợi \"Creating New Tourist Destinations\" / \"Famous\", nhưng ý chính là Ô NHIỄM do khu nghỉ dưỡng gây ra", 1]],
[["described as ecotourism", "được gọi là du lịch sinh thái"],["responsible travel in natural areas", "du lịch có trách nhiệm ở vùng thiên nhiên"],["support conservation and benefit local residents", "hỗ trợ bảo tồn và có lợi cho dân địa phương"],["hardly new", "\"hardly\" = hầu như không → KHÔNG mới → không chọn \"Being Open to New Experiences\"", 1]],
[["dissatisfied", "không hài lòng"],["struggle to describe anything memorable", "khó kể ra điều gì đáng nhớ"],["missed the trip itself", "bỏ lỡ chính chuyến đi"],["a widely advertised itinerary", "Gợi \"Famous Tourist Attractions\", nhưng ý chính là du khách KHÔNG HÀI LÒNG", 1]],
[["give up some control", "từ bỏ phần nào sự kiểm soát"],["willing to follow an unexpected lead", "sẵn lòng theo một hướng bất ngờ"],["remembering the substitute outing", "nhớ mãi chuyến đi thay thế"],["Small tours", "Gợi \"An Alternative Way to Travel\" (đoạn 2); đoạn này nói THÁI ĐỘ cởi mở của du khách", 1]],
[["explains why a nesting area is fenced off", "giải thích vì sao khu làm tổ bị rào"],["The restriction then makes sense", "quy định khi đó trở nên hợp lý"],["a lesson about what the site needs", "bài học về những gì nơi này cần"],["eggs can cool", "Chuyện bảo vệ chim gợi \"Environmental Concerns\", nhưng ý chính là du khách HIỂU lý do", 1]],
[["talking to families between tasks", "trò chuyện với các gia đình giữa giờ làm"],["who grows the ingredients", "ai trồng nguyên liệu"],["how daily life is organised", "cuộc sống hằng ngày được tổ chức ra sao"],["on their way to a viewpoint", "Gợi \"Famous Tourist Attractions\"; đó là chuyện TRƯỚC ĐÂY, nay khách ở lại tìm hiểu đời sống làng", 1]],
[["somewhere to drive past", "nơi chỉ lái xe ngang qua"],["raised money for a raised footpath", "quyên tiền làm lối đi bộ nâng cao"],["trained six residents to lead short walks", "đào tạo sáu người dân dẫn đường"],["became a reason for people to visit the area", "trở thành lý do để người ta đến"],["appeared in regional guides", "Gợi \"Famous Tourist Attractions\", nhưng đầm lầy là điểm đến MỚI ĐƯỢC TẠO RA", 1]]]},
7:{headVi:{"The confused information": "Thông tin bị nhầm lẫn", "New research with modern technology": "Nghiên cứu mới với công nghệ hiện đại", "Different sources of food": "Các nguồn thức ăn khác nhau", "Producing honey inside the hive": "Làm mật bên trong tổ", "The complete picture": "Bức tranh toàn cảnh", "Attacking and defending": "Tấn công và phòng thủ", "Distinguish between far and near": "Phân biệt xa và gần", "Dedication to research": "Sự tận tâm với nghiên cứu"},
kw:[
[["spent decades", "dành hàng chục năm"],["demanded patience", "đòi hỏi kiên nhẫn"],["returned to the problem after a long break", "quay lại vấn đề sau thời gian dài gián đoạn"],["willingness to revisit observations", "sẵn lòng xem lại các quan sát"],["A glass observation hive", "Có chữ \"hive\" nhưng là tổ kính để QUAN SÁT, không nói làm mật → không chọn \"Producing honey inside the hive\"", 1]],
[["seemed to fit", "có vẻ khớp (nhưng thật ra sai)"],["It was tempting to conclude", "người ta dễ vội kết luận"],["had tangled two clues together", "đã trộn lẫn hai manh mối"],["why it had to change", "vì sao (cách hiểu cũ) phải thay đổi"],["placed near the hive, while the pollen collectors had travelled farther", "Có ý gần–xa nhưng chỉ để giải thích vì sao cách hiểu cũ bị NHẦM → không chọn \"far and near\" (đó là đoạn 3)", 1]],
[["just 5 metres from the hive", "chỉ cách tổ 5 mét (gần)"],["to 150 metres", "ra tới 150 mét (xa)"],["search nearby", "tìm ở gần"],["how far to fly", "phải bay bao xa"],["the change can be less clear", "Nghe giống \"confused\" nhưng chỉ nói ranh giới quanh 50 m không rõ; cả đoạn là so sánh gần–xa", 1]],
[["weak sugar solution", "dung dịch đường loãng (nguồn kém)"],["a richer supply", "nguồn dồi dào hơn"],["a promising source", "nguồn hứa hẹn"],["travel equally far", "Có nhắc khoảng cách nhưng \"Distance... is only one feature\" → ý chính là chất lượng NGUỒN thức ăn", 1]],
[["alert the colony when trouble arrives", "báo động cho đàn khi có nguy hiểm"],["Guards inspect visitors", "lính gác kiểm tra kẻ đến"],["stings an intruder", "đốt kẻ xâm nhập"],["an immediate threat", "mối đe dọa trước mắt"]],
[["a study published in 2005", "nghiên cứu công bố năm 2005"],["tiny tags", "những thẻ nhỏ gắn lên ong"],["used radar to record their flight paths", "dùng radar ghi lại đường bay"],["inside the hive", "Chỉ nói chỗ quan sát, không liên quan làm mật", 1]],
[["one part of a longer exchange", "một phần của cuộc trao đổi dài hơn"],["Taken together", "gộp tất cả lại"],["only a small part of the information", "chỉ một phần nhỏ thông tin"]]]},
8:{headVi:{"The influence of media": "Ảnh hưởng của báo chí, truyền thông", "Trying to protect his property": "Cố gắng bảo vệ tài sản (bản quyền) của mình", "Bring the books to life": "Làm sách sống động (chuyển thể kịch, phim, đọc trước công chúng)", "Dickens for our time": "Dickens vẫn hợp với thời đại chúng ta", "Keeping the readers guessing": "Khiến độc giả phải đoán, tò mò", "A retreat from public attention": "Rút lui khỏi sự chú ý của công chúng", "Difficulties for modern readers": "Những khó khăn của độc giả hiện đại", "Dickens's early success": "Thành công ban đầu của Dickens"},
kw:[
[["is recognisable without a glossary", "ai cũng nhận ra, không cần chú giải"],["remains familiar enough", "vẫn đủ quen thuộc"],["his continuing appeal", "sức hút lâu bền của ông"],["can seem remote", "Gợi \"Difficulties for modern readers\", nhưng câu sau \"Yet...\" lật lại: vẫn dễ nhận ra", 1]],
[["a present-day reader", "người đọc ngày nay"],["conceal an obsolete sense", "ẩn một nghĩa đã lỗi thời"],["a joke whose target is no longer apparent", "câu đùa không còn rõ đang chế giễu ai"],["The obstacle is cumulative", "trở ngại cứ cộng dồn"]],
[["would buy the next", "sẽ mua số tiếp theo"],["cast doubt on an apparently settled affair", "gieo nghi ngờ lên chuyện tưởng đã xong"],["weighing incompatible explanations", "cân nhắc các cách giải thích trái ngược"],["monthly number", "Báo tháng gợi \"The influence of media\", nhưng ý chính là giữ người đọc TÒ MÒ chờ số sau", 1]],
[["a weekly publication", "một ấn phẩm hằng tuần"],["The significance of the periodical", "ý nghĩa của tờ báo định kỳ"],["the habits it made possible", "những thói quen đọc nó tạo ra"],["helped decide which writing reached households", "góp phần quyết định bài viết nào đến với các gia đình"]],
[["Much of the groundwork was laid", "phần lớn nền móng được đặt"],["The Pickwick Papers began appearing in 1836", "Pickwick Papers ra mắt năm 1836"],["The expanding audience", "lượng độc giả ngày càng tăng"],["a commercial value", "giá trị thương mại"],["Reporting", "Nghề báo gợi \"The influence of media\", nhưng ở đây chỉ là nền tảng cho THÀNH CÔNG ban đầu của Dickens", 1]],
[["without paying him", "không trả tiền cho ông"],["raised the subject of copyright", "nêu vấn đề bản quyền"],["authorise an edition", "cho phép một ấn bản"],["receive part of the proceeds", "nhận một phần tiền bán"]],
[["paid public readings", "đọc truyện trước công chúng có thu tiền"],["a change of voice", "đổi giọng"],["A shift in posture", "thay đổi tư thế"],["stage and screen adaptations", "chuyển thể sân khấu và màn ảnh"],["in a glance, a movement or the timing of a reply", "bằng ánh mắt, cử động, nhịp đáp lời"]]]},
9:{headVi:{"A financially viable solution": "Một giải pháp khả thi về tài chính", "The price of convenience is high": "Cái giá của sự tiện lợi là cao", "The importance of planning in advance": "Tầm quan trọng của việc lên kế hoạch trước", "The impact of losing freedom": "Tác động của việc mất tự do", "The benefits of living with less": "Lợi ích của việc sống tối giản", "The challenges that come with a new perspective": "Những thử thách đi kèm một góc nhìn mới", "Competitive business": "Ngành kinh doanh cạnh tranh", "Reducing the environmental impact of hotel stays": "Giảm tác động môi trường của việc ở khách sạn"},
kw:[
[["more affordable than renting a house", "rẻ hơn thuê nhà"],["covers all expenses", "bao trọn mọi chi phí"],["cost-effective", "tiết kiệm chi phí"]],
[["convenient", "tiện lợi"],["potential downsides", "mặt trái tiềm ẩn"],["unhealthy diet", "chế độ ăn không lành mạnh"],["higher medical bills", "hóa đơn y tế cao hơn"]],
[["careful planning and preparation", "lên kế hoạch và chuẩn bị kỹ"],["not a decision that can be made overnight", "không thể quyết định trong một đêm"],["By planning ahead", "nhờ lên kế hoạch trước"]],
[["rules and regulations", "nội quy và quy định"],["compromising personal preferences", "hy sinh sở thích cá nhân"],["loss of certain freedoms", "mất đi một số tự do"]],
[["fewer possessions", "ít đồ đạc hơn"],["Living with less", "sống với ít đồ"],["minimalist approach", "lối sống tối giản"],["enhance a sense of freedom", "Có chữ \"freedom\" nhưng là TĂNG tự do → không phải \"The impact of losing freedom\"", 1]],
[["can be tough", "có thể khó khăn"],["fresh outlooks", "những góc nhìn mới mẻ"],["change in perspective", "sự thay đổi góc nhìn"],["Living with less in a smaller space", "Lặp ý đoạn 5; ý chính đoạn này là KHÓ KHĂN + GÓC NHÌN MỚI", 1]],
[["growing competition", "cạnh tranh ngày càng tăng"],["competitive arena", "đấu trường cạnh tranh"],["attract guests", "thu hút khách"]]]},
10:{headVi:{"Choosing someone who can bring people together":"Chọn người có thể gắn kết mọi người","A better way to judge a team’s success":"Một cách tốt hơn để đánh giá thành công của nhóm","Preparing staff for a rise in demand":"Chuẩn bị cho nhân viên trước lượng đơn tăng","Different spaces for different tasks":"Không gian khác nhau cho những việc khác nhau","Investing in one employee’s development":"Đầu tư cho sự phát triển của một nhân viên","A lasting change in everyday decisions":"Một thay đổi lâu dài trong các quyết định hằng ngày","A hidden barrier in familiar language":"Một rào cản ẩn trong ngôn từ quen thuộc","Adapting a successful approach to another branch":"Mang cách làm thành công sang chi nhánh khác"},
kw:[
[["a quiet place to check measurements","một chỗ yên tĩnh để kiểm tra số đo"],["somewhere to talk without disturbing others","chỗ để trao đổi mà không làm phiền ai"],["The two spaces served different needs","hai không gian phục vụ nhu cầu khác nhau"]],
[["began recording","bắt đầu ghi lại (đo lường)"],["That single measure","chỉ một thước đo đó"],["whether their combined work was actually improving","công việc chung có thực sự tiến bộ không"]],
[["could have paid for another set of checks","lẽ ra có thể trả tiền thêm một vòng kiểm tra"],["released one employee from routine duties","cho một nhân viên tạm nghỉ việc thường ngày (để đi học)"],["gave her a skill","cho cô ấy một kỹ năng"]],
[["leadership role","vị trí lãnh đạo"],["getting people to make decisions together","giúp mọi người cùng ra quyết định"],["listen across departmental boundaries","lắng nghe vượt ranh giới các bộ phận"],["the designer with the longest experience","Người nhiều kinh nghiệm nhất KHÔNG được chọn → ý chính là khả năng GẮN KẾT",1]],
[["the word meant different things","cùng một từ mang nghĩa khác nhau"],["the word sounded ordinary","từ đó nghe rất bình thường (= familiar)"],["removed an obstacle","gỡ bỏ một trở ngại (= barrier)"]],
[["tried it at a second branch","thử áp dụng ở chi nhánh thứ hai"],["copying the original timetable caused delays","sao chép nguyên lịch trình gây chậm trễ"],["let local staff decide","để nhân viên tại chỗ tự quyết"]],
[["afterwards","về sau (thay đổi kéo dài)"],["now called the warehouse before changing a material","giờ đây gọi kho trước khi đổi vật liệu"],["had begun to consider the effect of their choices","đã bắt đầu cân nhắc tác động của lựa chọn"],["a rise in sales","Gợi \"Preparing staff for a rise in demand\" nhưng chỉ là điều quản lý KỲ VỌNG → tiêu đề thừa",1]]]},
12:{headVi:{"The origins of Chinese food":"Nguồn gốc của món ăn Trung Hoa","The influence of philosophy":"Ảnh hưởng của triết lý","Regional variations":"Sự khác biệt giữa các vùng miền","Cooking methods":"Các phương pháp nấu ăn","The style of eating":"Phong cách ăn uống","Changes in the Chinese diet":"Những thay đổi trong chế độ ăn của người Trung Quốc","Effects of a changing diet":"Hệ quả của chế độ ăn thay đổi"},
kw:[
[["stretches back thousands of years","kéo dài từ hàng nghìn năm trước"],["Early diets were simple","chế độ ăn thời đầu rất đơn giản"],["became staples","trở thành món ăn chính"]],
[["Ancient ideas","những tư tưởng cổ xưa"],["balance and harmony","cân bằng và hài hòa"],["shaping attitudes toward food","định hình thái độ với đồ ăn"]],
[["diverse geography","địa lý đa dạng"],["Each area showcases distinct flavors","mỗi vùng có hương vị riêng"],["one region","một vùng (… khác hẳn vùng khác)"],["These variations","những sự khác biệt này"]],
[["cooking techniques","kỹ thuật nấu ăn"],["stir-frying","xào nhanh"],["steaming","hấp"]],
[["communal experience","trải nghiệm ăn chung"],["sharing and togetherness","chia sẻ và gắn kết"],["The use of chopsticks","việc dùng đũa"]],
[["shifts in eating habits","sự thay đổi thói quen ăn uống"],["modern lifestyles and global trends","lối sống hiện đại và xu hướng toàn cầu"],["growing interest in fast food","ngày càng chuộng đồ ăn nhanh"]],
[["implications for health and cultural practices","hệ quả với sức khỏe và văn hóa"],["raised concerns","gây lo ngại"],["risk of losing valuable culinary knowledge","nguy cơ mất kiến thức ẩm thực quý giá"],["The shift in dietary habits","Câu đầu nhắc lại ý THAY ĐỔI của đoạn 6; ý chính đoạn này là HỆ QUẢ",1]]]},
13:{headVi:{"New evidence to speculation":"Bằng chứng mới dẫn tới những suy đoán","A natural barrier to resettlement":"Rào cản tự nhiên đối với việc di cư đến định cư","Technology helps uncover the sea's secrets":"Công nghệ giúp khám phá bí mật của biển","A journey made in stages":"Một hành trình đi theo từng chặng","No precise figures available":"Không có số liệu chính xác","Lacking both knowledge and skills":"Thiếu cả kiến thức lẫn kỹ năng","The determination of the explorer in ages":"Sự quyết tâm của nhà thám hiểm qua các thời đại"},
kw:[
[["much further than previously believed","xa hơn nhiều so với từng nghĩ"],["challenges traditional views","thách thức quan điểm truyền thống"],["Carbon analysis","phân tích carbon (định tuổi)"],["alternative hypotheses","những giả thuyết khác"]],
[["isolated continent","lục địa bị cô lập"],["traverse vast stretches of open sea","vượt qua những vùng biển mênh mông"],["seemingly impossible","dường như không thể"]],
[["advanced equipment and techniques","thiết bị và kỹ thuật tiên tiến"],["Remote sensing technology","công nghệ viễn thám"],["Geographic Information Systems","hệ thống thông tin địa lý"],["migration corridors","hành lang di cư"]],
[["a gradual journey","một hành trình dần dần"],["island-hopping journeys","những chuyến đi nhảy từ đảo này sang đảo khác"],["a resting point","điểm dừng chân"]],
[["can only speculate about the exact number","chỉ có thể đoán con số chính xác"],["from a small group to several thousand","từ một nhóm nhỏ đến vài nghìn người"],["lack of exact statistics","thiếu số liệu chính xác"],["speculate","Có chữ \"speculate\" như tiêu đề đoạn 1, nhưng ý chính ở đây là KHÔNG BIẾT CON SỐ",1]],
[["skeptics argue","những người hoài nghi cho rằng"],["intellectual capacity, knowledge, and skills","năng lực trí tuệ, kiến thức và kỹ năng"],["navigational and maritime expertise","chuyên môn định hướng và đi biển"],["beyond the capabilities","vượt quá khả năng"]],
[["unwavering determination and resilience","sự quyết tâm và bền bỉ không lay chuyển"],["From deep-sea expeditions in ancient times to modern space travel","từ thám hiểm biển sâu thời cổ đến du hành vũ trụ hiện đại"],["resolve to explore","quyết tâm khám phá"]]]},
14:{headVi:{"Symbols of privilege and wealth":"Biểu tượng của đặc quyền và giàu sang","Opening the doors to everyone":"Mở cửa cho tất cả mọi người","Away from amusement towards instruction":"Từ giải trí chuyển sang giáo dục","Away from enclosure towards greater freedom":"Từ nuôi nhốt chuyển sang tự do hơn","A different set of values":"Một hệ giá trị khác","A new mission of conversation":"Một sứ mệnh mới về bảo tồn (đề ghi \"conversation\", ý là conservation)","A modern-life alternative":"Một giải pháp thay thế của đời sống hiện đại"},
kw:[
[["reserved exclusively for monarchs and aristocrats","chỉ dành riêng cho vua chúa và quý tộc"],["symbols of their richness and social status","biểu tượng giàu sang và địa vị"],["display of wealth","phô bày sự giàu có"]],
[["opened the royal animal exhibit","mở khu trưng bày thú của hoàng gia"],["to the public","cho công chúng"],["accessible to people from all walks of life","mọi tầng lớp đều vào được"]],
[["a more educational role","vai trò giáo dục hơn"],["beyond entertainment","vượt ra ngoài giải trí"],["valuable learning experiences","trải nghiệm học tập giá trị"]],
[["Instead of confining animals in small cages","thay vì nhốt thú trong chuồng nhỏ"],["open enclosures","khu nuôi thả mở"],["from confinement to freedom","từ giam giữ sang tự do"]],
[["As culture and ethics evolve","khi văn hóa và đạo đức thay đổi"],["reevaluating their beliefs","đánh giá lại niềm tin, quan niệm"],["stressing the significance of protecting biodiversity","nhấn mạnh tầm quan trọng của bảo vệ đa dạng sinh học"]],
[["embraced a new mission","đón nhận một sứ mệnh mới"],["on the brink of extinction","bên bờ tuyệt chủng"],["conservation programs","các chương trình bảo tồn"]],
[["Do modern humans still need zoos","con người hiện đại còn cần sở thú không"],["virtual reality experiences","trải nghiệm thực tế ảo"],["modern-life alternatives","giải pháp thay thế thời hiện đại"]]]},
15:{headVi:{"Diverse types of vegetarian meals":"Đa dạng các kiểu bữa ăn chay","Various explanations behind dietary choices and preferences":"Nhiều lý do đằng sau lựa chọn và sở thích ăn uống","Understanding the possible global food crisis and its causes":"Hiểu về nguy cơ khủng hoảng lương thực toàn cầu và nguyên nhân","The ethical and environmental implications of factory farming":"Hệ quả đạo đức và môi trường của chăn nuôi công nghiệp","Our global responsibility":"Trách nhiệm toàn cầu của chúng ta","Numerous health benefits of plant-based diets":"Nhiều lợi ích sức khỏe của chế độ ăn thực vật","Respect for life":"Tôn trọng sự sống"},
kw:[
[["many delicious options","nhiều lựa chọn ngon"],["vibrant salads","món salad tươi rói"],["hearty grain bowls","những bát ngũ cốc đầy đặn"],["the diverse ways","những cách đa dạng"]],
[["The reasons behind dietary choices","lý do đằng sau lựa chọn ăn uống"],["as diverse as","đa dạng như"],["motivated by","được thúc đẩy bởi"],["these motivations","những động cơ này"]],
[["food security","an ninh lương thực"],["The increasing demand for resources","nhu cầu tài nguyên ngày càng tăng (= nguyên nhân)"],["potential shortages and rising prices","nguy cơ thiếu hụt và giá tăng"],["a considerable crisis soon","một cuộc khủng hoảng lớn sắp tới"]],
[["industrial approach to livestock production","chăn nuôi theo kiểu công nghiệp"],["ethical and environmental questions","câu hỏi về đạo đức và môi trường"],["cramped living conditions","điều kiện sống chật chội"],["greenhouse gas emissions","khí thải nhà kính"]],
[["In an interconnected world","trong một thế giới kết nối với nhau"],["sense of stewardship","tinh thần trách nhiệm gìn giữ"],["the health of the planet","sức khỏe của hành tinh"],["collectively","cùng nhau, tập thể"]],
[["advantages for overall well-being","lợi ích cho sức khỏe tổng thể"],["lower the risk of chronic diseases","giảm nguy cơ bệnh mãn tính"],["essential nutrients","dưỡng chất thiết yếu"]],
[["intrinsic value of all living beings","giá trị tự thân của mọi sinh vật"],["compassionate","nhân ái"],["a mindset of respect","tư duy tôn trọng"],["coexisting harmoniously","cùng tồn tại hài hòa"]]]}
};
// Đề 4 (gốc 20) Part 4 "Early Australia" (bài mới, khác bài The early Australians của gốc 13).
P4KW[20]={headVi:{"No precise figures available": "Không có số liệu chính xác", "Technology helps uncover the ocean's secret": "Công nghệ giúp khám phá bí mật của đại dương", "A written record of the crossing": "Một ghi chép bằng văn bản về chuyến vượt biển", "A natural barrier to resettlement": "Một rào cản tự nhiên đối với việc di cư đến định cư", "A Journey made in stages": "Một hành trình đi theo từng chặng", "The determination of the explorers through ages": "Quyết tâm của các nhà thám hiểm qua các thời đại", "A new evidence to speculation": "Một bằng chứng mới dẫn tới suy đoán", "Lacking both knowledge and skills": "Thiếu cả hiểu biết lẫn kỹ năng"},
kw:[
[["did not, however, give travellers a continuous stretch of dry ground", "không tạo ra dải đất khô liền mạch"],["Deep channels remained", "eo biển sâu vẫn còn"],["still have had to cross open water", "vẫn phải vượt biển mở"],["This exposed extensive plains", "Đất liền lộ ra, nhưng câu sau \"however\" lật lại: vẫn bị biển chắn", 1]],
[["without saying much about how many arrived", "không nói được bao nhiêu người đã đến"],["Nor can the size of a group be reliably calculated", "cũng không tính chắc được quy mô nhóm"],["remain approximate", "vẫn chỉ là gần đúng"]],
[["older than researchers expected", "cổ hơn dự đoán"],["reopen an apparently settled question", "mở lại câu hỏi tưởng đã xong"],["consider routes that had previously seemed unlikely", "xem xét những tuyến đường trước đây có vẻ khó xảy ra"],["the new possibilities", "những khả năng mới"]],
[["often pictured as one departure followed by one arrival", "thường hình dung là đi một lần, đến một lần"],["a succession of shorter moves", "chuỗi những chặng ngắn"],["periods of settlement between them", "xen giữa là những lần định cư"],["the cumulative result of journeys", "kết quả cộng dồn của nhiều chuyến đi"]],
[["lies beneath the sea", "nằm dưới đáy biển"],["use sonar to map the submerged terrain", "dùng sonar vẽ bản đồ địa hình chìm"],["Computer models", "mô hình máy tính"],["gives divers much better places to look", "cho thợ lặn chỗ đáng tìm hơn"]],
[["without knowing what it took to make it", "không biết cần những gì để vượt qua"],["substantial uncertainty about how they were built, steered or provisioned", "rất mơ hồ về cách đóng, lái, chuẩn bị thuyền"],["practical experience or equipment", "kinh nghiệm thực tế hay dụng cụ"],["draw the shortest crossing on a map", "Gợi \"A written record of the crossing\", nhưng là bản đồ người nay vẽ, không phải ghi chép thời đó", 1]],
[["continued to attempt journeys into unfamiliar waters", "vẫn tiếp tục thử đi vào vùng biển lạ"],["press on without knowing what conditions lay ahead", "cứ tiến lên dù không biết phía trước ra sao"],["a recurring willingness to persist despite setbacks", "tinh thần kiên trì lặp lại bất chấp thất bại"],["their accounts", "Gợi \"A written record\", nhưng ý chính là sự KIÊN TRÌ qua các thời kỳ", 1]]]};
// Đề 5 (gốc 21) Part 4 "The Film Critic".
P4KW[21]={headVi:{"Why word of mouth can be the strongest recommendation": "Vì sao truyền miệng có thể là lời giới thiệu mạnh nhất", "Critics do not always get it right": "Nhà phê bình không phải lúc nào cũng đúng", "Places for discussion": "Những nơi để thảo luận", "Keeping reviews independent": "Giữ cho bài phê bình độc lập", "The power to influence others": "Sức mạnh ảnh hưởng đến người khác", "How cinema and its audiences changed": "Điện ảnh và khán giả đã thay đổi thế nào", "The knowledge behind a review": "Kiến thức đằng sau một bài phê bình", "How star ratings are decided": "Cách quyết định số sao chấm điểm"},
kw:[
[["As cinema developed", "khi điện ảnh phát triển"],["changed with it", "thay đổi theo"],["a fresh set of expectations", "những kỳ vọng mới"],["changed them again", "lại thay đổi chúng"]],
[["a background in music", "nền tảng về âm nhạc"],["a body of knowledge built up over time", "vốn kiến thức tích lũy theo thời gian"],["makes that knowledge useful to ordinary viewers", "biến kiến thức đó thành hữu ích cho người xem"],["paying closer attention on the day", "Không phải nhờ chú ý kỹ hơn; ý chính là nhờ KIẾN THỨC", 1]],
[["still fail to see what later audiences will value", "vẫn không thấy điều khán giả sau này coi trọng"],["a film dismissed on release finds a new audience", "phim bị chê lúc ra mắt lại có khán giả mới"],["should never be treated as the final word", "không nên coi là lời cuối cùng"],["This does not make every negative review unfair", "Không nói mọi bài chê đều sai; chỉ nói nhận định đầu tiên có thể sai", 1]],
[["a single line in a review can change what happens to a film", "một câu phê bình có thể đổi số phận bộ phim"],["persuade someone to finance another project", "thuyết phục người khác tài trợ dự án mới"],["shape decisions made by audiences, cinema managers and even people within the industry", "định hình quyết định của khán giả, rạp và người trong ngành"]],
[["stay after the screening", "ở lại sau buổi chiếu"],["open the conversation", "mở đầu cuộc trò chuyện"],["a starting point for an exchange", "điểm khởi đầu cho cuộc trao đổi"],["a shared space", "một không gian chung"],["A written verdict", "Gợi \"How star ratings are decided\", nhưng đoạn này không nói cách chấm sao; ý chính là NƠI THẢO LUẬN", 1]],
[["how freely the reviewer can respond", "nhà phê bình nhận xét tự do đến đâu"],["pay their own travel costs", "tự trả chi phí đi lại"],["leave the judgement entirely to the writer", "để người viết hoàn toàn tự đánh giá"],["quietly change what appears in print", "lặng lẽ thay đổi nội dung được đăng"]],
[["comes from someone they know", "đến từ người mình quen"],["Such advice carries weight", "lời khuyên như vậy có trọng lượng"],["a trusted friend", "một người bạn tin cậy"],["the most persuasive reason to go", "lý do thuyết phục nhất để đi xem"],["A published review can provide useful context", "Có nhắc bài phê bình, nhưng chỉ để so sánh; lời bạn bè mới thuyết phục nhất", 1]]]};
// Số đề hiển thị: Đề 1…15 theo DE_ORDER_R. Dữ liệu, tiến độ (deN) và link ?de=N vẫn dùng số gốc.
// Đề 1–3 = gốc 16, 17, 18 · Đề 6 = gốc 19, thay hẳn bằng đề thi mới (08/12): email Billy gửi Mia · Repairing the Main Road · How to Make Fresh Orange Juice · Eating habits · Ecotourism.
// Đề 4 = gốc 20, thay bằng đề thi mới (09/12): email Janice gửi Lona · The dream of space travel (Mae) · University/ College Welcome Day · Job and training (A–D) · Early Australia.
// Đề 5 = gốc 21, thay bằng đề thi mới (08/12): email Janice · New Café in Town · End of the Term Project · Volunteering (A–D) · The Film Critic.
// Đề 7 = gốc 7 thay hẳn bằng đề thi mới: A Busy Day at Work · Stone Tower · Applying for a Job Online · Technology (Jose, Marisol, Bao, Sira) · The Honey Bee Dances.
// Đề 8 = gốc 8, thay bằng đề thi mới (08/12): A Busy Office · Rescheduling a Meeting with Your Teacher · Visiting the Brontë Sisters' House · The new station (A–D) · Charles Dickens.
// Đề 9 = gốc 9, thay bằng đề thi mới (08/12): After Work · Library Card · Making Tea · Spending money (Ayan, Noor, Yaki, Samia) · Renting a Hotel as a Home (Part 4 cũ của đề 7, tiêu đề viết lại).
// Đề 10 = gốc 10, thay bằng đề thi mới (08/12): A Birthday Gift · Applying for a Visa · A School Cycle Ride into the Hills · Visit an Island (Ali, Bruno, Carla, Deniz) · Working Across Departments (tên Part 4 tự đặt, ảnh không có).
// Đề 11 = gốc 11, thay bằng đề thi mới (09/12): Sharing a Flat · Finding Hotels · Learning New Languages · Shopping (A–D) · Learning to Cook.
// Gốc 1–6 (trừ phần đã ghép) đã bỏ → null để giữ nguyên số gốc.
const DE_ORDER_R=[16,17,18,20,21,19,7,8,9,10,11,12,13,14,15];
// Chủ đề từng đề cho dropdown: P2a · P2b · P3 · P4 (bỏ Part 1)
const DE_TOPIC_R={
16:'Preparing to write about a place · A famous singer · Music Festivals · Mountain Summits',
17:'Family sport day · Films in 1985 · Childhood · The four-day working week',
18:'Music show at the park · Transport · Extreme sport – Everest · Women Mathematician',
20:'The dream of space travel · College welcome day · Job and training · Early Australia',
21:'New café in town · End of the term project · Volunteering · The Film Critic',
19:'Repairing the main road · How to make fresh orange juice · Eating habits · Ecotourism',
7:'Stone Tower · Applying for a job online · Technology · The Honey Bee Dances',
8:'Rescheduling a meeting with your teacher · Visiting the Brontë sisters’ house · The new station · Charles Dickens',
9:'Library card · Making tea · Spending money · Renting a hotel as a home',
10:'Applying for a visa · A school cycle ride into the hills · Visit an island · Working across departments',
11:'Finding hotels · Learning new languages · Shopping · Learning to cook (Part 4: chờ đoạn 1–2)',
12:'Race instructions · Starting the course · A film · Chinese food',
13:'End of term report · Attending conference · Holidays · The early Australians',
14:'Renting a bike · My first car · Restaurant review · The history of zoos',
15:'Tom Harper · Key card information · Reading books · Vegetarian food'};
function deNum(de){ const i=DE_ORDER_R.indexOf(+de); return i<0?String(de):String(i+1); }
TESTS.forEach((t,i)=>{ if(t) t.id='Đề '+deNum(i+1); });
root.READING_DATA = { TESTS: TESTS, P4KW: P4KW, DE_ORDER_R: DE_ORDER_R, DE_TOPIC_R: DE_TOPIC_R, deNum: deNum };
})(typeof globalThis !== 'undefined' ? globalThis : this);
