/* Dữ liệu 18 đề Listening — chuyển NGUYÊN VĂN từ aptis_listening_all.html (commit c745ae5, dòng 181–8832).
   Sửa nội dung đề ở file này. LISTENING_EXT vẫn nằm trong aptis_listening_all.html (plan.html đọc nó ở đó).
   Gắn vào globalThis.LISTENING_DATA để trang Listening và test (Node vm) cùng dùng. */
(function (root) {
const TESTS=[
  {
    "num": 1,
    "p1": [
      {
        "n": 1,
        "q": "A person calls a friend about his new car. How much does the small car cost him?",
        "opts": [
          {
            "k": "A",
            "t": "3250 pounds"
          },
          {
            "k": "B",
            "t": "3550 pounds"
          },
          {
            "k": "C",
            "t": "4250 pounds"
          }
        ],
        "narration": "Hey, I just wanted to tell you about my new car! It's a small one, perfect for my needs. I got it for a great price—only 3,250 pounds! Can you believe it? I was looking at bigger models too, but they were way more expensive, around 3,550 pounds or even 4,250 pounds. I'm really happy with my choice!",
        "correct": "A",
        "a": "3250 pounds",
        "vi": "Một người gọi điện cho bạn về chiếc xe mới. Chiếc xe nhỏ giá bao nhiêu?",
        "ex": "Người nói cho biết mua được giá tốt, chỉ <b>3,250 bảng</b>. Các mẫu lớn hơn đắt hơn (3,550 hoặc 4,250 bảng) là bẫy gây nhiễu.",
        "trHL": "Hey, I just wanted to tell you about my new car! It's a small one, perfect for my needs. **I got it for a great price—only 3,250 pounds!** Can you believe it? I was looking at bigger models too, but they were way more expensive, around 3,550 pounds or even 4,250 pounds. I'm really happy with my choice!",
        "viHL": "Này, tớ muốn khoe với cậu về chiếc xe mới của tớ! Xe nhỏ thôi, hợp với nhu cầu của tớ. **Tớ mua được với giá hời — chỉ 3.250 bảng!** Cậu tin nổi không? Tớ cũng đã ngó mấy mẫu lớn hơn, nhưng chúng đắt hơn nhiều, khoảng 3.550 bảng hoặc thậm chí 4.250 bảng. Tớ rất hài lòng với lựa chọn của mình!"
      },
      {
        "n": 2,
        "q": "Two people are talking about meeting for dinner. What time does Ahmed meet Rose?",
        "opts": [
          {
            "k": "A",
            "t": "half past seven"
          },
          {
            "k": "B",
            "t": "quarter past seven"
          },
          {
            "k": "C",
            "t": "quarter to eight"
          }
        ],
        "narration": "Hi Rose. It's Ahmed, what time should we meet for dinner tonight? How about we meet at quarter past seven instead? Oh wait, I just remembered—I have a meeting ending at half past seven. Let's make it quarter to eight instead so we could have 15 minutes to travel. Does that work for you?",
        "correct": "C",
        "a": "quarter to eight",
        "vi": "Hai người bàn về việc gặp nhau ăn tối. Ahmed gặp Rose lúc mấy giờ?",
        "ex": "Ahmed đề nghị 7:15, rồi nhớ ra có cuộc họp kết thúc 7:30, nên chốt <b>quarter to eight (7:45)</b> để có 15 phút di chuyển.",
        "trHL": "Hi Rose. It's Ahmed, what time should we meet for dinner tonight? How about we meet at quarter past seven instead? Oh wait, I just remembered—I have a meeting ending at half past seven. **Let's make it quarter to eight instead** so we could have 15 minutes to travel. Does that work for you?",
        "viHL": "Chào Rose. Ahmed đây, tối nay mình gặp nhau ăn tối lúc mấy giờ? Hay mình gặp lúc 7 giờ 15 nhé? Ồ khoan, tớ vừa nhớ ra — tớ có cuộc họp kết thúc lúc 7 giờ 30. **Vậy đổi thành 8 giờ kém 15 (7:45) đi** để mình có 15 phút di chuyển. Thế được không?"
      },
      {
        "n": 3,
        "q": "A man calls the teleshop. What is the teleshop number?",
        "opts": [
          {
            "k": "A",
            "t": "102030"
          },
          {
            "k": "B",
            "t": "201030"
          },
          {
            "k": "C",
            "t": "301020"
          }
        ],
        "narration": "Hello, I need to call the teleshop for some information. My phone is not working. Can you remind me of the number? I think it starts with 20 or 10 or 30 something. Is it 102030 or 301020? No, wait! I remember now—it's 201030! I really need to order that new gadget. Thanks for your help!",
        "correct": "B",
        "a": "201030",
        "vi": "Một người đàn ông gọi teleshop. Số điện thoại teleshop là gì?",
        "ex": "Người nói phân vân giữa 102030 và 301020, rồi nhớ ra đúng là <b>201030</b>.",
        "trHL": "Hello, I need to call the teleshop for some information. My phone is not working. Can you remind me of the number? I think it starts with 20 or 10 or 30 something. Is it 102030 or 301020? **No, wait! I remember now—it's 201030!** I really need to order that new gadget. Thanks for your help!",
        "viHL": "Xin chào, tôi cần gọi cho cửa hàng bán qua truyền hình để hỏi thông tin. Điện thoại tôi hỏng rồi. Bạn nhắc giúp tôi số được không? Tôi nghĩ nó bắt đầu bằng 20 hoặc 10 hoặc 30 gì đó. Là 102030 hay 301020 nhỉ? **À khoan, tôi nhớ ra rồi — là 201030!** Tôi thật sự cần đặt món đồ công nghệ mới đó. Cảm ơn bạn nhé!"
      },
      {
        "n": 4,
        "q": "A man is talking to a shopping assistant. What color top is he going to buy?",
        "opts": [
          {
            "k": "A",
            "t": "Green"
          },
          {
            "k": "B",
            "t": "Blue"
          },
          {
            "k": "C",
            "t": "Black"
          }
        ],
        "narration": "Man: Hello, I would like to buy a top, please. Woman: Sure, do you have anything particular in mind? Man: I like the design of that green one over there. Do you have it in blue? Woman: Maybe. What size are you? Man: I am wearing large. Woman: Let me see. Ohh. We have that one in blue but small. The red and black ones, however, are available in large. Man: Red is not my cup of tea. Well, I will go with the other option then.",
        "correct": "C",
        "a": "Black",
        "vi": "Một người đàn ông nói chuyện với nhân viên bán hàng. Anh ấy sẽ mua áo màu gì?",
        "ex": "Anh ta muốn màu xanh nhưng chỉ còn size nhỏ; màu đỏ thì 'không hợp gu'. Áo đen còn size lớn nên anh chọn <b>đen</b>.",
        "trHL": "Man: Hello, I would like to buy a top, please. Woman: Sure, do you have anything particular in mind? Man: I like the design of that green one over there. Do you have it in blue? Woman: Maybe. What size are you? Man: I am wearing large. Woman: Let me see. Ohh. We have that one in blue but small. **The red and black ones, however, are available in large.** Man: **Red is not my cup of tea. Well, I will go with the other option then.**",
        "viHL": "Nam: Chào, tôi muốn mua một chiếc áo. Nữ: Vâng, anh có kiểu nào cụ thể trong đầu không? Nam: Tôi thích thiết kế của cái áo xanh lá đằng kia. Có màu xanh dương không? Nữ: Có thể. Anh mặc cỡ nào? Nam: Tôi mặc cỡ lớn (large). Nữ: Để tôi xem. Ồ, cái đó có màu xanh dương nhưng cỡ nhỏ. **Còn màu đỏ và đen thì có cỡ lớn.** Nam: Đỏ không hợp gu tôi. Vậy tôi lấy lựa chọn còn lại. (→ đen)"
      },
      {
        "n": 5,
        "q": "Anna is calling her brother Max. What does Anna do later in the afternoon?",
        "opts": [
          {
            "k": "A",
            "t": "Stay late at the office"
          },
          {
            "k": "B",
            "t": "Pick up her kids"
          },
          {
            "k": "C",
            "t": "Hang out with friends"
          }
        ],
        "narration": "Woman: Hey Max, it's Anna. I want to ask you for a favor this afternoon. I have to stay late at the office to finish some work. Could you please pick up my kids from school? After that, I know you'll want to hang out with your friends, so feel free to take them along. I really appreciate your help!",
        "correct": "A",
        "a": "Stay late at the office",
        "vi": "Anna gọi cho em trai Max. Anna làm gì vào buổi chiều muộn?",
        "ex": "Anna nói cô <b>phải ở lại làm việc muộn ở văn phòng</b>, nên nhờ Max đón con.",
        "trHL": "Anna: Hey Max, it's Anna. I want to ask you for a favor this afternoon. **I have to stay late at the office to finish some work.** Could you please pick up my kids from school? After that, I know you'll want to hang out with your friends, so feel free to take them along. I really appreciate your help!",
        "viHL": "Anna: Này Max, Anna đây. Chiều nay chị muốn nhờ em một việc. **Chị phải ở lại văn phòng làm nốt việc.** Em đón giúp bọn nhỏ ở trường được không? Sau đó, chị biết em sẽ muốn đi chơi với bạn, nên cứ dẫn tụi nhỏ theo cũng được. Cảm ơn em nhiều nhé!"
      },
      {
        "n": 6,
        "q": "Vincent is calling James. Why does Vincent call James?",
        "opts": [
          {
            "k": "A",
            "t": "To say hello"
          },
          {
            "k": "B",
            "t": "To suggest a drink"
          },
          {
            "k": "C",
            "t": "To arrange meeting"
          }
        ],
        "narration": "Hi James, it's Vincent. I just want to check in and see how you're doing. It's been a while since we last caught up! How about we grab a drink later? I know a great new place that has very nice tea. You should definitely try it next time you visit me. Text me back!",
        "correct": "B",
        "a": "To suggest a drink",
        "vi": "Vincent gọi cho James. Tại sao Vincent gọi James?",
        "ex": "Vincent rủ 'grab a drink later' và giới thiệu quán trà mới — tức <b>rủ đi uống nước</b>.",
        "trHL": "Hi James, it's Vincent. I just want to check in and see how you're doing. It's been a while since we last caught up! **How about we grab a drink later?** I know a great new place that has very nice tea. You should definitely try it next time you visit me. Text me back!",
        "viHL": "Chào James, Vincent đây. Tớ chỉ muốn hỏi thăm xem cậu dạo này thế nào. Lâu rồi mình chưa gặp nhau! **Hay lát nữa mình đi làm ly nước nhé?** Tớ biết một quán mới rất hay có trà ngon lắm. Lần sau ghé tớ nhất định phải thử. Nhắn lại cho tớ nhé!"
      },
      {
        "n": 7,
        "q": "A man is talking about his trip. What did he enjoy last year?",
        "opts": [
          {
            "k": "A",
            "t": "Go for a walk"
          },
          {
            "k": "B",
            "t": "Go picnic"
          },
          {
            "k": "C",
            "t": "Go cycling"
          }
        ],
        "narration": "Man: Last year, I had an amazing trip! One of the best things I enjoyed was going cycling in the countryside. The views were stunning, and it felt great to be outdoors. I also went for a walk a few times, but cycling really allowed me to explore more areas. We even had a picnic one day, which was lovely too!",
        "correct": "C",
        "a": "Go cycling",
        "vi": "Một người đàn ông kể về chuyến đi. Anh ấy thích gì nhất năm ngoái?",
        "ex": "Anh có đi bộ và picnic, nhưng nói <b>đạp xe</b> mới cho phép anh khám phá nhiều nơi — đó là điều thích nhất.",
        "trHL": "Man: Last year, I had an amazing trip! One of the best things I enjoyed was **going cycling in the countryside.** The views were stunning, and it felt great to be outdoors. I also went for a walk a few times, but **cycling really allowed me to explore more areas.** We even had a picnic one day, which was lovely too!",
        "viHL": "Nam: Năm ngoái tớ có một chuyến đi tuyệt vời! Một trong những điều tớ thích nhất là **đạp xe ở vùng quê.** Cảnh đẹp mê hồn, và cảm giác ở ngoài trời thật tuyệt. Tớ cũng đi bộ vài lần, nhưng đạp xe mới cho tớ khám phá được nhiều nơi hơn. Có một hôm bọn tớ còn đi picnic nữa, cũng thích lắm!"
      },
      {
        "n": 8,
        "q": "A woman is talking about her job. What encouraged her to become a scientist?",
        "opts": [
          {
            "k": "A",
            "t": "Her mother"
          },
          {
            "k": "B",
            "t": "A large stone"
          },
          {
            "k": "C",
            "t": "The computer"
          }
        ],
        "narration": "Woman: I've always loved science, but there was a moment that really encouraged me to become a scientist. I remember when I was a child, I found a large stone during a school trip. It sparked my curiosity about geology. My mother also inspired me to explore my interests in science. Of course, I use the computer a lot now for my research, but that stone was the beginning.",
        "correct": "B",
        "a": "A large stone",
        "vi": "Một phụ nữ nói về công việc. Điều gì khiến cô trở thành nhà khoa học?",
        "ex": "Mẹ và máy tính có vai trò, nhưng khoảnh khắc khơi dậy đam mê là khi cô tìm thấy <b>một hòn đá lớn</b> hồi nhỏ.",
        "trHL": "Woman: I've always loved science, but there was a moment that really encouraged me to become a scientist. I remember when I was a child, **I found a large stone during a school trip. It sparked my curiosity about geology.** My mother also inspired me to explore my interests in science. Of course, I use the computer a lot now for my research, but that stone was the beginning.",
        "viHL": "Nữ: Tôi luôn yêu khoa học, nhưng có một khoảnh khắc thật sự thôi thúc tôi trở thành nhà khoa học. Tôi nhớ hồi nhỏ, **tôi tìm thấy một hòn đá lớn trong chuyến dã ngoại của trường. Nó khơi dậy sự tò mò của tôi về địa chất.** Mẹ tôi cũng truyền cảm hứng cho tôi theo đuổi khoa học. Tất nhiên giờ tôi dùng máy tính nhiều cho việc nghiên cứu, nhưng hòn đá ấy mới là khởi đầu."
      },
      {
        "n": 9,
        "q": "A man is talking about the city concert. How will the concert end?",
        "opts": [
          {
            "k": "A",
            "t": "The city's favorite group"
          },
          {
            "k": "B",
            "t": "Fireworks performance"
          },
          {
            "k": "C",
            "t": "Singing from orchestra"
          }
        ],
        "narration": "Man: I can't wait for the concert this weekend! It's going to be such an exciting event. The highlight ending will be the city's favorite group performing on stage. I've heard they have some amazing songs planned. There will also be a fireworks performance to celebrate before that, and I'm sure the orchestra will do some singing as well. It's going to be a night to remember!",
        "correct": "A",
        "a": "The city's favorite group",
        "vi": "Một người đàn ông nói về buổi hòa nhạc thành phố. Buổi diễn kết thúc thế nào?",
        "ex": "Có pháo hoa và dàn nhạc, nhưng phần kết (highlight ending) là <b>nhóm nhạc yêu thích của thành phố</b> biểu diễn.",
        "trHL": "Man: I can't wait for the concert this weekend! It's going to be such an exciting event. **The highlight ending will be the city's favorite group performing on stage.** I've heard they have some amazing songs planned. There will also be a fireworks performance to celebrate before that, and I'm sure the orchestra will do some singing as well.",
        "viHL": "Nam: Tớ nóng lòng chờ buổi hòa nhạc cuối tuần này! Sẽ là một sự kiện cực kỳ hào hứng. **Phần kết đỉnh nhất là nhóm nhạc yêu thích của thành phố biểu diễn trên sân khấu.** Tớ nghe nói họ đã chuẩn bị vài bài rất hay. Trước đó còn có màn pháo hoa để chào mừng, và chắc chắn dàn nhạc cũng sẽ hát vài bài. Sẽ là một đêm đáng nhớ!"
      },
      {
        "n": 10,
        "q": "A man is talking about his family trip. What does the man's wife enjoy?",
        "opts": [
          {
            "k": "A",
            "t": "walking"
          },
          {
            "k": "B",
            "t": "shopping"
          },
          {
            "k": "C",
            "t": "photography"
          }
        ],
        "narration": "Man: On our family trip last summer, we had such a great time! My wife really enjoys photography. So, when we went walking together in the parks, she spent a lot of time taking pictures of the beautiful landscapes. Well, at least she is not crazy about shopping.",
        "correct": "C",
        "a": "photography",
        "vi": "Một người đàn ông kể chuyến đi gia đình. Vợ anh ấy thích gì?",
        "ex": "Vợ anh <b>thích chụp ảnh (photography)</b>, dành nhiều thời gian chụp phong cảnh; cô 'không mê mua sắm'.",
        "trHL": "Man: On our family trip last summer, we had such a great time! **My wife really enjoys photography.** So, when we went walking together in the parks, she spent a lot of time taking pictures of the beautiful landscapes. Well, at least she is not crazy about shopping.",
        "viHL": "Nam: Chuyến đi gia đình mùa hè năm ngoái, chúng tôi đã có khoảng thời gian tuyệt vời! **Vợ tôi rất thích chụp ảnh.** Nên khi cả nhà cùng đi dạo trong công viên, cô ấy dành nhiều thời gian chụp những phong cảnh đẹp. Ừ thì, ít ra cô ấy không cuồng mua sắm. (→ vợ thích chụp ảnh)"
      },
      {
        "n": 11,
        "q": "Jana is talking to her friend. What does Jana's sister look like?",
        "opts": [
          {
            "k": "A",
            "t": "Curly hair"
          },
          {
            "k": "B",
            "t": "Short"
          },
          {
            "k": "C",
            "t": "Thin"
          }
        ],
        "narration": "Woman: Hey, could you do me a favor? My sister is waiting outside, and I need you to give her my book. She's the one who is short and has straight hair, so you can't miss her. I also think she's wearing a blue jacket today. If you see her, just hand it to her, and I'll be so grateful. Thanks for helping me out!",
        "correct": "B",
        "a": "Short",
        "vi": "Jana nói chuyện với bạn. Em gái Jana trông thế nào?",
        "ex": "Em gái <b>thấp (short)</b>, tóc thẳng, mặc áo khoác xanh — dấu hiệu nhận biết.",
        "trHL": "Jana: Hey, could you do me a favor? My sister is waiting outside, and I need you to give her my book. **She's the one who is short and has straight hair, so you can't miss her.** I also think she's wearing a blue jacket today. If you see her, just hand it to her.",
        "viHL": "Jana: Này, giúp tớ một việc nhé? Em gái tớ đang đợi ngoài kia, tớ cần cậu đưa cho nó cuốn sách của tớ. **Nó là đứa thấp và tóc thẳng, nên không lẫn được đâu.** Tớ nghĩ hôm nay nó còn mặc áo khoác xanh dương nữa. Thấy nó thì đưa giúp nhé, tớ biết ơn lắm. Cảm ơn cậu!"
      },
      {
        "n": 12,
        "q": "A man is calling his sister. Where are they going to meet?",
        "opts": [
          {
            "k": "A",
            "t": "At the university"
          },
          {
            "k": "B",
            "t": "At the station"
          },
          {
            "k": "C",
            "t": "At the park"
          }
        ],
        "narration": "Man: Hi, it's me! I wanted to confirm where we're meeting today. I thought we agreed to meet at the park, right? It's a nice place to relax and catch up. The station would be too crowded, and the university is a bit far for me. Let's stick to the park so we can enjoy the weather. What time should I meet you there?",
        "correct": "C",
        "a": "At the park",
        "vi": "Một người đàn ông gọi cho chị/em gái. Họ sẽ gặp nhau ở đâu?",
        "ex": "Ga thì đông, trường thì xa, nên họ chốt gặp <b>ở công viên</b>.",
        "trHL": "Man: Hi, it's me! I wanted to confirm where we're meeting today. I thought we agreed to meet at the park, right? It's a nice place to relax. **The station would be too crowded, and the university is a bit far for me. Let's stick to the park** so we can enjoy the weather.",
        "viHL": "Nam: Chào, tớ đây! Tớ muốn xác nhận chỗ mình gặp hôm nay. Mình đã hẹn gặp ở công viên đúng không? Đó là nơi thư giãn và trò chuyện thoải mái. **Ga thì quá đông, còn trường thì hơi xa với tớ. Cứ gặp ở công viên nhé** để tận hưởng thời tiết. Mấy giờ tớ gặp cậu ở đó?"
      },
      {
        "n": 13,
        "q": "A woman is talking about her vacation. What is the relationship between the speaker and Lisa?",
        "opts": [
          {
            "k": "A",
            "t": "Best friends"
          },
          {
            "k": "B",
            "t": "Mother and daughter"
          },
          {
            "k": "C",
            "t": "Teacher and student"
          }
        ],
        "narration": "Woman: I just got back from an amazing vacation with Lisa! We've been friends for years, and this trip really brought us closer. I can't imagine going with anyone else. Some people think we look like mother and daughter because we care for each other so much, but it's really just best friends hanging out!",
        "correct": "A",
        "a": "Best friends",
        "vi": "Một phụ nữ kể về kỳ nghỉ. Quan hệ giữa người nói và Lisa là gì?",
        "ex": "Người ta tưởng họ là mẹ con vì thân thiết, nhưng thực ra chỉ là <b>bạn thân</b>.",
        "trHL": "Woman: I just got back from an amazing vacation with Lisa! **We've been friends for years,** and this trip really brought us closer. Some people think we look like mother and daughter because we care for each other so much, **but it's really just best friends hanging out!**",
        "viHL": "Nữ: Tớ vừa đi nghỉ với Lisa về, tuyệt lắm! **Bọn tớ là bạn nhiều năm rồi,** và chuyến đi này khiến bọn tớ thân nhau hơn. Tớ không tưởng tượng nổi đi với ai khác. Vài người tưởng tụi tớ là mẹ con vì quan tâm nhau quá, nhưng thật ra chỉ là bạn thân đi chơi thôi! (→ bạn thân)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Activity)",
      "intro": "Four people are talking about their exercise preferences. Complete the sentence below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "Mountain biking",
          "t": "Person A: I've always been drawn to outdoor activities, especially those that get my heart racing. While some of my friends prefer running or hiking, I find nothing more exciting than mountain biking. I love the challenge of rough terrains and feeling the wind rush by as I go downhill. It's also a great way to explore nature and stay fit. I try to hit the trails at least a few times a month because it's such a thrilling experience for me. It's become my go-to form of exercise whenever I have the time.",
          "letter": "A",
          "vi": "Người A thích đạp xe địa hình — thích cảm giác mạnh, địa hình gồ ghề, gió lùa khi đổ dốc.",
          "trHL": "Person A: I've always been drawn to outdoor activities, especially those that get my heart racing. While some of my friends prefer running or hiking, **I find nothing more exciting than mountain biking.** I love the challenge of rough terrains and feeling the wind rush by as I go downhill.",
          "viHL": "Người A: Tôi luôn bị cuốn hút bởi các hoạt động ngoài trời, nhất là những môn khiến tim đập nhanh. Trong khi vài người bạn thích chạy bộ hay đi bộ đường dài, **tôi thấy không gì phấn khích hơn đạp xe địa hình.** Tôi thích thử thách của địa hình gồ ghề và cảm giác gió lùa khi đổ dốc. Đó cũng là cách tuyệt để khám phá thiên nhiên và giữ dáng. Mỗi tháng tôi cố ra đường mòn vài lần vì với tôi đó là trải nghiệm cực đã. Nó thành môn tập tôi ưu tiên mỗi khi có thời gian."
        },
        {
          "label": "Speaker B",
          "answer": "Going for a run",
          "t": "Person B: When it comes to staying active, I've tried lots of different things. But I've found that I get the most out of a good jog. It's a great way to keep my energy levels up, and I enjoy how it clears my mind. I usually jog around the park or along the river near my home. It's not too fast, but it still gets my heart pumping and helps me unwind. I try to fit it into my routine as often as I can, even if it's just for 20 minutes. (jog = running)",
          "letter": "B",
          "vi": "Người B thích chạy bộ (jog) — giúp tỉnh táo, thư giãn đầu óc, chạy quanh công viên/bờ sông.",
          "trHL": "Person B: When it comes to staying active, I've tried lots of different things. But **I've found that I get the most out of a good jog.** It's a great way to keep my energy levels up. I usually jog around the park or along the river near my home. (jog = running)",
          "viHL": "Người B: Nói đến việc vận động, tôi đã thử nhiều thứ. Nhưng tôi thấy **mình được lợi nhất từ một buổi chạy bộ (jog) ngon lành.** Đó là cách hay để giữ năng lượng, và tôi thích cách nó giúp đầu óc thư thái. Tôi thường chạy quanh công viên hoặc dọc con sông gần nhà. Không quá nhanh, nhưng vẫn khiến tim đập mạnh và giúp tôi xả stress. Tôi cố đưa nó vào lịch thường xuyên nhất có thể, dù chỉ 20 phút. (jog = chạy bộ)"
        },
        {
          "label": "Speaker C",
          "answer": "Walking",
          "t": "Person C: I prefer something more low-key and calming when it comes to exercise. I'm not really into intense activities like running or biking. Instead, I find walking to be the perfect balance for me. It allows me to relax while still staying active. Whether it's in the park or just around my neighborhood, I try to get my steps in every day. It's also a nice way to clear my head after a long day at work.",
          "letter": "C",
          "vi": "Người C thích đi bộ — nhẹ nhàng, thư thái, đi mỗi ngày quanh khu phố sau giờ làm.",
          "trHL": "Person C: I prefer something more low-key and calming when it comes to exercise. I'm not really into intense activities like running or biking. **Instead, I find walking to be the perfect balance for me.** Whether it's in the park or around my neighborhood, I try to get my steps in every day.",
          "viHL": "Người C: Về tập luyện, tôi thích thứ gì đó nhẹ nhàng và êm dịu hơn. Tôi không mê những hoạt động cường độ cao như chạy hay đạp xe. Thay vào đó, **tôi thấy đi bộ là sự cân bằng hoàn hảo cho mình.** Nó cho tôi thư giãn mà vẫn vận động. Dù ở công viên hay quanh khu nhà, tôi cố đi đủ số bước mỗi ngày. Đây cũng là cách hay để thư thái đầu óc sau một ngày làm việc dài."
        },
        {
          "label": "Speaker D",
          "answer": "Horse riding",
          "t": "Person D: I've been involved in different sports over the years, but one thing that stands out for me is horse riding. There's something about being with horses that feels both calming and exciting. Riding through open fields or along forest paths is an amazing way to stay active. It's not just a workout, but also a chance to connect with animals and nature. I try to go riding whenever I have a free weekend—it's definitely my favorite way to keep fit.",
          "letter": "D",
          "vi": "Người D thích cưỡi ngựa — vừa vận động vừa gắn kết với thiên nhiên, đi vào cuối tuần rảnh.",
          "trHL": "Person D: I've been involved in different sports over the years, but one thing that stands out for me is **horse riding.** There's something about being with horses that feels both calming and exciting. Riding through open fields is an amazing way to stay active.",
          "viHL": "Người D: Nhiều năm qua tôi tham gia nhiều môn thể thao, nhưng nổi bật nhất với tôi là **cưỡi ngựa.** Ở bên những chú ngựa có gì đó vừa êm dịu vừa phấn khích. Cưỡi ngựa qua cánh đồng rộng hay dọc lối rừng là cách tuyệt để vận động. Không chỉ là bài tập, mà còn là dịp kết nối với động vật và thiên nhiên. Cứ cuối tuần rảnh là tôi lại đi cưỡi ngựa — chắc chắn là cách giữ dáng tôi thích nhất."
        }
      ],
      "qnum": 14,
      "pool": [
        "Mountain biking",
        "Going for a run",
        "Walking",
        "Horse riding"
      ],
      "intro_vi": "Bốn người nói về sở thích tập thể dục. Ghép mỗi người với hoạt động."
    },
    "p3": {
      "intro": "Listen to two people discussing the Internet. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "There is too much information on the Internet",
          "answer": "Woman",
          "vi": "Có quá nhiều thông tin trên Internet — Nữ",
          "ex": "<b>Nữ đúng.</b> Nữ mở đầu: \"I really feel there's too much information on the Internet\". Nam không nói ý này (Nam chuyển sang kỹ năng tìm kiếm) nên không phải Both."
        },
        {
          "text": "Finding information on the Internet requires skills",
          "answer": "Man",
          "vi": "Tìm thông tin trên Internet cần kỹ năng — Nam",
          "ex": "<b>Nam đúng.</b> Nam: \"Finding what we need online requires certain skills… we need to know how to filter\". Nữ chỉ đồng tình chung, không nêu ý \"kỹ năng\"."
        },
        {
          "text": "The use of internet affects the way we think",
          "answer": "Man",
          "vi": "Việc dùng Internet ảnh hưởng cách ta suy nghĩ — Nam",
          "ex": "<b>Nam đúng.</b> Nam: \"I believe the Internet affects the way we think… we often skim rather than think deeply\"."
        },
        {
          "text": "The internet makes young people less patient",
          "answer": "Both",
          "vi": "Internet khiến người trẻ kém kiên nhẫn — Cả hai",
          "ex": "<b>Cả hai.</b> Nữ: \"constant scrolling… can make young people less patient\"; Nam đồng tình: \"Exactly! They expect instant results\" → cả hai."
        }
      ],
      "transcript": "Woman: You know, I really feel there's too much information on the Internet. It can be overwhelming sometimes. It's hard to know what's credible.\nMan: Honestly, I think it's more about how we search for information. Finding what we need online requires certain skills. We need to know how to filter through all that content.\nWoman: Definitely! If you don't know how to search properly, you can easily get lost in all that noise.\nMan: And I believe the Internet affects the way we think. With so much information available, we often skim rather than think deeply about topics.\nWoman: That's an interesting point. I hadn't thought about that. But I do see how the constant scrolling and quick answers can make young people less patient.\nMan: Exactly! They expect instant results. It's like waiting for anything has become a challenge.\nWoman: Right! So, while the Internet offers us a wealth of knowledge, it also changes our patience and thinking patterns.",
      "qnum": 15,
      "intro_vi": "Hai người thảo luận về Internet. Xác định quan điểm thuộc về nam, nữ, hay cả hai.",
      "trHL": "Woman: **I really feel there's too much information on the Internet.** It's hard to know what's credible.\nMan: **Finding what we need online requires certain skills.** We need to know how to filter through all that content.\nMan: **And I believe the Internet affects the way we think.** We often skim rather than think deeply.\nWoman: the constant scrolling can **make young people less patient**. Man: **Exactly! They expect instant results.**",
      "viHL": "Nữ: **Tớ thấy có quá nhiều thông tin trên Internet.** Khó mà biết thông tin nào đáng tin.\nNam: **Tìm được thứ mình cần trên mạng đòi hỏi kỹ năng nhất định.** Phải biết cách lọc qua đống nội dung.\nNam: **Và tớ tin Internet ảnh hưởng đến cách ta suy nghĩ.** Ta thường lướt qua thay vì nghĩ sâu.\nNữ: việc lướt liên tục **khiến giới trẻ kém kiên nhẫn**. Nam: **Chính xác! Họ mong kết quả tức thì.**"
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to an announcer talking about a newly released novel and answer the questions below.",
        "questions": [
          {
            "q": "What does the announcer say about the new novel?",
            "a": "It is different from his earlier works",
            "vi": "Người dẫn nói gì về cuốn tiểu thuyết mới?",
            "ex": "<b>Đáp án B.</b> Người dẫn nói Parker vốn viết truyện tình nhẹ, nhưng cuốn mới \"is quite different\" — khai thác hồi hộp, bí ẩn. → khác các tác phẩm trước.<br>• A sai: đây KHÔNG phải truyện tình điển hình, mà rời xa dòng đó.<br>• C sai: không hề nhắc review kém; độc giả còn \"excited about this new direction\".",
            "opts": [
              {
                "k": "A",
                "t": "It is a typical romantic story"
              },
              {
                "k": "B",
                "t": "It is different from his earlier works"
              },
              {
                "k": "C",
                "t": "It received poor reviews"
              }
            ],
            "correct": "B"
          },
          {
            "q": "What does the announcer say the writer should do in the future?",
            "a": "He should listen to critics before writing his next work",
            "vi": "Người dẫn nói tác giả nên làm gì trong tương lai?",
            "ex": "<b>Đáp án C.</b> Người dẫn khuyên \"it's important for Parker to pay attention to the critics' advice as he works on his next book\" → nên nghe giới phê bình.<br>• A sai: không ai bảo chỉ viết lại truyện tình.<br>• B sai: không hề bảo ngừng viết truyện hồi hộp; ngược lại còn khen anh viết được nhiều phong cách.",
            "opts": [
              {
                "k": "A",
                "t": "He should write only romance again"
              },
              {
                "k": "B",
                "t": "He should stop writing thrillers"
              },
              {
                "k": "C",
                "t": "He should listen to critics before writing his next work"
              }
            ],
            "correct": "C"
          }
        ],
        "t": "Announcer: Good evening, everyone! Today, we're excited to talk about the latest novel by popular author James Parker. He is known for his softer, romantic stories like Whispers of the Heart, which have touched the hearts of many readers. However, his new novel, Shadow in the Night, is quite different. In Shadow in the Night, Parker explores a thrilling world of suspense and mystery. He moves away from his gentle love stories to deliver an exciting plot filled with unexpected twists. The tension in this book is much higher, showing that he can write in different styles. While many readers are excited about this new direction, I believe it's important for Parker to pay attention to the critics' advice as he works on his next book. Their feedback can help him improve his writing and find the right balance between romance and thrill that fans appreciate. Stay tuned for more updates on this talented author!",
        "trHL": "Announcer: Good evening! Today we talk about the latest novel by James Parker. He is known for his softer, romantic stories like Whispers of the Heart. **However, his new novel, Shadow in the Night, is quite different.** In it, Parker explores a thrilling world of suspense and mystery. He moves away from his gentle love stories. **While many readers are excited, I believe it's important for Parker to pay attention to the critics' advice as he works on his next book.** Their feedback can help him improve.",
        "viHL": "Người dẫn: Chào buổi tối cả nhà! Hôm nay, chúng ta rất hào hứng nói về cuốn tiểu thuyết mới nhất của tác giả nổi tiếng James Parker. Ông được biết đến với những câu chuyện nhẹ nhàng, lãng mạn như Whispers of the Heart, từng chạm đến trái tim nhiều độc giả. Tuy nhiên, cuốn tiểu thuyết mới của ông, Shadow in the Night, lại khá khác biệt. Trong đó, Parker khám phá một thế giới hồi hộp và bí ẩn đầy kịch tính. Ông rời bỏ những chuyện tình dịu dàng để mang đến một cốt truyện gay cấn đầy những bước ngoặt bất ngờ. Sự căng thẳng trong cuốn sách này cao hơn nhiều, cho thấy ông có thể viết nhiều phong cách khác nhau. Trong khi nhiều độc giả háo hức với hướng đi mới này, tôi cho rằng Parker nên chú ý đến lời khuyên của giới phê bình khi viết cuốn tiếp theo. Phản hồi của họ có thể giúp ông cải thiện lối viết và tìm được sự cân bằng phù hợp giữa lãng mạn và hồi hộp mà người hâm mộ yêu thích. Hãy đón xem thêm cập nhật về tác giả tài năng này!"
      },
      {
        "num": 17,
        "intro": "Listen to an expert talking about professionalism and answer the questions below.",
        "questions": [
          {
            "q": "What does the expert say being professional is all about?",
            "a": "To maintain positive attitude",
            "vi": "Chuyên gia nói tính chuyên nghiệp cốt lõi là gì?",
            "ex": "<b>Đáp án A.</b> Chuyên gia nói cần \"friendly, open-minded, and willing to help\" và \"an optimistic attitude\" → giữ thái độ tích cực.<br>• B và C sai: đó là quan niệm CŨ (\"in the past... dressing well and following strict rules\"), không còn là cốt lõi ngày nay.",
            "opts": [
              {
                "k": "A",
                "t": "To maintain positive attitude"
              },
              {
                "k": "B",
                "t": "To dress formally"
              },
              {
                "k": "C",
                "t": "To follow strict rules"
              }
            ],
            "correct": "A"
          },
          {
            "q": "What does the expert say about the definition of professionalism?",
            "a": "Our definition of it is changing",
            "vi": "Chuyên gia nói gì về định nghĩa của tính chuyên nghiệp?",
            "ex": "<b>Đáp án B.</b> Chuyên gia nói \"our definition of professionalism is no longer the same as it was 40 years ago\" → định nghĩa đang thay đổi.<br>• A sai: trái ngược — nó KHÔNG còn như xưa.<br>• C sai: \"chỉ là ăn mặc đẹp\" là cách hiểu cũ, nay đã mở rộng (linh hoạt, dùng công nghệ...).",
            "opts": [
              {
                "k": "A",
                "t": "It has stayed the same for decades"
              },
              {
                "k": "B",
                "t": "Our definition of it is changing"
              },
              {
                "k": "C",
                "t": "It only means dressing well"
              }
            ],
            "correct": "B"
          }
        ],
        "t": "Good morning, everyone! Today, I want to talk about professionalism and how it has changed over the years. To be seen as a professional, it's essential to be friendly, open-minded, and willing to help others. An optimistic attitude not only makes a good impression but also creates a better work environment. Additionally, with the rapid changes in technology and globalization, our definition of professionalism is no longer the same as it was 40 years ago. In the past, being professional often meant simply dressing well and following strict rules. Now, it includes being adaptable, understanding different cultures, and using technology effectively. As we continue to evolve in our careers, we must embrace these changes and redefine what it means to be a professional. By doing so, we can better meet the needs of our diverse workplaces and succeed in today's fast-paced world. Thank you!",
        "trHL": "Good morning! Today I want to talk about professionalism and how it has changed. **To be seen as a professional, it's essential to be friendly, open-minded, and willing to help others. An optimistic attitude makes a good impression.** Additionally, with rapid changes in technology and globalization, **our definition of professionalism is no longer the same as it was 40 years ago.** In the past it meant dressing well and following strict rules. Now it includes being adaptable and using technology effectively.",
        "viHL": "Chào buổi sáng cả nhà! Hôm nay tôi muốn nói về sự chuyên nghiệp và cách nó thay đổi qua năm tháng. Để được xem là chuyên nghiệp, điều thiết yếu là thân thiện, cởi mở và sẵn lòng giúp đỡ người khác. Thái độ lạc quan không chỉ tạo ấn tượng tốt mà còn tạo môi trường làm việc tốt hơn. Thêm nữa, với những thay đổi nhanh chóng về công nghệ và toàn cầu hóa, định nghĩa về sự chuyên nghiệp của chúng ta không còn như 40 năm trước. Xưa kia, chuyên nghiệp thường chỉ đơn giản là ăn mặc đẹp và tuân theo quy tắc nghiêm ngặt. Giờ đây, nó còn bao gồm khả năng thích nghi, hiểu các nền văn hóa khác nhau và sử dụng công nghệ hiệu quả. Khi tiếp tục phát triển trong sự nghiệp, chúng ta phải đón nhận những thay đổi này và định nghĩa lại thế nào là chuyên nghiệp. Nhờ đó, ta đáp ứng tốt hơn nhu cầu của môi trường làm việc đa dạng và thành công trong thế giới hối hả ngày nay. Cảm ơn!"
      }
    ]
  },
  {
    "num": 2,
    "p1": [
      {
        "n": 1,
        "q": "A woman is talking about her house. What is she going to change in their house?",
        "opts": [
          {
            "k": "A",
            "t": "The window"
          },
          {
            "k": "B",
            "t": "The car"
          },
          {
            "k": "C",
            "t": "The computer"
          }
        ],
        "narration": "Woman: I've always loved the ocean, that is why I initially wanted to install a big window that looks out to the river at my house. But now my husband and I realized it was too big and now too much sunshine got in. My car got heated and the computer next to the window always seemed like it would explode. I have no choice but to change it into another window that can close entirely.",
        "correct": "A",
        "a": "The window",
        "trHL": "Woman: I've always loved the ocean, that is why I initially wanted to install a big window that looks out to the river at my house. **But now my husband and I realized it was too big and too much sunshine got in.** My car got heated and the computer next to the window always seemed like it would explode. **I have no choice but to change it into another window that can close entirely.**",
        "viHL": "Nữ: Tôi luôn yêu biển, vì thế ban đầu tôi muốn lắp một cửa sổ lớn nhìn ra sông ở nhà. **Nhưng giờ vợ chồng tôi nhận ra nó quá lớn và nắng lọt vào quá nhiều.** Xe tôi nóng ran, còn cái máy tính cạnh cửa sổ lúc nào cũng như sắp nổ tới nơi. Tôi đành phải đổi sang một loại cửa sổ có thể đóng kín hoàn toàn."
      },
      {
        "n": 2,
        "q": "A receptionist is checking the client list of a clinic. How many clients are Americans?",
        "opts": [
          {
            "k": "A",
            "t": "One"
          },
          {
            "k": "B",
            "t": "Two"
          },
          {
            "k": "C",
            "t": "Three"
          }
        ],
        "narration": "Receptionist: Alright, let me go over the list of clients for today. We've got Carl, Harry, and Matthew, all from the UK. Leslie, who's from the US, is also scheduled for an appointment. Then, we have two more clients coming in from France. So that gives us one American, a few from the UK, and the rest from France. It looks like everything's in order!",
        "correct": "A",
        "a": "One",
        "trHL": "Receptionist: Let me go over the list of clients for today. We've got Carl, Harry, and Matthew, all from the UK. **Leslie, who's from the US, is also scheduled.** Then, we have two more clients from France. **So that gives us one American,** a few from the UK, and the rest from France.",
        "viHL": "Lễ tân: Rồi, để tôi điểm qua danh sách khách hôm nay. Có Carl, Harry và Matthew, đều từ Anh. **Leslie, người Mỹ, cũng có lịch hẹn.** Rồi còn hai khách nữa đến từ Pháp. Vậy là một người Mỹ, vài người Anh, còn lại là Pháp. Xem ra mọi thứ đều ổn!"
      },
      {
        "n": 3,
        "q": "Listen to Anna talking about her routine. Where does Anna go for a walk every morning?",
        "opts": [
          {
            "k": "A",
            "t": "park"
          },
          {
            "k": "B",
            "t": "neighborhood"
          },
          {
            "k": "C",
            "t": "college"
          }
        ],
        "narration": "I really like to walk in the mornings. Every day, I take a nice walk before my classes start. I could walk around my neighborhood, but I prefer going to college. It's a great way for me to get a bit of exercise and clear my mind before the day begins. The campus is so peaceful in the mornings.",
        "correct": "C",
        "a": "college",
        "trHL": "I really like to walk in the mornings. Every day, I take a nice walk before my classes start. I could walk around my neighborhood, **but I prefer going to college.** It's a great way for me to get exercise and clear my mind. The campus is so peaceful in the mornings.",
        "viHL": "Tôi rất thích đi bộ vào buổi sáng. Mỗi ngày tôi đi bộ một vòng trước khi vào lớp. Tôi có thể đi quanh khu nhà mình, **nhưng tôi thích đi tới trường đại học hơn.** Đó là cách hay để tôi vận động chút và thư thái đầu óc trước khi bắt đầu ngày mới. Khuôn viên trường buổi sáng thật yên bình."
      },
      {
        "n": 4,
        "q": "Listen to a girl calling the cafe. What did she forget, and where did she leave it?",
        "opts": [
          {
            "k": "A",
            "t": "on the counter"
          },
          {
            "k": "B",
            "t": "in the corner"
          },
          {
            "k": "C",
            "t": "near the door"
          }
        ],
        "narration": "\"Hi, I was at your cafe this afternoon, and I think I left something there. I remember having it when I sat at a small table in the corner. I checked the counter and near the door before I left, but I must have forgotten it in the corner after all. Could you please look there?\"",
        "correct": "B",
        "a": "in the corner",
        "trHL": "Hi, I was at your cafe this afternoon, and I think I left something there. **I remember having it when I sat at a small table in the corner.** I checked the counter and near the door before I left, **but I must have forgotten it in the corner after all.** Could you please look there?",
        "viHL": "\"Chào, chiều nay tôi có ghé quán của bạn và hình như để quên đồ ở đó. **Tôi nhớ lúc ngồi ở cái bàn nhỏ trong góc thì vẫn còn cầm nó.** Tôi đã kiểm tra quầy và gần cửa trước khi về, nhưng chắc là đã bỏ quên trong góc rồi. Bạn xem giúp tôi ở đó nhé?\" (→ trong góc)"
      },
      {
        "n": 5,
        "q": "Helen is calling a friend about the place her whole family is standing while seeing her off to college. Where are they standing?",
        "opts": [
          {
            "k": "A",
            "t": "library complex"
          },
          {
            "k": "B",
            "t": "university area"
          },
          {
            "k": "C",
            "t": "Residential area"
          }
        ],
        "narration": "Woman: Hi, I just wanted to call quickly before we head off. My family is all here to see me and we're standing in this big area with lots of houses and apartments. It's a nice residential area with some trees and small shops nearby. We're not right by the university but it's close enough. There are lots of other students and families here too. Saying goodbye feels a bit emotional, but I'm also really excited to start this new journey.",
        "correct": "C",
        "a": "Residential area",
        "trHL": "We're standing in this big area with lots of houses and apartments. **It's a nice residential area** with some trees and small shops nearby. We're not right by the university but it's close enough.",
        "viHL": "Helen: Cả nhà đang đứng ở khu rộng có nhiều nhà và chung cư. **Đây là một khu dân cư dễ chịu**, có cây và vài cửa hàng nhỏ. Không ngay cạnh trường đại học nhưng cũng gần."
      },
      {
        "n": 6,
        "q": "A tour guide is talking about the vacation list of activities. What can people do in the afternoon?",
        "opts": [
          {
            "k": "A",
            "t": "Join a dance class"
          },
          {
            "k": "B",
            "t": "Play golf"
          },
          {
            "k": "C",
            "t": "Go shopping"
          }
        ],
        "narration": "Man: Now, let's talk about the afternoon activities. For those interested, we have a golf course available where you can spend your afternoon playing golf. If golf isn't your thing, don't worry, there's also a dance class scheduled in the evening. And of course, you can always go shopping in the nearby stores later on but bear in mind, the store will only open in the morning.",
        "correct": "B",
        "a": "Play golf",
        "trHL": "Man: Now, let's talk about the afternoon activities. **For those interested, we have a golf course available where you can spend your afternoon playing golf.** If golf isn't your thing, there's also a dance class scheduled in the evening. You can always go shopping in the nearby stores, but the store will only open in the morning.",
        "viHL": "Nam: Giờ nói về hoạt động buổi chiều. Ai quan tâm thì **chúng ta có một sân golf để các bạn chơi golf cả buổi chiều.** Nếu golf không hợp với bạn, đừng lo, còn có lớp khiêu vũ vào buổi tối. Và tất nhiên bạn luôn có thể đi mua sắm ở các cửa hàng gần đó sau, nhưng nhớ là cửa hàng chỉ mở buổi sáng."
      },
      {
        "n": 7,
        "q": "Doctor's office is calling about a change in the appointment. When is the new appointment?",
        "opts": [
          {
            "k": "A",
            "t": "On Thursday 13th"
          },
          {
            "k": "B",
            "t": "On Thursday 30th"
          },
          {
            "k": "C",
            "t": "On Friday 14th"
          }
        ],
        "narration": "Hello! This is the doctor's office calling to change your appointment. I wanted to let you know that the new appointment is on Thursday the 13th. I understand you might have been expecting it to be on Friday the 14th, but we're all off this day due to the national dentist holiday. Please let us know if that works for you!",
        "correct": "A",
        "a": "On Thursday 13th",
        "trHL": "Hello! This is the doctor's office calling to change your appointment. **I wanted to let you know that the new appointment is on Thursday the 13th.** I understand you might have been expecting it to be on Friday the 14th, but we're all off this day due to the national dentist holiday.",
        "viHL": "Chào! Đây là phòng khám gọi để đổi lịch hẹn của bạn. **Tôi muốn báo rằng lịch hẹn mới là Thứ Năm ngày 13.** Tôi hiểu bạn có thể đã mong nó vào Thứ Sáu ngày 14, nhưng hôm đó chúng tôi nghỉ do ngày lễ nha khoa toàn quốc. Báo lại cho chúng tôi nếu ngày đó tiện với bạn nhé!"
      },
      {
        "n": 8,
        "q": "Alice is calling her friend. What did she lose?",
        "opts": [
          {
            "k": "A",
            "t": "A book"
          },
          {
            "k": "B",
            "t": "A laptop"
          },
          {
            "k": "C",
            "t": "A phone"
          }
        ],
        "narration": "Hey, it's Alice. I think I might have left something at your house. I had my book with me. It's in my backpack. My laptop's here too. But I can't find my phone anywhere! Did you happen to see it after I left? I think I might have left it on the table.",
        "correct": "C",
        "a": "A phone",
        "trHL": "Hey, it's Alice. I think I might have left something at your house. I had my book with me. It's in my backpack. My laptop's here too. **But I can't find my phone anywhere!** Did you happen to see it after I left?",
        "viHL": "Này, Alice đây. Hình như tớ để quên gì đó ở nhà cậu. Sách thì tớ có mang theo, nó trong ba lô. Laptop cũng ở đây. **Nhưng tớ tìm mãi không thấy điện thoại đâu cả!** Cậu có thấy nó sau khi tớ về không? Tớ nghĩ chắc để quên trên bàn rồi. (→ điện thoại)"
      },
      {
        "n": 9,
        "q": "The woman is calling a friend about meeting for dinner. How long does it take to get to the station?",
        "opts": [
          {
            "k": "A",
            "t": "30 minutes"
          },
          {
            "k": "B",
            "t": "40 minutes"
          },
          {
            "k": "C",
            "t": "50 minutes"
          }
        ],
        "narration": "Woman: I'm excited about dinner tonight. I just need to check how long it takes to get to the station. Hmm, I think it takes about 40 minutes if I walk quickly. I should leave soon so I don't miss the train, or else that would be another 30 minutes. I can't wait to try that new restaurant.",
        "correct": "B",
        "a": "40 minutes",
        "trHL": "I just need to check how long it takes to get to the station. **I think it takes about 40 minutes if I walk quickly.** I should leave soon so I don't miss the train.",
        "viHL": "Nữ: Để xem đến ga mất bao lâu. **Chắc khoảng 40 phút nếu tôi đi nhanh.** Phải đi sớm kẻo lỡ tàu, không thì mất thêm 30 phút nữa."
      },
      {
        "n": 10,
        "q": "Listen to a man talking about their train journey. What time did the train depart?",
        "opts": [
          {
            "k": "A",
            "t": "9:00"
          },
          {
            "k": "B",
            "t": "9:30"
          },
          {
            "k": "C",
            "t": "10:00"
          }
        ],
        "narration": "\"This morning was rough at the station. I thought the train would leave around 9:00, but I heard it would be delayed. It finally departed at 9:30, though some people said it might be even later. Usually, if it's delayed, it could leave as late as 10:00. I'm glad it didn't take that long today!\"",
        "correct": "B",
        "a": "9:30",
        "trHL": "This morning was rough at the station. I thought the train would leave around 9:00, but I heard it would be delayed. **It finally departed at 9:30,** though some people said it might be even later. Usually, if it's delayed, it could leave as late as 10:00.",
        "viHL": "\"Sáng nay ở ga thật vất vả. Tôi tưởng tàu sẽ chạy khoảng 9:00, nhưng nghe nói bị hoãn. **Cuối cùng nó khởi hành lúc 9:30,** dù có người bảo có thể còn trễ hơn. Thường nếu hoãn thì có thể chạy muộn tới tận 10:00. May là hôm nay không lâu đến thế!\""
      },
      {
        "n": 11,
        "q": "Listen to a woman asking about a flight. How much does the flight in the morning cost?",
        "opts": [
          {
            "k": "A",
            "t": "300 pounds"
          },
          {
            "k": "B",
            "t": "350 pounds"
          },
          {
            "k": "C",
            "t": "400 pounds"
          }
        ],
        "narration": "Woman: I'm looking at flights and comparing prices. The morning flight I want is £350, which is a bit more than the £300 one later in the day. There's also another option that costs 400 pounds but it includes extra services I don't need, so I think I'll stick with the 350-pound one since it leaves at the right time for me.",
        "correct": "B",
        "a": "350 pounds",
        "trHL": "I'm looking at flights. **The morning flight I want is £350**, a bit more than the £300 one later in the day. Another option costs 400 pounds but includes extras I don't need.",
        "viHL": "Nữ: Tôi đang so giá vé máy bay. **Chuyến sáng tôi muốn giá £350**, nhỉnh hơn chuyến £300 buổi chiều. Còn một vé £400 nhưng kèm dịch vụ tôi không cần."
      },
      {
        "n": 12,
        "q": "Listen to a friend talking about selling her music player. How much did she sell it for?",
        "opts": [
          {
            "k": "A",
            "t": "50 dollars"
          },
          {
            "k": "B",
            "t": "60 dollars"
          },
          {
            "k": "C",
            "t": "40 dollars"
          }
        ],
        "narration": "Woman: I sold my old music player last week. I considered selling it for around $60 since it was in good condition, but I thought $40 would be a bit too low. I finally sold it for $50, which felt just right. Now I have a bit of extra cash to save or spend on something new.",
        "correct": "A",
        "a": "50 dollars",
        "trHL": "I considered $60 since it was in good condition, but $40 felt too low. **I finally sold it for $50**, which felt just right.",
        "viHL": "Nữ: Tôi tính bán $60 vì máy còn tốt, nhưng $40 thì thấp quá. **Cuối cùng tôi bán được $50**, thấy vừa phải."
      },
      {
        "n": 13,
        "q": "Listen to a woman explaining why she was late. What is the main reason she gets late?",
        "opts": [
          {
            "k": "A",
            "t": "Overslept"
          },
          {
            "k": "B",
            "t": "Forgot something"
          },
          {
            "k": "C",
            "t": "Missed the train"
          }
        ],
        "narration": "Woman: I've been late several times recently. Sometimes I oversleep, but that wasn't the case today. I actually left on time, but I missed the train at the last minute. It's always the main reason I end up late. I try to double-check everything I need, so forgetting something isn't usually an issue for me either.",
        "correct": "C",
        "a": "Missed the train",
        "trHL": "Sometimes I oversleep, but not today. I left on time, but **I missed the train at the last minute. It's always the main reason I end up late.**",
        "viHL": "Nữ: Đôi khi tôi ngủ quên, nhưng hôm nay thì không. Tôi ra đúng giờ, nhưng **lỡ tàu vào phút chót — đó luôn là lý do chính khiến tôi trễ.**"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Opinion)",
      "intro": "Listen to four people talking about doing exercises and answer the questions below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "Improve work performance",
          "t": "Person A: Exercise has become essential in my life, especially with my demanding and stressful job. The workload can be overwhelming at times, leaving me feeling exhausted and overwhelmed. That's why I turn to exercise as a way to unwind and rejuvenate. Whether it's going for a run, practicing yoga, or even just taking a brisk walk, exercise helps me release stress and clear my mind. I've noticed that after exercising, I feel more focused, energized, and ready to tackle my work with renewed vigor. It's incredible how something as simple as exercise can greatly improve my work performance and overall well-being.",
          "letter": "A",
          "trHL": "Person A: Exercise has become essential in my life, especially with my demanding and stressful job. **I've noticed that after exercising, I feel more focused, energized, and ready to tackle my work.** It's incredible how exercise can greatly improve my work performance.",
          "viHL": "Người A: Tập thể dục đã thành điều thiết yếu trong đời tôi, nhất là với công việc căng thẳng và đòi hỏi cao. Đôi khi khối lượng công việc quá tải khiến tôi kiệt sức. Vì thế tôi tìm đến tập luyện như cách thư giãn và nạp lại năng lượng. Dù là chạy bộ, tập yoga hay chỉ đi bộ nhanh, tập luyện giúp tôi giải tỏa căng thẳng và thư thái đầu óc. Tôi nhận thấy sau khi tập, tôi tập trung hơn, tràn năng lượng và sẵn sàng làm việc với sức sống mới. **Thật kỳ diệu khi một việc đơn giản như tập luyện lại cải thiện đáng kể hiệu suất công việc và sức khỏe tổng thể của tôi.**"
        },
        {
          "label": "Speaker B",
          "answer": "Find exercise tiring",
          "t": "Person B: Honestly? Exercise wears me out. The idea of getting all sweaty and sore doesn't excite me at all. Every time I try to work out, it feels like I'm running on empty within minutes. And people say it gives them energy—are we talking about the same thing? I feel more tired just thinking about the treadmill! I know it's supposed to be good for me, and I try to do it for my health, but I don't get that rush people talk about. Exercise for me is just… exhausting. Why do something that makes me want to lie down for three days afterward?",
          "letter": "B",
          "trHL": "Person B: Honestly? **Exercise wears me out.** Every time I try to work out, it feels like I'm running on empty within minutes. I feel more tired just thinking about the treadmill! Exercise for me is just… exhausting.",
          "viHL": "Người B: Thật lòng à? Tập luyện khiến tôi kiệt sức. Ý nghĩ đổ mồ hôi và đau nhức chẳng làm tôi hứng thú chút nào. **Mỗi lần thử tập, chỉ vài phút là tôi thấy cạn kiệt sức.** Người ta bảo nó cho họ năng lượng — có phải mình đang nói về cùng một thứ không nhỉ? Chỉ nghĩ đến máy chạy bộ là tôi đã thấy mệt hơn! Tôi biết nó tốt cho mình, và tôi cố tập vì sức khỏe, nhưng tôi chẳng có cái cảm giác phấn chấn mà người ta hay nói. Với tôi tập luyện chỉ… mệt mỏi. Sao lại làm việc khiến tôi chỉ muốn nằm bẹp ba ngày sau đó? (→ thấy tập mệt)"
        },
        {
          "label": "Speaker C",
          "answer": "Have fun exercising with others",
          "t": "Person C: \"Exercising is a blast when you're with the right people! I've joined a few group classes, and they're like a party every time. The music is pumping, everyone's in sync, and it feels like we're all in this together. Working out alone can get boring, but with friends? You laugh, you encourage each other, and suddenly, an hour has flown by. We push each other, you know? It's kind of amazing—half the time, I forget I'm even working out. I actually look forward to it. The camaraderie makes it worth every minute.\"",
          "letter": "C",
          "trHL": "Person C: Exercising is a blast when you're with the right people! I've joined a few group classes. **Working out alone can get boring, but with friends? You laugh, you encourage each other.** The camaraderie makes it worth every minute.",
          "viHL": "Người C: \"Tập luyện vui cực khi ở cùng đúng người! Tôi tham gia vài lớp nhóm, mỗi buổi như một bữa tiệc. Nhạc xập xình, ai cũng đồng điệu, cảm giác như tất cả cùng chung một hội. **Tập một mình dễ chán, nhưng với bạn bè thì khác? Bạn cười, động viên nhau, và bỗng nhiên một tiếng đã trôi qua.** Bọn tôi thúc đẩy nhau, bạn hiểu chứ? Kỳ lạ là — nhiều khi tôi quên cả việc mình đang tập. Tôi thật sự mong đến buổi tập. Tình đồng đội khiến từng phút đều đáng giá.\" (→ tập cùng người khác cho vui)"
        },
        {
          "label": "Speaker D",
          "answer": "Hate exercising",
          "t": "Person D: Exercise? Ugh, I can't stand it. I know it's supposed to be 'good for you' and all that, but I find it completely miserable. The sweat, the strain, the way my muscles burn afterward—it's like a punishment. People say it'll get better or that I'll start to like it eventually, but I've tried, and I still hate it. Honestly, life's too short to spend it doing something you can't stand. There are other ways to be healthy that don't involve torturing myself. I'd rather read a book than jog any day.",
          "letter": "D",
          "trHL": "Person D: Exercise? Ugh, **I can't stand it.** The sweat, the strain, the burn—it's like a punishment. People say I'll like it eventually, but I've tried, and **I still hate it.** I'd rather read a book than jog any day.",
          "viHL": "Người D: Tập luyện á? Ối, tôi chịu không nổi. Tôi biết nó được cho là 'tốt cho bạn' các kiểu, nhưng tôi thấy cực kỳ khổ sở. Mồ hôi, gắng sức, cơ bắp rát bỏng sau đó — như một hình phạt. Người ta bảo rồi sẽ đỡ hơn hoặc rồi tôi sẽ thích, nhưng tôi thử rồi, và vẫn ghét. **Thật lòng, đời quá ngắn để làm điều mình không chịu nổi.** Có cách khác để khỏe mà không phải hành xác. Thà đọc sách còn hơn đi chạy bộ. (→ ghét tập luyện)"
        }
      ],
      "qnum": 14,
      "pool": [
        "Improve work performance",
        "Find exercise tiring",
        "Have fun exercising with others",
        "Hate exercising"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing Politics. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "Young people are more into politics",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nữ mở đầu \"young people are becoming much more interested in politics\"; Nam đáp \"I completely agree!\" → cả hai cùng ý."
        },
        {
          "text": "Social media change politics",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"social media plays a big role... help spread political information\". Nam lại cho rằng người ta hiểu biết là nhờ báo chí truyền thống, không phải mạng xã hội → không phải Man/Both."
        },
        {
          "text": "People are now better informed on politics",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"people are becoming better informed... through traditional news sources\". Nữ nhấn mạnh mạng xã hội chứ không nói ý này → chỉ Nam."
        },
        {
          "text": "More women pursue politics",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"encouraging to see more women pursuing careers in politics\"; Nữ đáp \"Absolutely! More representation is always positive\" → cùng đồng ý."
        }
      ],
      "transcript": "Statement | Answer Woman: Politics have been a very common topic lately. I've noticed that young people are becoming much more interested in politics lately. It's great to see them engaging in discussions and activism. Man: I completely agree! It's refreshing to see younger generations taking a stand on important issues. Woman: I also think social media plays a big role in this. Platforms like Twitter and Instagram help spread political information quickly and connect people with similar interests. Man: Actually I believe people are becoming better informed about politics not because of social media but through traditional news sources. Many are actively seeking information to understand the issues better. Woman: I see your point, but I think social media has a unique impact. It allows for diverse voices to be heard that might not be represented in mainstream media. Man: It's also encouraging to see more women pursuing careers in politics. It brings different perspectives to the table, which is essential for a balanced approach to governance. Woman: Absolutely! More representation is always a positive step forward.",
      "qnum": 15,
      "trHL": "Woman: **Young people are becoming much more interested in politics lately.** Man: **I completely agree!** It's refreshing to see younger generations taking a stand. **Woman: I also think social media plays a big role.** Platforms like Twitter and Instagram help spread political information. **Man: Actually I believe people are becoming better informed about politics through traditional news sources,** not social media. Woman: I see your point, but social media has a unique impact. **Man: It's also encouraging to see more women pursuing careers in politics. Woman: Absolutely! More representation is always positive.**",
      "viHL": "Nữ: Dạo này chính trị là chủ đề rất phổ biến. Tớ để ý giới trẻ ngày càng quan tâm đến chính trị. Thật tuyệt khi thấy họ tham gia thảo luận và hoạt động xã hội. Nam: Tớ hoàn toàn đồng ý! Thật đáng mừng khi thấy thế hệ trẻ lên tiếng về những vấn đề quan trọng. Nữ: Tớ cũng nghĩ mạng xã hội đóng vai trò lớn trong việc này. Các nền tảng như Twitter và Instagram giúp lan truyền thông tin chính trị nhanh chóng và kết nối những người có cùng mối quan tâm. Nam: Thật ra tớ tin người ta hiểu biết hơn về chính trị không phải nhờ mạng xã hội mà qua các nguồn tin truyền thống. Nhiều người chủ động tìm thông tin để hiểu vấn đề rõ hơn. Nữ: Tớ hiểu ý cậu, nhưng tớ nghĩ mạng xã hội có tác động riêng. Nó cho phép những tiếng nói đa dạng được lắng nghe, những tiếng nói có thể không được đại diện trên truyền thông chính thống. Nam: Cũng đáng mừng khi thấy nhiều phụ nữ theo đuổi sự nghiệp chính trị. Nó mang lại những góc nhìn khác nhau, điều thiết yếu cho một cách quản trị cân bằng. Nữ: Chắc chắn rồi! Nhiều đại diện hơn luôn là bước tiến tích cực."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a writer talking about her experience in writing and choose the correct answer.",
        "questions": [
          {
            "q": "What does the writer believe helps her the most in her writing process?",
            "a": "Create dedicated periods for writing",
            "opts": [
              {
                "k": "A",
                "t": "Writing every day for 20 minutes"
              },
              {
                "k": "B",
                "t": "Finding a quiet space"
              },
              {
                "k": "C",
                "t": "Create dedicated periods for writing"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> Nhà văn nói \"establishing specific time slots for writing that fit my style is what helps me the most\" → lập khung giờ viết riêng.<br>• A và B sai: đó là cách \"many people think\" (viết 20 phút/ngày, tìm chỗ yên tĩnh) — hợp với người khác, không phải điều giúp cô nhất."
          },
          {
            "q": "What does the writer regret doing during her experience with writer's block?",
            "a": "Refuse to seek advice of others",
            "opts": [
              {
                "k": "A",
                "t": "Refuse to seek advice of others"
              },
              {
                "k": "B",
                "t": "Taking too many breaks"
              },
              {
                "k": "C",
                "t": "Writing too fast"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> Cô tiếc \"I regret not reaching out for guidance from others... I thought I could handle everything on my own\" → hối hận vì không hỏi lời khuyên.<br>• B, C sai: không hề nhắc tới nghỉ nhiều hay viết quá nhanh."
          }
        ],
        "t": "Hi everyone! I'd like to share my experience with writer's block during the process of writing my new bestseller. Many people think that to write well, you need to sit down every day for 15 to 20 minutes or find a quiet space. While those strategies work for some, I've found that establishing specific time slots for writing that truly fit my style is what helps me the most. However, I did face significant writer's block at one point, and looking back, I regret not reaching out for guidance from others. I thought I could handle everything on my own, but sometimes it's vital to get an outside perspective. Talking to fellow writers and mentors could have helped me overcome that block much faster. Now I understand that collaboration and sharing ideas can inspire creativity. So, if you ever find yourself stuck, don't hesitate to reach out to others!",
        "trHL": "Hi everyone! I'd like to share my experience with writer's block. Many people think you need to sit down every day for 15 to 20 minutes or find a quiet space. **While those work for some, I've found that establishing specific time slots for writing that fit my style is what helps me the most.** However, I did face significant writer's block, and **looking back, I regret not reaching out for guidance from others.** I thought I could handle everything on my own.",
        "viHL": "Chào cả nhà! Tôi muốn chia sẻ trải nghiệm của mình về hiện tượng bí ý tưởng (writer's block) trong lúc viết cuốn sách bán chạy mới. Nhiều người nghĩ để viết tốt, bạn cần ngồi xuống mỗi ngày 15-20 phút hoặc tìm một không gian yên tĩnh. Những cách đó hợp với một số người, nhưng tôi thấy việc thiết lập những khung giờ viết cụ thể thật sự hợp phong cách của mình mới giúp tôi nhiều nhất. Tuy nhiên, có lúc tôi bí ý tưởng nghiêm trọng, và nhìn lại, tôi tiếc vì đã không tìm đến người khác để xin lời khuyên. Tôi tưởng mình tự lo được mọi thứ, nhưng đôi khi có góc nhìn từ bên ngoài là điều thiết yếu. Trò chuyện với các nhà văn khác và người cố vấn có thể giúp tôi vượt qua chỗ bí đó nhanh hơn nhiều. Giờ tôi hiểu rằng hợp tác và chia sẻ ý tưởng có thể khơi nguồn sáng tạo. Vậy nên, nếu bạn thấy mình bế tắc, đừng ngần ngại tìm đến người khác!"
      },
      {
        "num": 17,
        "intro": "The radio is talking about a musician's career and latest albums. Listen and choose the correct answer.",
        "questions": [
          {
            "q": "What has the musician decided regarding his singing career?",
            "a": "He will retire from singing professionally",
            "opts": [
              {
                "k": "A",
                "t": "He will take a short break and return"
              },
              {
                "k": "B",
                "t": "He will retire from singing professionally"
              },
              {
                "k": "C",
                "t": "He will release one more album"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> MC nói ông \"has decided to retire from singing professionally... this time he's serious about stepping away for good\" → giải nghệ hẳn.<br>• A sai: khác với QUÁ KHỨ (trước kia hay nghỉ rồi quay lại), lần này rời hẳn.<br>• C sai: không nhắc phát hành thêm album."
          },
          {
            "q": "What could the musician have achieved with his recent albums?",
            "a": "He could have been more successful",
            "opts": [
              {
                "k": "A",
                "t": "He could have been more successful"
              },
              {
                "k": "B",
                "t": "He could have won awards"
              },
              {
                "k": "C",
                "t": "He could have toured worldwide"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"Many believe he could have achieved even greater success with his recent albums\" → lẽ ra đã thành công hơn.<br>• B, C sai: không nói tới giải thưởng hay lưu diễn thế giới; lý do không thành công hơn là quãng nghỉ dài làm mất đà."
          }
        ],
        "t": "Radio MC: Good afternoon, everyone! Today, we're diving into the life of a beloved musician who has decided to retire from singing professionally. Unlike in the past, where he would inform his fans and then make a comeback, this time he's serious about stepping away for good. His talent has always shone through, and many believe he could have achieved even greater success with his recent albums. However, the long break he took between projects made it difficult for him to regain his previous momentum. Fans were excited to see him return, but the gap left some wondering if he could still capture the magic he once had. As he prepares for this new chapter in his life, we can only reflect on the incredible music he's given us over the years. He leaves behind a rich legacy that will inspire future generations of artists. Stay tuned for more updates on this iconic musician!",
        "trHL": "Radio MC: Today we dive into a beloved musician who **has decided to retire from singing professionally.** Unlike in the past where he would make a comeback, this time he's serious about stepping away for good. **Many believe he could have achieved even greater success with his recent albums.** However, the long break between projects made it difficult to regain his momentum.",
        "viHL": "MC radio: Chào buổi chiều cả nhà! Hôm nay chúng ta cùng tìm hiểu cuộc đời một nhạc sĩ được yêu mến, người đã quyết định giải nghệ khỏi việc ca hát chuyên nghiệp. Khác với trước kia, khi anh báo với người hâm mộ rồi lại tái xuất, lần này anh nghiêm túc rời đi hẳn. Tài năng của anh luôn tỏa sáng, và nhiều người tin anh đã có thể đạt thành công lớn hơn nữa với những album gần đây. Tuy nhiên, quãng nghỉ dài giữa các dự án khiến anh khó lấy lại đà như trước. Người hâm mộ háo hức thấy anh trở lại, nhưng khoảng cách đó khiến vài người tự hỏi liệu anh còn giữ được sức hút ngày xưa. Khi anh chuẩn bị cho chương mới trong đời, chúng ta chỉ có thể hồi tưởng về thứ âm nhạc tuyệt vời anh đã trao suốt bao năm. Anh để lại một di sản phong phú sẽ truyền cảm hứng cho các thế hệ nghệ sĩ sau này. Hãy đón xem thêm cập nhật về người nhạc sĩ mang tính biểu tượng này!"
      }
    ]
  },
  {
    "num": 3,
    "p1": [
      {
        "n": 1,
        "q": "A mom is calling her son to remind him about picking up groceries. How much is an egg?",
        "opts": [
          {
            "k": "A",
            "t": "£1.50 (One pound fifty)"
          },
          {
            "k": "B",
            "t": "£2.50 (Two pounds fifty)"
          },
          {
            "k": "C",
            "t": "£3.50 (Three pounds fifty)"
          }
        ],
        "narration": "Hey sweetie, it's Mom! Can you please pick up three things on your way home? I need a dozen eggs, they're one pound fifty each. Also, grab a loaf of bread and some milk, please. Thanks, love you!",
        "correct": "A",
        "a": "£1.50 (One pound fifty)",
        "trHL": "Hey sweetie, it's Mom! Can you please pick up three things on your way home? **I need a dozen eggs, they're one pound fifty each.** Also, grab a loaf of bread and some milk, please.",
        "viHL": "Chào con yêu, mẹ đây! Trên đường về con mua giúp mẹ ba thứ nhé? **Mẹ cần một tá trứng, giá một bảng năm mươi mỗi… (£1.50).** Với lại mua một ổ bánh mì và ít sữa nữa. Cảm ơn con, thương con!"
      },
      {
        "n": 2,
        "q": "An author is talking about her daily routine. When does she usually write?",
        "opts": [
          {
            "k": "A",
            "t": "In the mornings"
          },
          {
            "k": "B",
            "t": "In the afternoons"
          },
          {
            "k": "C",
            "t": "In the evenings"
          }
        ],
        "narration": "Every morning, I start my day by going for a run. It helps me clear my mind and gives me energy. After lunch, at around two o'clock, I sit down at my working table, ready to write. My husband is my best critic, so I try to produce something before he gets home in the afternoon. I want to show him what I've been working on! At night, I seek motivation by watching movies or reading books. This helps me find new ideas for my stories. Writing is a journey, and each day brings something new.",
        "correct": "B",
        "a": "In the afternoons",
        "trHL": "Every morning, I start my day by going for a run. **After lunch, at around two o'clock, I sit down at my working table, ready to write.** My husband is my best critic, so I try to produce something before he gets home in the afternoon. At night, I seek motivation by watching movies.",
        "viHL": "Mỗi sáng tôi bắt đầu ngày bằng một buổi chạy bộ. Nó giúp tôi thư thái đầu óc và tiếp thêm năng lượng. **Sau bữa trưa, khoảng hai giờ, tôi ngồi vào bàn làm việc, sẵn sàng viết.** Chồng tôi là nhà phê bình giỏi nhất của tôi, nên tôi cố viết được gì đó trước khi anh về vào buổi chiều. Tôi muốn khoe với anh những gì mình đang làm! Buổi tối tôi tìm cảm hứng bằng cách xem phim hoặc đọc sách, giúp tôi có ý tưởng mới cho các câu chuyện. Viết lách là một hành trình, mỗi ngày đều có điều mới mẻ."
      },
      {
        "n": 3,
        "q": "Jack is calling to invite a friend to his house. What color is Jack's house?",
        "opts": [
          {
            "k": "A",
            "t": "Blue"
          },
          {
            "k": "B",
            "t": "Green"
          },
          {
            "k": "C",
            "t": "Red"
          }
        ],
        "narration": "Hey! It's Jack. I just moved to a new house in this busy neighborhood, and it's really cool! There are so many houses here in different colors—purple, blue, and white. My house is big and red! I'd love for you to come over and check it out. Let me know when you're free!",
        "correct": "C",
        "a": "Red",
        "trHL": "Hey! It's Jack. I just moved to a new house. There are so many houses here in different colors—purple, blue, and white. **My house is big and red!**",
        "viHL": "Này! Jack đây. Tớ vừa chuyển tới ngôi nhà mới trong khu phố nhộn nhịp này, hay lắm! Ở đây có nhiều nhà đủ màu — tím, xanh dương, trắng. **Nhà tớ thì to và màu đỏ!** Tớ rất muốn cậu ghé chơi xem thử. Rảnh lúc nào báo tớ nhé! (→ đỏ)"
      },
      {
        "n": 4,
        "q": "A man is calling his wife. Where will they meet?",
        "opts": [
          {
            "k": "A",
            "t": "At home"
          },
          {
            "k": "B",
            "t": "In the garden"
          },
          {
            "k": "C",
            "t": "Outside the shop"
          }
        ],
        "narration": "Hi honey, it's me! Just a reminder that the train leaves at 5, so you should arrive around 6 o'clock. I'll be there to pick you up at the train station. Let's meet outside the shop opposite the station. I can't wait to have dinner together! See you soon!",
        "correct": "C",
        "a": "Outside the shop",
        "trHL": "Hi honey, it's me! The train leaves at 5, so you should arrive around 6 o'clock. I'll pick you up at the train station. **Let's meet outside the shop opposite the station.**",
        "viHL": "Chào em, anh đây! Nhắc em nhớ là tàu chạy lúc 5 giờ, nên em sẽ tới khoảng 6 giờ. Anh sẽ ra đón em ở ga. **Mình gặp nhau ở trước cửa tiệm đối diện nhà ga nhé.** Anh nóng lòng được cùng em ăn tối! Gặp em sớm nhé! (→ đối diện nhà ga)"
      },
      {
        "n": 5,
        "q": "A man is talking about his eating habit. What time does he usually eat?",
        "opts": [
          {
            "k": "A",
            "t": "6 o'clock"
          },
          {
            "k": "B",
            "t": "7 o'clock"
          },
          {
            "k": "C",
            "t": "8 o'clock"
          }
        ],
        "narration": "I usually have dinner every evening. It's become a habit for me to enjoy a meal at that time after a long day. I find it's the perfect time to unwind and relax. Plus, I love to spend time with my family during dinner. It's our chance to catch up and enjoy some good food together. We usually have dinner at 7 o'clock and it is definitely my favorite meal of the day!",
        "correct": "B",
        "a": "7 o'clock",
        "trHL": "I usually have dinner every evening. It's a habit after a long day. I love to spend time with my family during dinner. **We usually have dinner at 7 o'clock** and it is definitely my favorite meal of the day!",
        "viHL": "Tôi thường ăn tối mỗi tối. Việc thưởng thức bữa ăn vào giờ đó sau một ngày dài đã thành thói quen của tôi. Tôi thấy đó là lúc hoàn hảo để thư giãn. Hơn nữa tôi thích quây quần bên gia đình trong bữa tối. Đó là dịp để cả nhà trò chuyện và cùng ăn ngon. **Chúng tôi thường ăn tối lúc 7 giờ** và đó chắc chắn là bữa tôi thích nhất trong ngày!"
      },
      {
        "n": 6,
        "q": "Julie is asking her professor about the assignment. When is the work due?",
        "opts": [
          {
            "k": "A",
            "t": "On Thursday morning"
          },
          {
            "k": "B",
            "t": "On Friday morning"
          },
          {
            "k": "C",
            "t": "On Saturday morning"
          }
        ],
        "narration": "Professor: Come in! Woman: Hi, Professor! It is me, Julie! I wanted to ask about the assignment. Is it possible to get an extension until Friday? Professor: What's the matter, Julie? Do you have any difficulties? Woman: I have a lot of work lately, so I can't complete it by Thursday. Professor: Actually, all assignments need to be submitted by Saturday morning, so you have two more days. Woman: Oh, that's great! Thank you so much!",
        "correct": "C",
        "a": "On Saturday morning",
        "trHL": "Julie: Is it possible to get an extension until Friday? Professor: What's the matter? Julie: I have a lot of work lately, so I can't complete it by Thursday. **Professor: Actually, all assignments need to be submitted by Saturday morning, so you have two more days.**",
        "viHL": "Giáo sư: Mời vào! Julie: Chào thầy! Em, Julie đây! Em muốn hỏi về bài tập. Em xin gia hạn tới Thứ Sáu được không ạ? Giáo sư: Có chuyện gì vậy Julie? Em gặp khó khăn gì à? Julie: Dạo này em nhiều việc quá nên không kịp làm xong trước Thứ Năm. **Giáo sư: Thật ra tất cả bài tập nộp vào sáng Thứ Bảy, nên em còn hai ngày nữa.** Julie: Ồ, tuyệt quá! Em cảm ơn thầy nhiều!"
      },
      {
        "n": 7,
        "q": "James is talking about his family members. In what way do his mother and his aunt alike?",
        "opts": [
          {
            "k": "A",
            "t": "They were both thin"
          },
          {
            "k": "B",
            "t": "They both had blue eyes"
          },
          {
            "k": "C",
            "t": "They both had long hair"
          }
        ],
        "narration": "This picture is of my aunt and my mom. Many people say they look alike. I find it funny, though, because when they were teenagers, my mom had long hair, while my aunt had short hair. They were both equally thin back then, but their eyes were different. My mom has lovely brown eyes, and my aunt has strikingly beautiful blue eyes. Even with their differences, they share a special bond that makes them so similar in spirit.",
        "correct": "A",
        "a": "They were both thin",
        "trHL": "This picture is of my aunt and my mom. Many people say they look alike. When they were teenagers, my mom had long hair, while my aunt had short hair. **They were both equally thin back then,** but their eyes were different.",
        "viHL": "Đây là ảnh dì tôi và mẹ tôi. Nhiều người nói họ giống nhau. Tôi thấy buồn cười, vì hồi thiếu niên mẹ tôi để tóc dài, còn dì để tóc ngắn. **Hồi đó cả hai đều gầy như nhau,** nhưng đôi mắt thì khác: mẹ tôi mắt nâu đáng yêu, còn dì có đôi mắt xanh dương đẹp lạ thường. Dù khác biệt, họ vẫn có sợi dây gắn bó khiến tâm hồn rất giống nhau. (→ đều gầy)"
      },
      {
        "n": 8,
        "q": "A tour guide is introducing a tourist destination. How many people live in the town?",
        "opts": [
          {
            "k": "A",
            "t": "8,000"
          },
          {
            "k": "B",
            "t": "9,000"
          },
          {
            "k": "C",
            "t": "10,000"
          }
        ],
        "narration": "Welcome, everyone! Today, I'm excited to introduce you to our charming small town. Right here in the town square, you'll find local shops, cozy cafes, and a beautiful fountain where people gather to relax. This square is the heart of our community, often filled with cool events like farmers' markets and live music. Currently, there are 10,000 people living in this town. As we explore, you'll see the unique blend of history and modern life that makes our town so special.",
        "correct": "C",
        "a": "10,000",
        "trHL": "Welcome! In the town square, you'll find local shops and a beautiful fountain. **Currently, there are 10,000 people living in this town.** As we explore, you'll see the unique blend of history and modern life.",
        "viHL": "Chào mừng cả nhà! Hôm nay tôi rất vui giới thiệu thị trấn nhỏ đáng yêu của chúng tôi. Ngay tại quảng trường trung tâm, bạn sẽ thấy các cửa hàng địa phương, quán cà phê ấm cúng và một đài phun nước đẹp nơi mọi người tụ họp thư giãn. Quảng trường này là trái tim của cộng đồng, thường rộn ràng các sự kiện như chợ nông sản và nhạc sống. **Hiện tại có 10.000 người sống ở thị trấn này.** Khi tham quan, bạn sẽ thấy sự pha trộn độc đáo giữa lịch sử và cuộc sống hiện đại. (→ 10.000)"
      },
      {
        "n": 9,
        "q": "A man and a woman are talking about their old school days. What was the man's favorite thing about school?",
        "opts": [
          {
            "k": "A",
            "t": "Math classes"
          },
          {
            "k": "B",
            "t": "Geography classes"
          },
          {
            "k": "C",
            "t": "History classes"
          }
        ],
        "narration": "Woman: What do you remember most about our school days? Man: Honestly, I don't remember much. Woman: I remember that I was terrible at math! It was my worst subject. Also, I remember that you were really good at history. Man: That's right! I loved history. Actually, those classes were the ones I remember the most. All those stories and events were so fascinating!",
        "correct": "C",
        "a": "History classes",
        "trHL": "Woman: What do you remember most about our school days? Man: Honestly, I don't remember much. Woman: I was terrible at math! Also, I remember you were really good at history. **Man: That's right! I loved history. Actually, those classes were the ones I remember the most.**",
        "viHL": "Nữ: Cậu nhớ nhất điều gì về thời đi học? Nam: Thật ra tớ chẳng nhớ mấy. Nữ: Tớ nhớ là tớ dở toán kinh khủng! Đó là môn tệ nhất của tớ. Với lại tớ nhớ cậu rất giỏi lịch sử. **Nam: Đúng vậy! Tớ mê lịch sử. Thật ra những tiết đó là những gì tớ nhớ nhất.** Bao nhiêu câu chuyện và sự kiện, hấp dẫn lắm! (→ lịch sử)"
      },
      {
        "n": 10,
        "q": "Jorge is calling his friend about their plan for the weekend. What time does the football match start?",
        "opts": [
          {
            "k": "A",
            "t": "11 p.m"
          },
          {
            "k": "B",
            "t": "1 p.m"
          },
          {
            "k": "C",
            "t": "6 p.m"
          }
        ],
        "narration": "Hey, it's Jorge! I want to check in about our plans for the weekend. I'll be busy in the morning, but how about we meet at 11:30 for lunch? The football match starts at 1 p.m., and since it takes about 30 minutes to drive there, we'll have just enough time to grab something to eat. After the match, we can head back to my place and play some video games. It's going to be a fun day! Let me know if that works for you. Can't wait!",
        "correct": "B",
        "a": "1 p.m",
        "trHL": "Hey, it's Jorge! How about we meet at 11:30 for lunch? **The football match starts at 1 p.m.,** and since it takes about 30 minutes to drive there, we'll have just enough time to grab something to eat.",
        "viHL": "Này, Jorge đây! Tớ muốn xác nhận kế hoạch cuối tuần. Buổi sáng tớ bận, nhưng hay mình gặp lúc 11:30 ăn trưa nhé? **Trận bóng đá bắt đầu lúc 1 giờ chiều,** mà lái xe tới đó mất khoảng 30 phút, nên mình vừa đủ thời gian ăn gì đó. Sau trận đấu, mình về nhà tớ chơi điện tử. Sẽ là một ngày vui! Được thì báo tớ nhé. Nóng lòng ghê!"
      },
      {
        "n": 11,
        "q": "A man is talking about his routine after work. What is the man going to do after work?",
        "opts": [
          {
            "k": "A",
            "t": "Goes running"
          },
          {
            "k": "B",
            "t": "Cycles home"
          },
          {
            "k": "C",
            "t": "Meets his client"
          }
        ],
        "narration": "After work, I'm usually exhausted because my job can be really tough. I always look forward to 5 o'clock, so I can finally check out and head home. Luckily, I live close by, which makes my evening routine a bit easier. I like to go for a run after work to clear my mind and shake off the stress. It helps me feel refreshed and ready for the next day.",
        "correct": "A",
        "a": "Goes running",
        "trHL": "After work, I'm usually exhausted. I always look forward to 5 o'clock so I can head home. **I like to go for a run after work to clear my mind and shake off the stress.**",
        "viHL": "Sau giờ làm tôi thường mệt lử vì công việc khá vất vả. Tôi luôn mong tới 5 giờ để được tan làm về nhà. May là tôi sống gần, nên buổi tối dễ thở hơn. **Tôi thích đi chạy bộ sau giờ làm để thư thái đầu óc và trút bỏ căng thẳng.** Nó giúp tôi thấy sảng khoái và sẵn sàng cho ngày hôm sau."
      },
      {
        "n": 12,
        "q": "A professor is talking to his student. What does the professor ask his student to do?",
        "opts": [
          {
            "k": "A",
            "t": "Speak at a conference"
          },
          {
            "k": "B",
            "t": "Write another thesis"
          },
          {
            "k": "C",
            "t": "Tutor another student"
          }
        ],
        "narration": "Professor: Good morning, Alex. I've just finished reading your thesis, and I must say, it's very well done. You've put a lot of effort into it. Student: Thank you, Professor! I'm glad you liked it. I worked hard on it. Professor: It shows. Your research is thorough, and your arguments are clear. I actually think you should consider presenting it at the upcoming student conference. Student: Wow, really? That sounds exciting! But, I'm not sure how that works. Could you tell me more about it? Professor: Of course. The conference is a great opportunity to share your findings with a wider audience. You would prepare a short presentation, around 10-15 minutes, and then answer some questions from the audience. It's a good way to get feedback and gain experience speaking publicly.",
        "correct": "A",
        "a": "Speak at a conference",
        "trHL": "Professor: Your research is thorough, and your arguments are clear. **I actually think you should consider presenting it at the upcoming student conference.** Student: Wow, really? That sounds exciting!",
        "viHL": "Giáo sư: Chào buổi sáng, Alex. Thầy vừa đọc xong luận văn của em, phải nói là rất tốt. Em đã bỏ nhiều công sức. Sinh viên: Cảm ơn thầy! Em mừng vì thầy thích nó. Em đã làm rất chăm. Giáo sư: Thấy rõ mà. Nghiên cứu kỹ lưỡng, lập luận rõ ràng. **Thật ra thầy nghĩ em nên cân nhắc trình bày nó tại hội nghị sinh viên sắp tới.** Sinh viên: Ồ, thật ạ? Nghe hào hứng quá! Nhưng em chưa rõ nó diễn ra thế nào. Thầy nói thêm được không ạ? Giáo sư: Tất nhiên. Hội nghị là cơ hội tuyệt vời để chia sẻ kết quả với nhiều người. Em sẽ chuẩn bị một bài trình bày ngắn, khoảng 10-15 phút, rồi trả lời câu hỏi từ khán giả. Đó là cách hay để nhận phản hồi và luyện nói trước đám đông."
      },
      {
        "n": 13,
        "q": "Two friends are talking about their favorite activities. What is the woman's favorite form of entertainment?",
        "opts": [
          {
            "k": "A",
            "t": "Reading books"
          },
          {
            "k": "B",
            "t": "Going to the theatre"
          },
          {
            "k": "C",
            "t": "Playing chess with her cousin"
          }
        ],
        "narration": "Man: Hey, what's your favorite activity? Woman: I'd probably say watching films. It's so much fun! Man: Nice! Where do you like to watch them? Woman: I really enjoy going to the theatre. It's my favorite form of entertainment. Man: That sounds great! I actually like reading books. Woman: Oh, that's because you are boring! Man: Boring? Come on! Books can be exciting too! Woman: Maybe, but films are more entertaining for me!",
        "correct": "B",
        "a": "Going to the theatre",
        "trHL": "Man: What's your favorite activity? Woman: I'd probably say watching films. Man: Where do you like to watch them? **Woman: I really enjoy going to the theatre. It's my favorite form of entertainment.**",
        "viHL": "Nam: Này, hoạt động cậu thích nhất là gì? Nữ: Chắc là xem phim. Vui lắm! Nam: Hay đó! Cậu thích xem ở đâu? **Nữ: Tớ rất thích đến rạp hát/nhà hát. Đó là hình thức giải trí tớ thích nhất.** Nam: Nghe tuyệt! Còn tớ thì thích đọc sách. Nữ: Ồ, vì cậu chán phèo! Nam: Chán á? Thôi nào! Sách cũng hấp dẫn lắm đấy! Nữ: Có thể, nhưng phim với tớ vẫn thú vị hơn! (→ đến rạp/nhà hát)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Activity)",
      "intro": "Four people are talking about protecting the environment. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "protects the environment by using less electricity",
          "t": "Speaker A: \"I try to help the environment by using less electricity at home. I always turn off the lights when I don't need them and make sure my appliances are energy-efficient. I've also started unplugging things like chargers when I'm not using them because they still use power. This helps lower my electricity bill and reduces my impact on the planet. I believe that if everyone made these small changes, we could save a lot of energy and help fight climate change.\"",
          "letter": "A",
          "trHL": "Speaker A: **I try to help the environment by using less electricity at home.** I always turn off the lights when I don't need them and unplug chargers when not using them.",
          "viHL": "Người A: \"Tôi cố giúp môi trường bằng cách **dùng ít điện ở nhà.** Tôi luôn tắt đèn khi không cần và đảm bảo thiết bị tiết kiệm điện. Tôi cũng bắt đầu rút phích những thứ như sạc khi không dùng vì chúng vẫn tốn điện. Điều này giảm hóa đơn tiền điện và giảm tác động của tôi lên hành tinh. Tôi tin nếu ai cũng làm những thay đổi nhỏ này, ta sẽ tiết kiệm được nhiều điện và góp phần chống biến đổi khí hậu.\" (→ dùng ít điện)"
        },
        {
          "label": "Speaker B",
          "answer": "protects the environment by not driving to work",
          "t": "Speaker B: \"To protect the environment, I don't drive to work anymore. Instead, I walk when the weather is nice, or I take the bus. It's not only better for the planet, but it also keeps me more active, and I enjoy the fresh air. By not driving, I use less fuel and help reduce air pollution in the city. I think if more people chose to walk or use public transport, we could reduce traffic and make our towns and cities cleaner and healthier for everyone.\"",
          "letter": "B",
          "trHL": "Speaker B: **To protect the environment, I don't drive to work anymore.** Instead, I walk when the weather is nice, or I take the bus.",
          "viHL": "Người B: \"Để bảo vệ môi trường, **tôi không còn lái xe đi làm nữa.** Thay vào đó, tôi đi bộ khi trời đẹp, hoặc đi xe buýt. Không chỉ tốt cho hành tinh mà còn giúp tôi vận động nhiều hơn, và tôi thích không khí trong lành. Không lái xe, tôi dùng ít nhiên liệu hơn và giảm ô nhiễm không khí trong thành phố. Tôi nghĩ nếu nhiều người chọn đi bộ hoặc dùng phương tiện công cộng, ta sẽ giảm kẹt xe và làm phố phường sạch, khỏe hơn cho mọi người.\" (→ không lái xe đi làm)"
        },
        {
          "label": "Speaker C",
          "answer": "protects the environment by shopping online",
          "t": "Speaker C: \"I've decided to shop online as a way to protect the environment. By ordering things online, I don't need to drive to the store, which means I'm using less fuel and producing less pollution. Many companies now offer eco-friendly packaging, and I try to buy from them whenever possible. Also, online deliveries often group items together, which reduces the number of trips made. It's convenient for me, and I feel like I'm doing something good for the environment at the same time.\"",
          "letter": "C",
          "trHL": "Speaker C: **I've decided to shop online as a way to protect the environment.** By ordering online, I don't need to drive to the store, using less fuel.",
          "viHL": "Người C: \"Tôi quyết định **mua sắm online như một cách bảo vệ môi trường.** Đặt hàng online nghĩa là tôi không cần lái xe tới cửa hàng, tức là dùng ít nhiên liệu và tạo ít ô nhiễm hơn. Nhiều công ty giờ dùng bao bì thân thiện môi trường, và tôi cố mua từ họ khi có thể. Ngoài ra, giao hàng online thường gom nhiều món, giảm số chuyến đi. Tiện cho tôi, mà đồng thời tôi cảm thấy mình đang làm điều tốt cho môi trường.\" (→ mua sắm online)"
        },
        {
          "label": "Speaker D",
          "answer": "protects the environment by using less water",
          "t": "Speaker D: \"I try to save water every day as a way to protect the environment. For example, I take shorter showers, turn off the tap while brushing my teeth, and use less water when washing dishes. I've also installed special taps and showerheads that use less water but still work well. Water is a limited resource, and many places don't have enough clean water. That's why I think it's important for all of us to be careful and not waste it. Even small actions can make a big difference.\"",
          "letter": "D",
          "trHL": "Speaker D: **I try to save water every day as a way to protect the environment.** I take shorter showers and turn off the tap while brushing my teeth.",
          "viHL": "Người D: \"Mỗi ngày tôi cố **tiết kiệm nước như một cách bảo vệ môi trường.** Ví dụ, tôi tắm nhanh hơn, khóa vòi khi đánh răng và dùng ít nước khi rửa bát. Tôi cũng lắp vòi và vòi sen đặc biệt dùng ít nước mà vẫn hiệu quả. Nước là tài nguyên có hạn, và nhiều nơi không có đủ nước sạch. Vì thế tôi nghĩ tất cả chúng ta cần cẩn thận, đừng lãng phí. Ngay cả hành động nhỏ cũng tạo khác biệt lớn.\" (→ dùng ít nước)"
        }
      ],
      "qnum": 14,
      "pool": [
        "protects the environment by using less electricity",
        "protects the environment by not driving to work",
        "protects the environment by shopping online",
        "protects the environment by using less water"
      ]
    },
    "p3": {
      "intro": "Two professional educators are talking about university. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "The internet makes education more accessible",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nữ nói \"the internet has made education more accessible\"; Nam đáp \"Absolutely, I agree with that\" → cùng đồng ý."
        },
        {
          "text": "Social interactions are essential to university life",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"social interactions are a crucial part of university life\". Nữ phản đối (\"I'm not so sure... online learning allows students to focus more\") → chỉ Nam."
        },
        {
          "text": "Diverse curriculum is not always a good thing",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"I'm not a fan of having too many options in the curriculum... can overwhelm students\" → chương trình đa dạng không phải lúc nào cũng tốt. Nam lại ủng hộ sự đa dạng → chỉ Nữ."
        },
        {
          "text": "Competitions between universities should be encouraged",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"I'm in favor of encouraging competition between universities... drives innovation\". Nữ phản đối (\"I disagree there\") → chỉ Nam."
        }
      ],
      "transcript": "Statement | Answer Woman: That looks interesting. What are you up to? Man: Oh, I just came across this interesting report about universities and how they're evolving in the digital age. It talked about the impact of the internet, student experiences, and even competition between institutions. It got me thinking, there's so much to unpack when it comes to how education is changing, don't you think? Woman: Yeah, I've been reading about similar things lately. It's amazing how different opinions can be on what makes a good university experience. I think we can both agree that the internet has made education more accessible. It's great how people from different backgrounds can now access high-quality education without being physically on campus. Man: Absolutely, I agree with that. It's a game-changer for those who can't afford to relocate or attend in person. But I still believe that social interactions are a crucial part of university life. Online education can never truly replace the friendships, group work, and networking that happen in a physical setting. Woman: Hmm, I'm not so sure. While social interactions can be important, I think online learning allows students to focus more on their studies without all the distractions of campus life. Not everyone benefits from that kind of environment. Man: I see your point, but I think universities provide a unique space for students to develop their social skills alongside their academic ones. Another thing I'm really in favor of is encouraging competition between universities. When universities compete, it drives innovation and pushes them to offer better resources. Woman: I disagree there. Competition can sometimes lead to universities focusing too much on rankings and flashy features instead of the quality of education. It can become more about marketing than genuine improvement. Man: That's a fair concern. But competition also forces universities to constantly improve, which can benefit students in the long run. What about the diversity in curricula? I'm curious where you stand on that. Woman: To be honest, I'm not a fan of having too many options in the curriculum. A diverse curriculum sounds good in theory, but it can overwhelm students and take away from the depth of learning in core subjects. Man: I can see that perspective, but I think having variety gives students the flexibility to explore different fields. It can be especially beneficial for those who are unsure of their career paths.",
      "qnum": 15,
      "trHL": "Man: I came across a report about universities in the digital age. **Woman: I think we can both agree that the internet has made education more accessible.** Man: **Absolutely, I agree with that.** But I still believe that **social interactions are a crucial part of university life.** Online education can never replace the friendships. Woman: Hmm, I'm not so sure. Man: **Another thing I'm in favor of is encouraging competition between universities.** Woman: I disagree there. Competition can lead to focusing too much on rankings. Man: What about diversity in curricula? **Woman: To be honest, I'm not a fan of having too many options in the curriculum.** A diverse curriculum can overwhelm students.",
      "viHL": "Nữ: Trông thú vị nhỉ. Cậu đang làm gì thế? Nam: À, tớ vừa đọc được một báo cáo hay về các trường đại học và cách chúng thay đổi trong thời đại số. Nó nói về tác động của Internet, trải nghiệm sinh viên, và cả sự cạnh tranh giữa các trường. Nó khiến tớ suy nghĩ, có nhiều điều để mổ xẻ về cách giáo dục đang thay đổi, cậu thấy không? Nữ: Ừ, dạo này tớ cũng đọc mấy thứ tương tự. Thật ngạc nhiên khi ý kiến về điều gì tạo nên một trải nghiệm đại học tốt lại khác nhau đến vậy. Tớ nghĩ cả hai ta đều đồng ý rằng Internet đã khiến giáo dục dễ tiếp cận hơn. Thật tuyệt khi người từ nhiều hoàn cảnh giờ có thể tiếp cận giáo dục chất lượng cao mà không cần đến tận trường. Nam: Chính xác, tớ đồng ý. Đó là bước ngoặt cho những ai không đủ khả năng chuyển nơi ở hay học trực tiếp. Nhưng tớ vẫn tin tương tác xã hội là phần thiết yếu của đời sống đại học. Học online không bao giờ thay thế thật sự được tình bạn, làm việc nhóm và mạng lưới quan hệ hình thành trong môi trường thực. Nữ: Hừm, tớ không chắc lắm. Tương tác xã hội quan trọng thật, nhưng tớ nghĩ học online cho sinh viên tập trung vào việc học hơn, không bị phân tâm bởi đời sống ở trường. Không phải ai cũng hợp với môi trường đó. Nam: Tớ hiểu ý cậu, nhưng tớ nghĩ trường đại học tạo một không gian độc đáo để sinh viên phát triển kỹ năng xã hội song song với kỹ năng học thuật. Một điều nữa tớ rất ủng hộ là khuyến khích cạnh tranh giữa các trường. Khi cạnh tranh, nó thúc đẩy đổi mới và buộc họ cung cấp nguồn lực tốt hơn. Nữ: Chỗ đó tớ không đồng ý. Cạnh tranh đôi khi khiến các trường quá chú trọng thứ hạng và những tính năng hào nhoáng thay vì chất lượng giáo dục. Nó có thể thành chuyện tiếp thị hơn là cải thiện thực sự. Nam: Đó là lo ngại hợp lý. Nhưng cạnh tranh cũng buộc các trường liên tục cải thiện, về lâu dài có lợi cho sinh viên. Còn sự đa dạng trong chương trình học thì sao? Tớ tò mò quan điểm của cậu. Nữ: Thật lòng, tớ không thích có quá nhiều lựa chọn trong chương trình học. Chương trình đa dạng nghe hay về lý thuyết, nhưng có thể làm sinh viên quá tải và giảm chiều sâu học các môn cốt lõi. Nam: Tớ hiểu góc nhìn đó, nhưng tớ nghĩ có sự đa dạng cho sinh viên linh hoạt khám phá các lĩnh vực khác nhau. Đặc biệt có lợi cho những ai chưa chắc về con đường sự nghiệp."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to an office worker talking about working from home and answer the questions below.",
        "questions": [
          {
            "q": "What does she say about working at home?",
            "a": "Not good as expected",
            "opts": [
              {
                "k": "A",
                "t": "Better than expected"
              },
              {
                "k": "B",
                "t": "Not good as expected"
              },
              {
                "k": "C",
                "t": "Exactly as expected"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> Cô nói thẳng \"working from home is not as good as I expected... I sometimes feel lonely\" → không tốt như mong đợi.<br>• A, C sai: trái ngược — cô thất vọng vì thiếu tương tác và bị phân tâm bởi việc nhà."
          },
          {
            "q": "According to the author, working from home:",
            "a": "It depends on your situation and personality",
            "opts": [
              {
                "k": "A",
                "t": "Is always better than the office"
              },
              {
                "k": "B",
                "t": "Suits everyone equally"
              },
              {
                "k": "C",
                "t": "It depends on your situation and personality"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"how well you work from home really depends on your situation and personality\" → tùy hoàn cảnh và tính cách.<br>• A sai: cô không nói luôn tốt hơn văn phòng.<br>• B sai: trái ngược — \"some thrive... others struggle\", KHÔNG hợp mọi người như nhau."
          }
        ],
        "t": "Working from home has its pros and cons, and I have mixed feelings about it. On one hand, I find that I work effectively without the distractions of my colleagues chatting. However, later, I got distracted by other things around the house such as the dirty laundry or the unwashed dishes. I can focus on my tasks and complete them much faster. It's nice to set my own schedule and take breaks when I want. However, working from home is not as good as I expected. I sometimes feel lonely without the social interaction from the office. Video calls are helpful, but they can't replace face-to-face conversations. You don't need a big home office to be productive; a small corner of your room can work just fine. Still, it's important to stay self-motivated, which can be challenging at times. After all, how well you work from home really depends on your situation and personality. Some people thrive in this environment, while others struggle. Overall, I am learning to balance my work and personal life better as I adjust to this new way of working.",
        "trHL": "Working from home has its pros and cons. On one hand, I work effectively without the distractions of colleagues. However, I got distracted by dirty laundry and dishes. **However, working from home is not as good as I expected. I sometimes feel lonely without the social interaction.** Video calls can't replace face-to-face conversations. **After all, how well you work from home really depends on your situation and personality.**",
        "viHL": "Làm việc tại nhà có mặt lợi và hại, và tôi có cảm xúc lẫn lộn về nó. Một mặt, tôi thấy mình làm việc hiệu quả mà không bị đồng nghiệp tán gẫu làm phân tâm. Nhưng sau đó, tôi lại bị xao nhãng bởi những thứ quanh nhà như đống quần áo bẩn hay chén dĩa chưa rửa. Tôi có thể tập trung vào công việc và hoàn thành nhanh hơn nhiều. Thật dễ chịu khi tự sắp lịch và nghỉ giải lao khi muốn. Tuy nhiên, làm việc tại nhà không tốt như tôi tưởng. Đôi khi tôi thấy cô đơn vì thiếu tương tác xã hội của văn phòng. Gọi video có ích, nhưng không thay thế được trò chuyện trực tiếp. Bạn không cần một phòng làm việc lớn để năng suất; một góc nhỏ trong phòng cũng ổn. Dù vậy, quan trọng là phải tự tạo động lực, điều đôi khi rất khó. Suy cho cùng, làm việc tại nhà hiệu quả đến đâu thật sự tùy vào hoàn cảnh và tính cách của bạn. Có người phát triển tốt trong môi trường này, người khác lại chật vật. Nhìn chung, tôi đang học cách cân bằng công việc và cuộc sống tốt hơn khi thích nghi với cách làm việc mới này."
      },
      {
        "num": 17,
        "intro": "Listen to an expert talking about the importance of sleep and answer the questions below.",
        "questions": [
          {
            "q": "The most important thing to help sleep well is",
            "a": "Blocking noise and light is the key",
            "opts": [
              {
                "k": "A",
                "t": "Sleeping at fixed hours"
              },
              {
                "k": "B",
                "t": "Sleeping on a bed not the floor"
              },
              {
                "k": "C",
                "t": "Blocking noise and light is the key"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"What everyone agrees on... is that blocking out light and noise can help improve sleep quality\" → chặn ánh sáng và tiếng ồn là mấu chốt.<br>• A sai: ngủ giờ cố định \"isn't always necessary\".<br>• B sai: chuyện ngủ trên giường hay sàn \"is questionable\" — chưa chắc đúng."
          },
          {
            "q": "According to the expert, what is the public attitude towards sleeping?",
            "a": "The media overemphasize the subject",
            "opts": [
              {
                "k": "A",
                "t": "The media overemphasize the subject"
              },
              {
                "k": "B",
                "t": "People take it too lightly"
              },
              {
                "k": "C",
                "t": "Nobody cares about sleep"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"the media tends to overemphasize the subject, making it seem more serious than it really is\" → truyền thông thổi phồng.<br>• B, C sai: trái ngược — vấn đề là bị làm QUÁ nghiêm trọng, không phải xem nhẹ hay không ai quan tâm."
          }
        ],
        "t": "Sleep is very important for our health, but there are many ideas about it that are not entirely true. Many people say you should sleep at fixed hours to get enough rest, but that isn't always necessary according to science. Our bodies can adjust to different sleep schedules, so it really depends on the individual. Another common belief is that you should always sleep on a bed instead of a hard floor, but this is questionable. What everyone agrees on, and what studies show, is that blocking out light and noise can help improve sleep quality. Darkness helps our body produce melatonin, which is the hormone that makes us feel sleepy, while silence allows us to rest better. Some say that sleep is getting worse for people today, but there is no solid proof to support this claim. Critics often point fingers at the younger generation for their unhealthy sleep patterns, but this is sometimes unfair. What we can agree on is that the media tends to overemphasize the subject, making it seem more serious than it really is. In the end, finding what works best for you is key to getting a good night's sleep.",
        "trHL": "Sleep is important, but many ideas about it are not true. Many say you should sleep at fixed hours, but that isn't always necessary. Another belief is you should sleep on a bed instead of a hard floor, but this is questionable. **What everyone agrees on, and what studies show, is that blocking out light and noise can help improve sleep quality.** Some say sleep is getting worse today, but there's no solid proof. **What we can agree on is that the media tends to overemphasize the subject, making it seem more serious than it really is.**",
        "viHL": "Giấc ngủ rất quan trọng với sức khỏe, nhưng có nhiều quan niệm về nó không hoàn toàn đúng. Nhiều người nói bạn nên ngủ vào giờ cố định để nghỉ đủ, nhưng theo khoa học điều đó không phải lúc nào cũng cần thiết. Cơ thể ta có thể thích nghi với các lịch ngủ khác nhau, nên nó thật sự tùy từng người. Một quan niệm phổ biến khác là luôn phải ngủ trên giường thay vì sàn cứng, nhưng điều này còn tranh cãi. Điều mọi người đều đồng ý, và các nghiên cứu cho thấy, là chặn ánh sáng và tiếng ồn có thể cải thiện chất lượng giấc ngủ. Bóng tối giúp cơ thể sản sinh melatonin, hormone khiến ta buồn ngủ, còn im lặng giúp ta nghỉ tốt hơn. Vài người nói giấc ngủ của con người ngày nay đang tệ đi, nhưng chưa có bằng chứng vững chắc. Người phê bình thường đổ lỗi cho thế hệ trẻ về thói quen ngủ không lành mạnh, nhưng điều đó đôi khi không công bằng. Điều ta có thể đồng ý là truyền thông thường thổi phồng chủ đề này, khiến nó có vẻ nghiêm trọng hơn thực tế. Cuối cùng, tìm ra điều hợp nhất với bản thân mới là chìa khóa để có giấc ngủ ngon."
      }
    ]
  },
  {
    "num": 4,
    "p1": [
      {
        "n": 1,
        "q": "A man is calling his friend, Maria. When will he see her?",
        "opts": [
          {
            "k": "A",
            "t": "at 9 am on Sunday"
          },
          {
            "k": "B",
            "t": "at 10 am on Saturday"
          },
          {
            "k": "C",
            "t": "at 8 am on Sunday"
          }
        ],
        "narration": "Hey Maria, it's me! I wanted to give you a quick call to let you know that I'll be visiting your town this weekend. I've got a few things planned—going to check out the local market and maybe explore some of the nearby parks. But the best part? I'll finally get to see you! I'll be at your place at 9 a.m. on Sunday, so we can catch up. Can't wait to hang out!",
        "correct": "A",
        "a": "at 9 am on Sunday",
        "trHL": "Hey Maria, it's me! I'll be visiting your town this weekend. I've got a few things planned—going to check out the local market and maybe explore some of the nearby parks. But the best part? I'll finally get to see you! **I'll be at your place at 9 a.m. on Sunday,** so we can catch up.",
        "viHL": "Chào Maria, tớ đây! Tớ muốn gọi nhanh báo cậu là cuối tuần này tớ sẽ tới thị trấn của cậu. Tớ có vài kế hoạch — ghé chợ địa phương và có thể dạo mấy công viên gần đó. Nhưng phần hay nhất? Cuối cùng tớ cũng được gặp cậu! **Tớ sẽ tới nhà cậu lúc 9 giờ sáng Chủ Nhật,** để mình hàn huyên. Nóng lòng gặp cậu ghê!"
      },
      {
        "n": 2,
        "q": "A man is calling his colleague about a meeting with clients. When will the meeting start?",
        "opts": [
          {
            "k": "A",
            "t": "at 9.15"
          },
          {
            "k": "B",
            "t": "at 10.15"
          },
          {
            "k": "C",
            "t": "at 11.15"
          }
        ],
        "narration": "Hey, just wanted to give you a quick heads-up. I won't be able to join the meeting with the clients at 10:15 like we planned—I've got something that suddenly came up. I know it's last minute, but could you go ahead and handle the presentation on your own? You're familiar with everything, so I trust you've got this. Let me know how it goes afterward. Thanks, I really appreciate it!",
        "correct": "B",
        "a": "at 10.15",
        "trHL": "Hey, just a quick heads-up. I won't be able to join the meeting with the clients **at 10:15** like we planned—something suddenly came up. Could you go ahead and handle the presentation on your own?",
        "viHL": "Này, báo nhanh cho cậu chút. Tớ không thể dự cuộc họp với khách **lúc 10:15** như đã định — tớ có việc đột xuất. Biết là gấp, nhưng cậu tự lo phần thuyết trình giúp tớ nhé? Cậu nắm hết mọi thứ rồi nên tớ tin cậu làm được. Xong báo tớ kết quả nhé. Cảm ơn, tớ biết ơn lắm!"
      },
      {
        "n": 3,
        "q": "A customer is calling the hotline of a department store. Which number to press in order to buy a computer?",
        "opts": [
          {
            "k": "A",
            "t": "One"
          },
          {
            "k": "B",
            "t": "Two"
          },
          {
            "k": "C",
            "t": "Three"
          }
        ],
        "narration": "Thank you for calling our customer service hotline. To file a complaint about a recent purchase, please press 1. For assistance with maintenance or repairs, press 2. If you'd like a free consultation on buying a new computer, press 3. For all other inquiries, please stay on the line, and a representative will assist you shortly.",
        "correct": "C",
        "a": "Three",
        "trHL": "To file a complaint about a recent purchase, please press 1. For assistance with maintenance or repairs, press 2. **If you'd like a free consultation on buying a new computer, press 3.** For all other inquiries, stay on the line.",
        "viHL": "Cảm ơn quý khách đã gọi tổng đài dịch vụ. Để khiếu nại về đơn hàng gần đây, vui lòng bấm phím 1. Cần hỗ trợ bảo trì hoặc sửa chữa, bấm 2. **Nếu muốn được tư vấn miễn phí về việc mua máy tính mới, bấm 3.** Với các yêu cầu khác, vui lòng giữ máy, nhân viên sẽ hỗ trợ ngay."
      },
      {
        "n": 4,
        "q": "An expert is talking about lack of satisfaction at work. What should be the solution?",
        "opts": [
          {
            "k": "A",
            "t": "Raise the salary"
          },
          {
            "k": "B",
            "t": "Seek a new job"
          },
          {
            "k": "C",
            "t": "Request a transfer"
          }
        ],
        "narration": "Many people feel unhappy at work, and often, they think a higher salary or less work will fix it. But that's not always the solution. Sometimes, the problem is the work environment. A change of place can help improve how we feel at work. However, looking for a new job can be stressful and take time. One option is to ask for a transfer to another branch within the same company. This can offer the same benefits as getting a new job, without the challenges of starting over somewhere new.",
        "correct": "C",
        "a": "Request a transfer",
        "trHL": "Many people think a higher salary or less work will fix unhappiness at work. But sometimes the problem is the work environment. Looking for a new job can be stressful. **One option is to ask for a transfer to another branch within the same company.**",
        "viHL": "Nhiều người thấy chán việc và thường nghĩ lương cao hơn hay ít việc hơn sẽ giải quyết được. Nhưng đó không phải lúc nào cũng là giải pháp. Đôi khi vấn đề là môi trường làm việc. Đổi chỗ có thể giúp ta thấy khá hơn. Tuy nhiên, tìm việc mới thì căng thẳng và tốn thời gian. **Một lựa chọn là xin chuyển sang chi nhánh khác trong cùng công ty.** Cách này mang lại lợi ích như một công việc mới mà không phải bắt đầu lại ở nơi xa lạ."
      },
      {
        "n": 5,
        "q": "A man is talking to his friend. Why does he need to learn to drive?",
        "opts": [
          {
            "k": "A",
            "t": "He lost his driving license"
          },
          {
            "k": "B",
            "t": "He has to drive to work"
          },
          {
            "k": "C",
            "t": "He bought a new car"
          }
        ],
        "narration": "Man: Hey, Sarah. I've got some news—I'm moving to a new place. Woman: Oh really? That sounds exciting! Where's your new place? Man: It's actually pretty far from my workplace, and the public transport there isn't great. So, I've been thinking, I need to learn how to drive. Woman: Yeah, that makes sense. Have you ever driven before? Man: Not really. I've always used buses and trains, but now it looks like I don't have a choice. I need to get a license. Woman: You'll get the hang of it. Are you planning to take lessons soon? Man: Yeah, I'm going to sign up for a driving school next week. Hopefully, I can get it done quickly.",
        "correct": "B",
        "a": "He has to drive to work",
        "trHL": "Man: I'm moving to a new place. It's pretty far from my workplace, and the public transport there isn't great. **So, I need to learn how to drive.** I've always used buses and trains, but now I don't have a choice.",
        "viHL": "Nam: Này Sarah. Tớ có tin đây — tớ sắp chuyển tới chỗ mới. Nữ: Ồ thật à? Nghe hào hứng đấy! Chỗ mới ở đâu? Nam: Thật ra khá xa nơi tớ làm, mà giao thông công cộng ở đó không tốt. **Nên tớ nghĩ tớ cần học lái xe.** Nữ: Ừ, hợp lý. Cậu lái bao giờ chưa? Nam: Chưa hẳn. Trước giờ tớ toàn đi buýt với tàu, giờ thì hết cách rồi. Tớ cần lấy bằng. Nữ: Rồi cậu sẽ quen thôi. Định học sớm không? Nam: Ừ, tuần tới tớ đăng ký trường dạy lái. Mong là học nhanh."
      },
      {
        "n": 6,
        "q": "A tour guide is talking about birds' behaviors. What do birds do in the winter?",
        "opts": [
          {
            "k": "A",
            "t": "Stay together for group protection"
          },
          {
            "k": "B",
            "t": "Building nests"
          },
          {
            "k": "C",
            "t": "Migrate to a new place"
          }
        ],
        "narration": "Welcome, everyone! Today, we'll explore some interesting bird behaviors throughout the year. In spring, birds are busy building nests and finding mates, preparing for the arrival of their young. During summer, they're focused on feeding their chicks and teaching them how to fly. As autumn approaches, many birds begin to migrate, gathering food and energy for their long trips south. In winter, birds tend to stay together in groups for protection from predators. Each season brings out different survival strategies in these amazing creatures!",
        "correct": "A",
        "a": "Stay together for group protection",
        "trHL": "In spring, birds build nests. In summer, they feed their chicks. In autumn, many birds migrate. **In winter, birds tend to stay together in groups for protection from predators.**",
        "viHL": "Chào cả nhà! Hôm nay chúng ta tìm hiểu vài tập tính thú vị của loài chim quanh năm. Mùa xuân, chim bận làm tổ và tìm bạn đời, chuẩn bị đón con non. Mùa hè, chúng tập trung nuôi con và dạy con bay. Sang thu, nhiều loài bắt đầu di cư, tích trữ thức ăn và năng lượng cho hành trình dài về phương nam. **Mùa đông, chim thường tụ thành đàn để bảo vệ nhau khỏi kẻ săn mồi.** Mỗi mùa làm lộ ra những chiến lược sinh tồn khác nhau của những sinh vật tuyệt vời này!"
      },
      {
        "n": 7,
        "q": "Two friends are talking about their school days. What was the woman good at?",
        "opts": [
          {
            "k": "A",
            "t": "Swimming"
          },
          {
            "k": "B",
            "t": "Plays football"
          },
          {
            "k": "C",
            "t": "Running"
          }
        ],
        "narration": "Man: Hey, do you remember our old school days? You were on the football team, right? Woman: Yeah, I played for the school team. Those were some of my best memories! We even won a few medals. What about you? Were you into football? Man: Not really. I wasn't great at football, but I was pretty good at swimming. I actually won a medal in a competition once. Woman: That's right, I remember! Swimming was totally your strength. Just like football was mine. My team also brought home some medals—it was such a good feeling! Man: Yeah, those were good times. We really had our own things going on back then!",
        "correct": "B",
        "a": "Plays football",
        "trHL": "Woman: You were on the football team, right? Man: Not really. I wasn't great at football, **but I was pretty good at swimming. I actually won a medal in a competition once.** Woman: Swimming was totally your strength.",
        "viHL": "Nam: Này, cậu nhớ thời đi học không? Cậu ở đội bóng đá đúng không? Nữ: Ừ, tớ đá cho đội trường. Đó là những kỷ niệm đẹp nhất! Bọn tớ còn giành được vài huy chương. Còn cậu? Có mê bóng đá không? Nam: Không hẳn. Tớ không giỏi bóng đá, **nhưng tớ khá giỏi bơi. Tớ từng đoạt huy chương trong một cuộc thi.** Nữ: Đúng rồi, tớ nhớ mà! Bơi đúng là thế mạnh của cậu. Cũng như bóng đá là của tớ. Đội tớ cũng mang về vài huy chương — cảm giác đã lắm! Nam: Ừ, thời đó vui thật. Mỗi đứa có thế mạnh riêng! (câu hỏi về người NỮ → cô ấy chơi bóng đá)"
      },
      {
        "n": 8,
        "q": "Pierre and Emma are talking together about the picnic on the weekend. What will they bring to the picnic?",
        "opts": [
          {
            "k": "A",
            "t": "Drinks"
          },
          {
            "k": "B",
            "t": "Salads"
          },
          {
            "k": "C",
            "t": "Food"
          }
        ],
        "narration": "Man: Hey, Emma, are you ready for the picnic this weekend? Woman: Definitely! I'm really looking forward to it. Do you know what everyone's bringing? Man: Yeah, I spoke with a few people. Sarah's bringing cups and bowls, and Tom said he'll take care of drinks. He's got some lemonade and iced tea ready. Woman: Sounds great! I think Clara mentioned she's making a fruit salad, right? Man: Yep, and Leo's bringing chips and dips. I guess we're pretty covered on snacks. Woman: Awesome! So, what should we bring? Maybe some food in case we might get hungry? Man: That's a good idea. How about we prepare some chicken and french fries? Woman: Perfect! This picnic is going to be amazing!",
        "correct": "C",
        "a": "Food",
        "trHL": "Pierre: Sarah's bringing cups and bowls, Tom's on drinks, Clara's making fruit salad, Leo's bringing chips. Emma: So what should we bring? Maybe some food? Pierre: **How about we prepare some chicken and french fries?** Emma: Perfect!",
        "viHL": "Pierre: Này Emma, cậu sẵn sàng cho buổi picnic cuối tuần chưa? Emma: Chắc chắn rồi! Tớ mong lắm. Cậu biết mọi người mang gì không? Pierre: Ừ, tớ hỏi vài người rồi. Sarah mang cốc chén, Tom lo đồ uống — cậu ấy có nước chanh và trà đá. Emma: Tuyệt! Tớ nghĩ Clara nói sẽ làm salad trái cây phải không? Pierre: Đúng, còn Leo mang khoai tây chiên và nước chấm. Chắc phần đồ ăn vặt ổn rồi. Emma: Hay quá! Vậy mình mang gì? Chắc mang chút đồ ăn phòng khi đói? **Pierre: Ý hay đấy. Hay mình chuẩn bị ít gà và khoai tây chiên nhé?** Emma: Hoàn hảo! Buổi picnic này sẽ tuyệt vời! (→ mang đồ ăn)"
      },
      {
        "n": 9,
        "q": "A tour guide is talking about the group's traveling schedule. Where will the group wait for the bus?",
        "opts": [
          {
            "k": "A",
            "t": "by the hotel's side entrance"
          },
          {
            "k": "B",
            "t": "behind the hotel's main entrance"
          },
          {
            "k": "C",
            "t": "by the hotel's main entrance"
          }
        ],
        "narration": "Good morning, everyone! Let me walk you through today's schedule. First, we'll start the day at 9:00 AM with a visit to the City Museum, where you'll have about two hours to explore the exhibits. After that, at 12:30 PM, we'll head to the Central Park for a picnic lunch and a relaxing stroll. Around 3:00 PM, we'll make our way to the Old Town Market, where you can shop for souvenirs and enjoy some local treats. We'll wrap up our activities by 6:00 PM, giving you a little free time back at the hotel. Finally, at 8:00 PM, we'll meet at the hotel's main entrance to catch the bus to the airport. Make sure to be on time, and we'll head to the airport together!",
        "correct": "C",
        "a": "by the hotel's main entrance",
        "trHL": "...We'll wrap up by 6:00 PM, giving you free time back at the hotel. Finally, at 8:00 PM, **we'll meet at the hotel's main entrance to catch the bus to the airport.**",
        "viHL": "Chào cả đoàn! Để tôi điểm qua lịch trình hôm nay. Đầu tiên, 9 giờ sáng ta bắt đầu bằng chuyến thăm Bảo tàng Thành phố, các bạn có khoảng hai giờ tham quan. Sau đó, 12:30 trưa, ta tới Công viên Trung tâm ăn picnic và dạo bộ thư giãn. Khoảng 3 giờ chiều, ta tới Chợ Phố Cổ mua quà lưu niệm và thưởng thức đặc sản. Ta kết thúc hoạt động lúc 6 giờ chiều, cho các bạn chút thời gian rảnh ở khách sạn. Cuối cùng, lúc 8 giờ tối, **ta gặp nhau ở lối vào chính của khách sạn để bắt xe buýt ra sân bay.** Nhớ đúng giờ nhé, rồi cả đoàn cùng ra sân bay!"
      },
      {
        "n": 10,
        "q": "Listen to the announcement from a travel agent representative. Why is the air travel cancelled?",
        "opts": [
          {
            "k": "A",
            "t": "Engine failure"
          },
          {
            "k": "B",
            "t": "Poor weather conditions"
          },
          {
            "k": "C",
            "t": "Delay at transit spot"
          }
        ],
        "narration": "Good afternoon, everyone. I'd like to start by saying that we're doing everything we can to assist you with your travel plans today. Unfortunately, due to poor weather conditions, our flight has been cancelled. I know this isn't the news you were hoping for, but your safety comes first. That said, we do have alternatives available. The train services are still running, and buses are also operating, so you have options to continue your journey. If you'd like to explore these alternatives, please come see us, and we'll help with the arrangements. Thank you for your patience and understanding.",
        "correct": "B",
        "a": "Poor weather conditions",
        "trHL": "Good afternoon. **Due to poor weather conditions, our flight has been cancelled.** Your safety comes first. The train services are still running, and buses are also operating.",
        "viHL": "Chào buổi chiều quý khách. Trước tiên, tôi xin nói rằng chúng tôi đang làm mọi cách để hỗ trợ kế hoạch đi lại của quý khách hôm nay. **Rất tiếc, do thời tiết xấu, chuyến bay của chúng ta đã bị hủy.** Tôi biết đây không phải tin quý khách mong đợi, nhưng an toàn là trên hết. Dù vậy, chúng tôi có các phương án thay thế. Tàu vẫn chạy và xe buýt vẫn hoạt động, nên quý khách có lựa chọn để tiếp tục hành trình. Nếu muốn tìm hiểu, xin gặp chúng tôi, chúng tôi sẽ giúp sắp xếp. Cảm ơn sự kiên nhẫn và thông cảm của quý khách."
      },
      {
        "n": 11,
        "q": "A saleswoman is talking to a customer about a house. What is not original?",
        "opts": [
          {
            "k": "A",
            "t": "Floor"
          },
          {
            "k": "B",
            "t": "Furniture"
          },
          {
            "k": "C",
            "t": "Architecture"
          }
        ],
        "narration": "Welcome! I'm so glad you're interested in this beautiful property. This house was built in the 1920s and has maintained much of its original charm. The hardwood floors you see here are completely original, and they've been carefully preserved over the years. The same goes for the architecture—those high ceilings and detailed moldings are a testament to the craftsmanship of that era. However, the furniture you see isn't original. It was replaced a few years ago to give the home a more modern, functional feel. But don't worry, the updates blend well with the classic features, giving you the best of both worlds—historic charm with modern comfort.",
        "correct": "B",
        "a": "Furniture",
        "trHL": "This house was built in the 1920s. The hardwood floors are completely original... the architecture too. **However, the furniture you see isn't original. It was replaced a few years ago** to give the home a more modern feel.",
        "viHL": "Chào mừng! Tôi rất vui vì bạn quan tâm đến ngôi nhà đẹp này. Nhà xây từ thập niên 1920 và giữ được nhiều nét duyên nguyên bản. Sàn gỗ bạn thấy hoàn toàn nguyên bản, được bảo quản cẩn thận qua năm tháng. Kiến trúc cũng vậy — trần cao và những đường gờ chạm trổ là minh chứng cho tay nghề thời đó. **Tuy nhiên, đồ nội thất bạn thấy thì không phải nguyên bản. Nó được thay vài năm trước** để nhà có cảm giác hiện đại, tiện dụng hơn. Nhưng đừng lo, đồ mới hòa hợp với nét cổ điển, cho bạn cả hai thứ tốt nhất — nét duyên xưa lẫn tiện nghi hiện đại."
      },
      {
        "n": 12,
        "q": "Listen to a weather forecast. Where will the weather be best?",
        "opts": [
          {
            "k": "A",
            "t": "In the south"
          },
          {
            "k": "B",
            "t": "In the west"
          },
          {
            "k": "C",
            "t": "In the east"
          }
        ],
        "narration": "Good evening, everyone! Here's your weather update for today. Unfortunately, the weather down south isn't looking too great—strong winds and heavy rain are expected throughout the day, so it might be best to avoid any outdoor plans in that region. On a brighter note, the west will have decent weather with clear skies and mild temperatures, making it a nice option if you're looking for some fresh air. However, the best weather can be found in the east, where we're expecting sunny skies and perfect temperatures for any outdoor activities. If you're planning to travel, I'd highly recommend heading east for the best conditions. Safe travels, and make sure to check local forecasts for any changes!",
        "correct": "C",
        "a": "In the east",
        "trHL": "The weather down south isn't great—strong winds and rain. The west will have decent weather. **However, the best weather can be found in the east, where we're expecting sunny skies.**",
        "viHL": "Chào buổi tối cả nhà! Đây là bản tin thời tiết hôm nay. Rất tiếc, thời tiết phía nam không đẹp lắm — gió mạnh và mưa lớn suốt ngày, nên tốt nhất tránh kế hoạch ngoài trời ở vùng đó. Tin vui là phía tây thời tiết khá ổn, trời quang và mát dịu, là lựa chọn hay nếu bạn muốn hít thở không khí trong lành. **Tuy nhiên, thời tiết đẹp nhất là ở phía đông, nơi dự báo trời nắng** và nhiệt độ hoàn hảo cho mọi hoạt động ngoài trời. Nếu định đi đâu, tôi rất khuyên hướng về phía đông. Đi đường bình an, và nhớ kiểm tra dự báo địa phương nếu có thay đổi!"
      },
      {
        "n": 13,
        "q": "Adam is calling his friend. When will he need the computer?",
        "opts": [
          {
            "k": "A",
            "t": "Tuesday"
          },
          {
            "k": "B",
            "t": "Friday"
          },
          {
            "k": "C",
            "t": "Saturday"
          }
        ],
        "narration": "Hey James, it's Adam! I just wanted to give you a quick call. I know you need a computer for your project, so I'm happy to let you borrow mine on Tuesday. Just make sure to take good care of it! But I need it back by Friday because I have a group presentation on Saturday. I really appreciate it, and I'm sure you'll get a lot done with it. Let me know if that works for you. See you soon!",
        "correct": "B",
        "a": "Friday",
        "trHL": "I'm happy to let you borrow my computer on Tuesday. **But I need it back by Friday because I have a group presentation on Saturday.**",
        "viHL": "Chào James, Adam đây! Tớ gọi nhanh chút. Tớ biết cậu cần máy tính cho dự án, nên tớ vui lòng cho cậu mượn máy của tớ vào Thứ Ba. Nhớ giữ gìn cẩn thận nhé! **Nhưng tớ cần lấy lại trước Thứ Sáu vì Thứ Bảy tớ có bài thuyết trình nhóm.** Tớ cảm ơn, và tin là cậu sẽ làm được nhiều việc với nó. Được thì báo tớ nhé. Gặp sớm!"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Activity)",
      "intro": "Four people are talking about doing arts. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "Doing as a social activity",
          "t": "\"I love when people come together to create something—it's not just about the art itself but about connecting with each other. Ideas bounce around, and suddenly, new ones come to life. Everyone's personality blends into the work, making it feel bigger than anything we could make alone. Art becomes a shared experience, bringing us all together.\"",
          "letter": "A",
          "trHL": "**I love when people come together to create something** — it's about connecting with each other. Art becomes a shared experience, bringing us all together.",
          "viHL": "\"Tôi thích khi mọi người cùng nhau tạo ra thứ gì đó — không chỉ là bản thân nghệ thuật mà là sự kết nối với nhau. **Ý tưởng nảy qua nảy lại, và bỗng nhiên những ý mới ra đời.** Cá tính của mỗi người hòa vào tác phẩm, khiến nó lớn lao hơn bất cứ gì ta làm một mình. Nghệ thuật trở thành trải nghiệm chung, gắn kết tất cả.\" (→ hoạt động xã hội)"
        },
        {
          "label": "Speaker B",
          "answer": "Doing arts with children",
          "t": "\"Kids are so fearless with art. They jump in, without worrying about mistakes, making everything feel magical. Teaching them is a reminder that creativity should be free and fun. They show you that art is as much about play and expression as it is about any 'rules.'\"",
          "letter": "B",
          "trHL": "**Kids are so fearless with art.** Teaching them is a reminder that creativity should be free and fun.",
          "viHL": "\"Trẻ con làm nghệ thuật rất bạo dạn. Chúng lao vào mà chẳng lo mắc lỗi, khiến mọi thứ như có phép màu. **Dạy chúng là lời nhắc rằng sáng tạo nên tự do và vui vẻ.** Chúng cho bạn thấy nghệ thuật cũng là chơi đùa và biểu đạt, chứ không chỉ là 'luật lệ'.\" (→ làm nghệ thuật với trẻ em)"
        },
        {
          "label": "Speaker C",
          "answer": "Doing arts as part of the job",
          "t": "\"Art is part of my work, so it comes with structure—deadlines, clients, and goals. It's different from personal art because I'm balancing my ideas with what's needed for the project. But there's a thrill in that challenge, and seeing the finished work is deeply satisfying.\"",
          "letter": "C",
          "trHL": "**Art is part of my work, so it comes with structure — deadlines, clients, and goals.** There's a thrill in that challenge.",
          "viHL": "\"Nghệ thuật là một phần công việc của tôi, nên nó có khuôn khổ — deadline, khách hàng và mục tiêu. **Nó khác với nghệ thuật cá nhân vì tôi phải cân bằng ý tưởng của mình với yêu cầu của dự án.** Nhưng thử thách đó cũng đầy hứng khởi, và nhìn thấy tác phẩm hoàn thành thì mãn nguyện vô cùng.\" (→ một phần công việc)"
        },
        {
          "label": "Speaker D",
          "answer": "Doing arts alone",
          "t": "\"Art, for me, is a quiet, personal thing. It's my time to focus inward, away from distractions. I don't need anyone else there; it's just me and my thoughts. Creating alone brings a peace where I can explore and express freely, just for myself.\"",
          "letter": "D",
          "trHL": "**Art, for me, is a quiet, personal thing. I don't need anyone else there; it's just me and my thoughts.**",
          "viHL": "\"Với tôi, nghệ thuật là chuyện riêng tư, yên tĩnh. Đó là lúc tôi tập trung vào bên trong, tránh xa mọi phân tâm. **Tôi không cần ai bên cạnh; chỉ có tôi và những suy nghĩ của mình.** Sáng tạo một mình mang lại sự bình yên nơi tôi có thể khám phá và biểu đạt tự do, chỉ cho riêng mình.\" (→ làm nghệ thuật một mình)"
        }
      ],
      "qnum": 14,
      "pool": [
        "Doing as a social activity",
        "Doing arts with children",
        "Doing arts as part of the job",
        "Doing arts alone"
      ]
    },
    "p3": {
      "intro": "A man and a woman are discussing beauty. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "People share similar ideas about beauty",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"so many people share similar ideas about it\" (nhờ mạng xã hội cùng kiểu). Nữ chuyển sang ý khác (beauty thay đổi theo thời gian) → chỉ Nam."
        },
        {
          "text": "Ideas about beauty change over time",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"ideas about beauty change over time... fashion and beauty standards have shifted\". Nam không nêu ý này → chỉ Nữ."
        },
        {
          "text": "Beauty can be found in unlikely places",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"beauty can be found in unexpected places\" (hoàng hôn, nhạc công đường phố); Nữ đáp \"I agree\" → Both."
        },
        {
          "text": "Traditional ideas about beauty are going to change",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"traditional ideas of beauty are going to change even more... value authenticity\". Nam không nói về tương lai của chuẩn mực truyền thống → chỉ Nữ."
        }
      ],
      "transcript": "Statement | Answer Woman: Hi David, you look so serious reading while watching that TV show. What happened? Man: No, I've been thinking a lot about beauty lately. It seems like so many people share similar ideas about it, especially with social media showing the same types of looks and trends everywhere. It's almost like there's a formula for what's considered beautiful. Woman: That's a good point. However, I believe that ideas about beauty change over time. What we find beautiful today might not be the same in a few years. Just look at how fashion and beauty standards have shifted over the decades. Remember how popular certain hairstyles or clothing styles were? It's fascinating to see how those perceptions evolve. Man: And I think beauty can be found in unexpected places too. For instance, when I walk through my neighborhood, I notice beauty not only in nature, like the way the sun sets or flowers bloom, but also in everyday moments, like a street musician playing a beautiful tune or people sharing a laugh. Those little things can be incredibly beautiful. Woman: I agree. And I think traditional ideas of beauty are going to change even more. People are starting to value authenticity and unique qualities rather than just conforming to old standards.",
      "qnum": 15,
      "trHL": "Man: I've been thinking about beauty. **It seems like so many people share similar ideas about it, especially with social media showing the same types of looks.** Woman: That's a good point. However, **I believe that ideas about beauty change over time. Just look at how fashion and beauty standards have shifted.** Man: **And I think beauty can be found in unexpected places too** — the sunset, a street musician. **Woman: I agree.** And **I think traditional ideas of beauty are going to change even more. People are starting to value authenticity.**",
      "viHL": "Nữ: Chào David, trông cậu nghiêm túc ghê vừa đọc vừa xem chương trình TV đó. Có chuyện gì vậy? Nam: Không, dạo này tớ nghĩ nhiều về cái đẹp. Có vẻ như rất nhiều người có ý niệm giống nhau về nó, nhất là khi mạng xã hội phô bày cùng những kiểu ngoại hình và xu hướng ở khắp nơi. Gần như có một công thức cho cái được coi là đẹp. Nữ: Ý hay đấy. Tuy nhiên tớ tin quan niệm về cái đẹp thay đổi theo thời gian. Điều ta thấy đẹp hôm nay có thể khác đi sau vài năm. Cứ nhìn cách thời trang và chuẩn mực cái đẹp đổi thay qua các thập niên. Nhớ mấy kiểu tóc hay kiểu quần áo từng thịnh hành chứ? Thật thú vị khi thấy những quan niệm đó tiến hóa. Nam: Và tớ nghĩ cái đẹp cũng có thể tìm thấy ở những nơi bất ngờ. Ví dụ, khi tớ đi dạo quanh khu phố, tớ thấy cái đẹp không chỉ ở thiên nhiên, như cách mặt trời lặn hay hoa nở, mà còn ở những khoảnh khắc đời thường, như một nghệ sĩ đường phố chơi một giai điệu hay hoặc người ta cùng nhau cười đùa. Những điều nhỏ đó có thể đẹp vô cùng. Nữ: Tớ đồng ý. Và tớ nghĩ những quan niệm truyền thống về cái đẹp sẽ còn thay đổi nhiều hơn. Người ta đang bắt đầu trân trọng sự chân thật và những nét độc đáo thay vì chỉ tuân theo chuẩn mực cũ."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a critic talking about a newly broadcasted TV series.",
        "questions": [
          {
            "q": "What happened to the TV series?",
            "a": "It caught the audience's attention from the start",
            "opts": [
              {
                "k": "A",
                "t": "It failed to attract viewers"
              },
              {
                "k": "B",
                "t": "It received mixed reviews"
              },
              {
                "k": "C",
                "t": "It caught the audience's attention from the start"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"it caught the audience's attention from the start... The first episode was filled with suspense\". <br>• A sai: trái ngược — thu hút mạnh.<br>• B sai: không nói review trái chiều; phản hồi rất tích cực."
          },
          {
            "q": "According to the expert, what does he say about the new series?",
            "a": "Series are damaged by overexposure",
            "opts": [
              {
                "k": "A",
                "t": "Series are damaged by overexposure"
              },
              {
                "k": "B",
                "t": "It reached new customers for the network"
              },
              {
                "k": "C",
                "t": "It will inspire many copycats"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"Mystery City has also helped its network reach new customers... expand a network's reach and boost subscriptions\".<br>• A sai: không nói bị hại vì phát quá nhiều.<br>• C sai: có nhắc网络 khác sẽ bắt chước nhưng đó không phải ý chính của câu hỏi này (câu hỏi về điều series làm được)."
          }
        ],
        "t": "A famous TV series called Mystery City was recently broadcasted, and it caught the audience's attention from the start. The first episode was filled with suspense and surprising twists that left viewers eager for more. The engaging storyline and strong characters made it easy for people to connect with the show, which quickly became a topic of conversation. Social media buzzed with reactions and theories, making it a true phenomenon. Beyond just entertaining, Mystery City has also helped its network reach new customers. The show attracted a diverse audience, including younger viewers who might not have watched traditional TV before. This is important for marketing because it shows how a single series can expand a network's reach and boost subscriptions. With clever promotions and partnerships, the series brought in new fans who may now explore other shows on the platform. Overall, Mystery City is not just a popular series; it's a powerful tool for building a community around a brand. The combination of captivating storytelling and strategic marketing has made it a success that other networks will likely try to replicate. As the series continues, it will be interesting to see how it evolves and what new customers it brings in!",
        "trHL": "A famous TV series called Mystery City was recently broadcasted, and **it caught the audience's attention from the start.** The first episode was filled with suspense. Beyond entertaining, **Mystery City has also helped its network reach new customers,** attracting a diverse audience including younger viewers. This shows how a single series can expand a network's reach and boost subscriptions.",
        "viHL": "Một loạt phim truyền hình nổi tiếng tên Mystery City vừa được phát sóng, và nó thu hút sự chú ý của khán giả ngay từ đầu. Tập đầu đầy hồi hộp và những bước ngoặt bất ngờ khiến người xem muốn xem thêm. Cốt truyện cuốn hút và dàn nhân vật mạnh mẽ khiến người ta dễ đồng cảm với phim, và nó nhanh chóng thành đề tài bàn tán. Mạng xã hội xôn xao những phản ứng và giả thuyết, biến nó thành một hiện tượng thực sự. Không chỉ giải trí, Mystery City còn giúp kênh của nó tiếp cận khách hàng mới. Phim thu hút khán giả đa dạng, gồm cả người xem trẻ có thể trước đây chưa từng xem TV truyền thống. Điều này quan trọng với tiếp thị vì cho thấy một loạt phim có thể mở rộng phạm vi tiếp cận của kênh và tăng lượng đăng ký. Với những chiến dịch quảng bá và hợp tác khéo léo, loạt phim mang về những fan mới, những người giờ có thể khám phá các chương trình khác trên nền tảng. Nhìn chung, Mystery City không chỉ là một loạt phim ăn khách; nó là công cụ mạnh mẽ để xây dựng cộng đồng quanh một thương hiệu. Sự kết hợp giữa cách kể chuyện cuốn hút và tiếp thị chiến lược đã biến nó thành thành công mà các kênh khác chắc sẽ cố sao chép. Khi loạt phim tiếp diễn, sẽ thú vị khi xem nó phát triển ra sao và mang về những khách hàng mới nào!"
      },
      {
        "num": 17,
        "intro": "Listen to an advertising expert talking about the advertising industry.",
        "questions": [
          {
            "q": "What does the expert say about advertising?",
            "a": "It helps to reach new customers",
            "opts": [
              {
                "k": "A",
                "t": "It helps to reach new customers"
              },
              {
                "k": "B",
                "t": "It always ruins the game"
              },
              {
                "k": "C",
                "t": "It should be banned"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"advertising strategies help brands expand their customer base to other countries\" → giúp tiếp cận khách mới.<br>• B, C sai: quảng cáo không \"luôn phá hỏng\" hay bị \"cấm\"; tác giả nói cần cân bằng."
          },
          {
            "q": "In what way can advertising affect sports?",
            "a": "It is not always good for sport fans",
            "opts": [
              {
                "k": "A",
                "t": "It makes tickets cheaper"
              },
              {
                "k": "B",
                "t": "It is not always good for sport fans"
              },
              {
                "k": "C",
                "t": "It improves player performance"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"not all commercial advertising activities are beneficial for sports fans... interruptions or overly commercialized content\".<br>• A, C sai: không nhắc vé rẻ hơn hay cầu thủ đá hay hơn."
          }
        ],
        "t": "The once-every-four-years Champion League is back this year, and it's creating a wave of excitement among sports fans. This year promises to be more thrilling than ever, especially with a rising star defeating one of the top three teams from last year to advance to the knockout stage. As interest grows among sports fans, advertising plays a crucial role in maintaining the game's popularity. Innovative advertising strategies help brands expand their customer base to other countries, increasing their global reach. However, not all commercial advertising activities are beneficial for sports fans. While advertisements may boost the game's visibility and attract new audiences, they can sometimes detract from the viewing experience, with interruptions or overly commercialized content. It's important to strike a balance between promoting the sport and maintaining its integrity for true fans.",
        "trHL": "The Champion League is back, creating excitement. As interest grows, advertising plays a crucial role. **Innovative advertising strategies help brands expand their customer base to other countries.** However, **not all commercial advertising activities are beneficial for sports fans.** They can detract from the viewing experience with interruptions or overly commercialized content.",
        "viHL": "Giải Champion League bốn năm một lần lại trở lại năm nay, tạo nên làn sóng phấn khích trong giới hâm mộ thể thao. Năm nay hứa hẹn gay cấn hơn bao giờ hết, nhất là khi một ngôi sao đang lên đánh bại một trong ba đội mạnh nhất năm ngoái để vào vòng loại trực tiếp. Khi sự quan tâm của người hâm mộ tăng lên, quảng cáo đóng vai trò then chốt trong việc duy trì sức hút của giải. Những chiến lược quảng cáo sáng tạo giúp các thương hiệu mở rộng tệp khách hàng ra nước khác, tăng độ phủ toàn cầu. Tuy nhiên, không phải mọi hoạt động quảng cáo thương mại đều có lợi cho người hâm mộ. Dù quảng cáo có thể tăng độ nhận diện của giải và thu hút khán giả mới, đôi khi chúng làm giảm trải nghiệm xem, với những lần gián đoạn hoặc nội dung quá thương mại. Điều quan trọng là cân bằng giữa quảng bá môn thể thao và giữ gìn sự trọn vẹn của nó cho những fan chân chính."
      }
    ]
  },
  {
    "num": 5,
    "p1": [
      {
        "n": 1,
        "q": "Listen to an announcement. Which platform to wait for the train?",
        "opts": [
          {
            "k": "A",
            "t": "Platform 2"
          },
          {
            "k": "B",
            "t": "Platform 5"
          },
          {
            "k": "C",
            "t": "Platform 8"
          }
        ],
        "narration": "Attention, all passengers! The 10:30 train to Greenfield is now arriving at Platform 2. Please make sure you have your ticket ready before boarding. This train will stop at River Station and Oakwood before reaching its final destination. Be careful when stepping onto the train, and mind the gap. For your safety, please keep your belongings close and follow all instructions from the staff. Thank you for traveling with us today!",
        "correct": "A",
        "a": "Platform 2",
        "trHL": "Attention, all passengers! **The 10:30 train to Greenfield is now arriving at Platform 2.** Please have your ticket ready. This train will stop at River Station and Oakwood.",
        "viHL": "Xin chú ý, tất cả hành khách! **Chuyến tàu 10:30 đi Greenfield đang vào Sân ga số 2.** Vui lòng chuẩn bị vé trước khi lên tàu. Tàu sẽ dừng ở River Station và Oakwood trước khi tới điểm cuối. Cẩn thận khi bước lên tàu, và để ý khoảng hở giữa tàu và sân ga. Vì an toàn của quý khách, xin giữ hành lý sát bên và tuân theo hướng dẫn của nhân viên. Cảm ơn quý khách đã đi tàu hôm nay!"
      },
      {
        "n": 2,
        "q": "An artist is talking about her jobs. What is the difference in her job?",
        "opts": [
          {
            "k": "A",
            "t": "She works from 9 to 5"
          },
          {
            "k": "B",
            "t": "She doesn't work on weekends"
          },
          {
            "k": "C",
            "t": "She works irregular hours"
          }
        ],
        "narration": "Hello, my name is Sarah, and I'm an artist. I paint pictures of nature, like trees, rivers, and animals. I love using bright colors to make my art happy and full of life. My job is very fun, but I work irregular hours, sometimes late at night or on weekends. When I have inspiration, I paint for many hours without a break. I sell my paintings in galleries and online, and it makes me really happy when people like my work. Creating art is the best job for me!",
        "correct": "C",
        "a": "She works irregular hours",
        "trHL": "Hello, my name is Sarah, and I'm an artist. I paint pictures of nature. My job is very fun, but **I work irregular hours, sometimes late at night or on weekends.**",
        "viHL": "Chào, tôi là Sarah, một họa sĩ. Tôi vẽ tranh thiên nhiên như cây cối, sông ngòi và động vật. Tôi thích dùng màu tươi để tranh vui tươi, tràn sức sống. Công việc rất vui, **nhưng tôi làm giờ giấc thất thường, đôi khi khuya hoặc cuối tuần.** Khi có cảm hứng, tôi vẽ hàng giờ không nghỉ. Tôi bán tranh ở phòng trưng bày và trên mạng, và tôi rất vui khi mọi người thích tác phẩm của mình. Sáng tạo nghệ thuật là công việc tuyệt nhất với tôi!"
      },
      {
        "n": 3,
        "q": "Listen to a conversation between the teacher and a parent. What will the father do?",
        "opts": [
          {
            "k": "A",
            "t": "Enroll him in summer school"
          },
          {
            "k": "B",
            "t": "Arrange private classes for his son"
          },
          {
            "k": "C",
            "t": "Talk to the principal"
          }
        ],
        "narration": "Teacher: Hello, Mr. Johnson. Thank you for coming in today. I wanted to talk about your son, Jake. Father: Hi, Mrs. Lee. Yes, I've noticed he's been struggling a bit lately. Teacher: Yes, his performance is not so good in math and reading. He seems to have some difficulties understanding the lessons. Father: I'm worried about that. What can we do to help him? Teacher: I know a private tutor who works well with children. She can provide extra help and support. Father: That sounds like a good idea! Can you give me her contact information? Teacher: Of course! I will write it down for you. I think Jake will really benefit from it.",
        "correct": "B",
        "a": "Arrange private classes for his son",
        "trHL": "Teacher: His performance is not so good in math and reading. Father: What can we do? **Teacher: I know a private tutor who works well with children. She can provide extra help.** Father: Can you give me her contact?",
        "viHL": "Cô giáo: Chào ông Johnson. Cảm ơn ông đã đến hôm nay. Tôi muốn trao đổi về con trai ông, Jake. Bố: Chào cô Lee. Vâng, tôi cũng để ý dạo này cháu hơi chật vật. Cô: Đúng vậy, cháu học chưa tốt môn toán và đọc, có vẻ khó hiểu bài. Bố: Tôi lo lắm. Ta có thể làm gì giúp cháu? **Cô: Tôi biết một gia sư riêng làm việc tốt với trẻ. Cô ấy có thể hỗ trợ thêm.** Bố: Ý hay đấy! Cô cho tôi thông tin liên hệ của cô ấy nhé? Cô: Tất nhiên! Tôi sẽ ghi ra cho ông. Tôi tin Jake sẽ tiến bộ nhờ đó. (→ bố sắp xếp lớp học riêng cho con)"
      },
      {
        "n": 4,
        "q": "A woman is talking about her weekends. What did she do last week?",
        "opts": [
          {
            "k": "A",
            "t": "Went hiking"
          },
          {
            "k": "B",
            "t": "Stayed at home"
          },
          {
            "k": "C",
            "t": "Attended a party"
          }
        ],
        "narration": "My weekends are not always the same. This week has been busy, but I always look forward to my free time. Last weekend, I stayed at home and enjoyed some quiet moments with a good book. I also watched a few movies and cooked a nice dinner for myself. This weekend, I plan to go out with friends. We might visit a new café or go for a walk in the park. I love spending time with my friends and relaxing after a busy week!",
        "correct": "B",
        "a": "Stayed at home",
        "trHL": "My weekends are not always the same. **Last weekend, I stayed at home and enjoyed some quiet moments with a good book.** This weekend, I plan to go out with friends.",
        "viHL": "Cuối tuần của tôi không phải lúc nào cũng giống nhau. Tuần này bận rộn, nhưng tôi luôn mong tới lúc rảnh. **Cuối tuần trước, tôi ở nhà và tận hưởng vài khoảnh khắc yên tĩnh với một cuốn sách hay.** Tôi cũng xem vài bộ phim và tự nấu cho mình một bữa tối ngon. Cuối tuần này tôi định đi chơi với bạn. Bọn tôi có thể ghé quán cà phê mới hoặc dạo công viên. Tôi thích ở bên bạn bè và thư giãn sau một tuần bận rộn!"
      },
      {
        "n": 5,
        "q": "A teacher and a student are talking about transportation. How does the teacher go to school?",
        "opts": [
          {
            "k": "A",
            "t": "He drives"
          },
          {
            "k": "B",
            "t": "He takes the bus"
          },
          {
            "k": "C",
            "t": "He walks"
          }
        ],
        "narration": "Teacher: Good morning, Sarah! You are early today! How do you get to school every day? Student: Hi, Mr. Smith! I usually take the bus. It's not far from my house, but sometimes I have to wait a long time for it. Teacher: I understand. I walk to school every day. It helps me get some exercise, and I enjoy the fresh air. Student: That sounds nice! Do you walk alone? Teacher: No, I often walk with a few other teachers. We chat while walking, and it makes the time go by faster. Student: I wish I could walk to school too, but the bus is faster for me, especially when I have to get here early.",
        "correct": "C",
        "a": "He walks",
        "trHL": "Student: I usually take the bus. **Teacher: I walk to school every day. It helps me get some exercise.** Student: Do you walk alone? Teacher: No, I walk with a few other teachers.",
        "viHL": "Cô giáo: Chào Sarah! Hôm nay em đến sớm nhỉ! Em đến trường bằng gì mỗi ngày? Học sinh: Chào thầy Smith ạ! Em thường đi xe buýt. Không xa nhà lắm, nhưng đôi khi em phải đợi buýt khá lâu. **Cô: Cô hiểu. Cô đi bộ đến trường mỗi ngày. Nó giúp cô vận động** và tận hưởng không khí trong lành. Học sinh: Nghe hay đấy ạ! Cô đi một mình ạ? Cô: Không, cô hay đi cùng vài giáo viên khác. Vừa đi vừa trò chuyện nên thời gian trôi nhanh. Học sinh: Ước gì em cũng đi bộ được, nhưng buýt nhanh hơn với em, nhất là hôm nào phải đến sớm. (→ cô giáo đi bộ)"
      },
      {
        "n": 6,
        "q": "Anne is calling her daughter Sally. What do Anne need?",
        "opts": [
          {
            "k": "A",
            "t": "Eggs"
          },
          {
            "k": "B",
            "t": "Bread"
          },
          {
            "k": "C",
            "t": "Milk"
          }
        ],
        "narration": "Hi Sally, it's Mom. How are you? I just wanted to remind you about dinner tonight. We're having your favorite, spaghetti! Don't forget to pick up your brother from school at 4 o'clock. Oh, and can you stop by the store on your way home? We're out of eggs, and I need some to finish baking the cake. Thanks, sweetie!",
        "correct": "A",
        "a": "Eggs",
        "trHL": "Hi Sally, it's Mom. Can you stop by the store on your way home? **We're out of eggs, and I need some to finish baking the cake.**",
        "viHL": "Chào Sally, mẹ đây. Con khỏe không? Mẹ chỉ muốn nhắc con về bữa tối nay. Nhà mình ăn món con thích nhất, mì Ý! Đừng quên đón em ở trường lúc 4 giờ nhé. À, trên đường về con ghé cửa hàng giúp mẹ được không? **Nhà hết trứng rồi, mẹ cần ít trứng để làm nốt cái bánh.** Cảm ơn con yêu!"
      },
      {
        "n": 7,
        "q": "A mom is talking to her son. What does he like to study?",
        "opts": [
          {
            "k": "A",
            "t": "Art"
          },
          {
            "k": "B",
            "t": "Science"
          },
          {
            "k": "C",
            "t": "History"
          }
        ],
        "narration": "Hey sweetheart, I'm so proud of you! Your art project looks amazing, you're really talented. I love how you used all those bright colors. You always do such a great job with your drawings. But remember, you also need to spend some time on your other subjects too, like math and science. I know you can do well in those if you try hard, just like you do with art. Let's work on it together, okay?",
        "correct": "A",
        "a": "Art",
        "trHL": "Hey sweetheart, I'm so proud of you! **Your art project looks amazing, you're really talented.** But remember, you also need to spend time on other subjects like math and science.",
        "viHL": "Chào con yêu, mẹ tự hào về con lắm! **Bài mỹ thuật của con đẹp tuyệt, con thật có năng khiếu.** Mẹ thích cách con dùng những gam màu tươi. Con luôn vẽ rất đẹp. Nhưng nhớ dành thời gian cho các môn khác nữa, như toán và khoa học. Mẹ tin con làm tốt được nếu cố gắng, giống như với mỹ thuật vậy. Mình cùng cố nhé? (→ con thích môn mỹ thuật)"
      },
      {
        "n": 8,
        "q": "A woman is talking about her family's holidays. What did the family do last year?",
        "opts": [
          {
            "k": "A",
            "t": "Traveled abroad"
          },
          {
            "k": "B",
            "t": "Camping"
          },
          {
            "k": "C",
            "t": "Went to the beach"
          }
        ],
        "narration": "This year, my family and I are going to the beach for our holiday. I'm really excited because I love swimming and relaxing by the sea. Last year, we went camping on the mountain, which was fun, but this time we wanted to do something different. We're staying in a small house near the beach, and I can't wait to watch the sunset every evening. My kids are excited too; they want to build sandcastles and play in the water. I think it's going to be a great holiday!",
        "correct": "B",
        "a": "Camping",
        "trHL": "This year we're going to the beach. **Last year, we went camping on the mountain, which was fun,** but this time we wanted to do something different.",
        "viHL": "Năm nay gia đình tôi đi biển nghỉ dưỡng. Tôi rất háo hức vì thích bơi và thư giãn bên biển. **Năm ngoái chúng tôi đi cắm trại trên núi, khá vui,** nhưng lần này muốn thử điều khác. Chúng tôi ở một căn nhà nhỏ gần biển, và tôi nóng lòng ngắm hoàng hôn mỗi tối. Bọn trẻ cũng háo hức; chúng muốn xây lâu đài cát và nghịch nước. Tôi nghĩ sẽ là kỳ nghỉ tuyệt vời! (câu hỏi hỏi NĂM NGOÁI → cắm trại)"
      },
      {
        "n": 9,
        "q": "A man is talking about how he goes to work. Why does he prefer traveling by train?",
        "opts": [
          {
            "k": "A",
            "t": "It's cheaper than biking"
          },
          {
            "k": "B",
            "t": "It's practical"
          },
          {
            "k": "C",
            "t": "It's faster than flying"
          }
        ],
        "narration": "I've been thinking about how to get to work every day. At first, I considered driving, but the traffic is always really bad in the morning. Then, I thought about riding my bike, but it's too far, and I'd be tired before I even start my day. The bus is another option, but it's often late. After thinking about all the choices, I decided to travel by train. It's practical because it's on time, and I can relax during the trip. Plus, the station is close to my office!",
        "correct": "B",
        "a": "It's practical",
        "trHL": "I considered driving, but traffic is bad. I thought about biking, but it's too far. The bus is often late. **After thinking about all the choices, I decided to travel by train. It's practical because it's on time.**",
        "viHL": "Tôi đã suy nghĩ về cách đi làm mỗi ngày. Ban đầu tôi tính lái xe, nhưng buổi sáng luôn kẹt xe kinh khủng. Rồi tôi nghĩ đến đạp xe, nhưng quá xa, chưa bắt đầu ngày làm đã mệt. Xe buýt cũng là một lựa chọn, nhưng hay trễ. **Cân nhắc mọi lựa chọn, tôi quyết định đi tàu. Nó thực tế vì đúng giờ,** và tôi có thể thư giãn trên đường. Hơn nữa nhà ga gần văn phòng tôi! (→ lý do: thực tế/đúng giờ)"
      },
      {
        "n": 10,
        "q": "Listen to the instructions of a university. Where is the main office?",
        "opts": [
          {
            "k": "A",
            "t": "On the third floor"
          },
          {
            "k": "B",
            "t": "On the first floor"
          },
          {
            "k": "C",
            "t": "In the basement"
          }
        ],
        "narration": "Welcome to our university! When you enter the campus, you'll see the library on your left and the cafeteria on your right. If you need help with anything, the main office is on the first floor of the center campus building. There, you can ask about classes, schedules, or anything else. Behind the main building, you'll find the gym and sports area. For quiet study, there are some nice spots in the garden near the science building. Make sure to explore and enjoy your time here!",
        "correct": "B",
        "a": "On the first floor",
        "trHL": "When you enter the campus, you'll see the library on your left. **If you need help, the main office is on the first floor of the center campus building.**",
        "viHL": "Chào mừng đến trường đại học của chúng tôi! Khi vào khuôn viên, bạn sẽ thấy thư viện bên trái và căng tin bên phải. **Nếu cần giúp đỡ, văn phòng chính ở tầng một (first floor) của tòa nhà trung tâm.** Ở đó bạn có thể hỏi về lớp học, lịch học hay bất cứ điều gì. Phía sau tòa nhà chính là phòng gym và khu thể thao. Muốn học yên tĩnh thì có vài chỗ đẹp ở khu vườn gần tòa nhà khoa học. Hãy khám phá và tận hưởng thời gian ở đây nhé! (→ tầng một)"
      },
      {
        "n": 11,
        "q": "A woman is talking about shopping places. Where is she going to go shopping?",
        "opts": [
          {
            "k": "A",
            "t": "At the downtown market"
          },
          {
            "k": "B",
            "t": "At a new shopping center"
          },
          {
            "k": "C",
            "t": "At the mall"
          }
        ],
        "narration": "I love shopping, and there are so many places to choose from in our city. The downtown market is great for fresh fruit and vegetables, and there are lots of small shops there too. If I need clothes, I usually go to the mall, but it can get very crowded on weekends. There's also a little boutique near my house with some unique items, but it's a bit expensive. This time, I'm excited to check out the new shopping center that just opened. I've heard it has everything I need in one place!",
        "correct": "B",
        "a": "At a new shopping center",
        "trHL": "The downtown market is great for fruit. I usually go to the mall for clothes but it's crowded. **This time, I'm excited to check out the new shopping center that just opened.**",
        "viHL": "Tôi thích mua sắm, và thành phố tôi có rất nhiều nơi để chọn. Chợ trung tâm bán trái cây rau củ tươi ngon, lại có nhiều cửa hàng nhỏ. Cần quần áo thì tôi thường ra trung tâm thương mại, nhưng cuối tuần rất đông. Gần nhà cũng có một cửa tiệm nhỏ bán mấy món độc đáo, nhưng hơi đắt. **Lần này tôi háo hức ghé trung tâm mua sắm mới vừa khai trương.** Nghe nói ở đó có đủ mọi thứ tôi cần trong cùng một chỗ!"
      },
      {
        "n": 12,
        "q": "A tour guide is making an announcement. Why was the tour canceled?",
        "opts": [
          {
            "k": "A",
            "t": "Not enough people"
          },
          {
            "k": "B",
            "t": "Bad weather"
          },
          {
            "k": "C",
            "t": "Transportation problems"
          }
        ],
        "narration": "Hello everyone, I hope you're all having a good day. I'm your tour guide, and I was really looking forward to showing you around the city today. However, there is a small issue. The weather is perfect, and transportation is not a problem, everything is ready for our trip. Certainly, these are not the problems. Unfortunately, we don't have enough people for the tour today. Because of this, we have to cancel the tour. I'm really sorry for the inconvenience, and I hope we can see you next time!",
        "correct": "A",
        "a": "Not enough people",
        "trHL": "The weather is perfect, and transportation is not a problem. Certainly, these are not the problems. **Unfortunately, we don't have enough people for the tour today. Because of this, we have to cancel the tour.**",
        "viHL": "Chào cả nhà, mong mọi người có một ngày tốt lành. Tôi là hướng dẫn viên, và tôi rất mong được đưa các bạn tham quan thành phố hôm nay. Tuy nhiên, có một vấn đề nhỏ. Thời tiết hoàn hảo, phương tiện không thành vấn đề, mọi thứ đã sẵn sàng cho chuyến đi. Chắc chắn đó không phải vấn đề. **Rất tiếc, hôm nay không đủ người cho tour. Vì vậy chúng tôi phải hủy tour.** Tôi thành thật xin lỗi vì sự bất tiện, và mong gặp lại các bạn lần sau! (→ do không đủ người)"
      },
      {
        "n": 13,
        "q": "A man is talking about his jobs. What does the man want to do next?",
        "opts": [
          {
            "k": "A",
            "t": "Become a writer"
          },
          {
            "k": "B",
            "t": "Become a chef again"
          },
          {
            "k": "C",
            "t": "Start teaching history again"
          }
        ],
        "narration": "I used to be a chef, and I loved cooking different dishes for people. It was exciting to create new recipes, but it was also very hard work. After that, I became a history teacher, where I enjoyed sharing stories about the past with my students. Teaching was rewarding, but I wanted to try something new. Now, I want to become a writer! I have many ideas for stories in my mind, and I can't wait to put them on paper.",
        "correct": "A",
        "a": "Become a writer",
        "trHL": "I used to be a chef. After that, I became a history teacher. Teaching was rewarding, but I wanted to try something new. **Now, I want to become a writer!**",
        "viHL": "Tôi từng là đầu bếp, và tôi mê nấu đủ món cho mọi người. Sáng tạo công thức mới thật thú vị, nhưng cũng rất vất vả. Sau đó tôi thành giáo viên lịch sử, thích chia sẻ những câu chuyện xưa với học trò. Dạy học đáng giá, nhưng tôi muốn thử điều mới. **Giờ tôi muốn trở thành nhà văn!** Tôi có nhiều ý tưởng truyện trong đầu và nóng lòng viết ra giấy."
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Reason for shopping online)",
      "intro": "Four people are talking about why they shop online. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "It saves time",
          "t": "\"I've always been a bit short on time, especially with my busy work schedule. That's why I prefer shopping online—it really helps me save so much time. Instead of spending hours in stores, I can quickly browse through different websites, compare prices, and make my purchase in just a few clicks. It's so convenient, especially when I need something urgently. I can even shop during my lunch break or late at night. It fits perfectly with my lifestyle, and I don't have to worry about rushing to a store before it closes.\"",
          "letter": "A",
          "trHL": "**I prefer shopping online — it really helps me save so much time.** I can shop during my lunch break or late at night.",
          "viHL": "\"Tôi vốn hay thiếu thời gian, nhất là với lịch làm việc bận rộn. Vì thế tôi thích mua sắm online — **nó thật sự giúp tôi tiết kiệm rất nhiều thời gian.** Thay vì tốn hàng giờ trong cửa hàng, tôi có thể lướt nhanh các trang web, so giá và mua chỉ trong vài cú nhấp. Rất tiện, nhất là khi cần gấp. Tôi có thể mua vào giờ nghỉ trưa hay khuya. Nó hợp hoàn hảo với lối sống của tôi, và tôi không phải lo chạy tới cửa hàng trước giờ đóng cửa.\" (→ tiết kiệm thời gian)"
        },
        {
          "label": "Speaker B",
          "answer": "It is cheaper",
          "t": "\"For me, one of the main reasons I shop online is because it's usually more affordable. I've noticed that many online stores offer discounts, and I can often find cheaper prices than I would in physical shops. Plus, I can compare products easily, making sure I'm getting the best deal. I also don't have to spend money on transportation or parking, which adds up in the long run. It's a great way to stick to my budget while still getting everything I need.\"",
          "letter": "B",
          "trHL": "**One of the main reasons I shop online is because it's usually more affordable.** Many online stores offer discounts.",
          "viHL": "\"Với tôi, một lý do chính để mua online là vì thường rẻ hơn. **Tôi để ý nhiều cửa hàng online có giảm giá, và tôi thường tìm được giá rẻ hơn ở cửa hàng thực.** Hơn nữa tôi dễ so sánh sản phẩm để chắc mình được giá tốt nhất. Tôi cũng không tốn tiền đi lại hay gửi xe, tính lâu dài cũng đáng kể. Đó là cách hay để bám ngân sách mà vẫn mua đủ những gì cần.\" (→ rẻ hơn)"
        },
        {
          "label": "Speaker C",
          "answer": "Products are delivered",
          "t": "\"The biggest advantage of shopping online for me is the fact that I don't have to leave my house. I love how products get delivered straight to my doorstep, especially when I order something heavy or large. It saves me the hassle of carrying things back from the store. I also like how fast the delivery can be, sometimes arriving the very next day. It makes life so much easier, especially when I have a busy week ahead and can't make it to the shops.\"",
          "letter": "C",
          "trHL": "**The biggest advantage is that products get delivered straight to my doorstep,** especially when I order something heavy.",
          "viHL": "\"Lợi thế lớn nhất khi mua online với tôi là không phải ra khỏi nhà. **Tôi thích cách hàng được giao tận cửa,** nhất là khi đặt món nặng hoặc lớn. Nó giúp tôi khỏi phải khệ nệ mang đồ từ cửa hàng về. Tôi cũng thích giao hàng nhanh, đôi khi tới ngay hôm sau. Cuộc sống dễ dàng hơn nhiều, nhất là tuần nào bận rộn không đi mua sắm được.\" (→ được giao hàng)"
        },
        {
          "label": "Speaker D",
          "answer": "There are more choices",
          "t": "\"What I love about shopping online is the incredible variety of products available. When I go to a store, I'm limited to what's in stock, but online, there's so much more choice. I can find different brands, styles, and even products that aren't available locally. It's great for finding unique items or hard-to-find sizes. I can spend time browsing until I find exactly what I'm looking for without feeling rushed. It gives me the freedom to explore all my options.\"",
          "letter": "D",
          "trHL": "**What I love about shopping online is the incredible variety of products available.** I can find different brands, styles, even hard-to-find sizes.",
          "viHL": "\"Điều tôi thích ở mua sắm online là sự đa dạng sản phẩm khủng khiếp. **Khi tới cửa hàng, tôi bị giới hạn bởi hàng có sẵn, còn online thì lựa chọn nhiều hơn nhiều.** Tôi tìm được nhiều hãng, kiểu dáng, cả những sản phẩm không có ở địa phương. Rất hợp để tìm món độc đáo hay size khó kiếm. Tôi có thể thong thả lướt tới khi tìm đúng thứ mình muốn mà không bị hối. Nó cho tôi tự do khám phá mọi lựa chọn.\" (→ nhiều lựa chọn)"
        }
      ],
      "qnum": 14,
      "pool": [
        "It saves time",
        "It is cheaper",
        "Products are delivered",
        "There are more choices"
      ]
    },
    "p3": {
      "intro": "A man and a woman are talking about the local center that was recently opened. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "Exhibitions should be different and diverse",
          "answer": "Woman",
          "ex": "<b>Đáp án: Woman.</b> Nữ nói: \"I believe exhibitions should be different. They need to show new ideas, not just the same old things.\" Nam lại phản đối ý này (\"I'm not sure they need to be completely different\") → chỉ Nữ."
        },
        {
          "text": "Traditional customs are gradually losing their significance",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nữ nhắc truyền thống \"losing significance\"; Nam đồng tình \"Yes, that's true\" → Both."
        },
        {
          "text": "Local festivals will disappear soon in the near future",
          "answer": "Man",
          "ex": "<b>Đáp án: Man.</b> Nam nói: \"I worry that the local festivals will disappear soon.\" Nữ không bày tỏ lo ngại này mà đề xuất giải pháp (\"we can make the festivals more exciting\") → chỉ Nam."
        },
        {
          "text": "Schools are important to shaping future generations",
          "answer": "Man",
          "ex": "<b>Đáp án: Man.</b> Nam nói: \"let's not forget how important schools are in keeping our traditions alive. They teach children about our culture and values.\" Nữ chỉ đồng tình ngắn gọn rồi chuyển hướng sang vai trò phụ huynh (\"maybe parents should be the ones in charge\") → chỉ Nam."
        }
      ],
      "transcript": "Statement | Answer Woman: Have you heard about the new local center opening next week? I think it will be a great place for exhibitions. But you know, I believe exhibitions should be different. They need to show new ideas, not just the same old things. Man: I agree that exhibitions should be interesting, but I'm not sure they need to be completely different. Sometimes, it's nice to celebrate our traditions, even if they are losing significance. Woman: Yes, that's true. But if we keep doing the same things, we might forget why those traditions are important. The more we change things, the more people will remember them! Man: I see your point. However, I worry that the local festivals will disappear soon. If people don't care about them, they might stop celebrating altogether. Woman: That's a good point, but I think we can make the festivals more exciting to attract people. We should include activities that everyone can enjoy, not just the same old customs. Man: I understand that. But let's not forget how important schools are in keeping our traditions alive. They teach children about our culture and values. If schools don't focus on traditions, who will? Woman: That's true! Schools play a big role. But maybe parents should be the ones in charge of this. Keeping traditions is everyone's responsibility, not just schools or the education system.",
      "qnum": 15,
      "trHL": "Woman: **I believe exhibitions should be different. They need to show new ideas.** Man: I'm not sure they need to be completely different. Sometimes it's nice to celebrate our traditions, **even if they are losing significance.** Woman: **Yes, that's true.** Man: However, **I worry that the local festivals will disappear soon.** Woman: We can make festivals more exciting. Man: **Let's not forget how important schools are in keeping our traditions alive.** Woman: Maybe parents should be in charge of this.",
      "viHL": "Nữ: Cậu nghe tin trung tâm địa phương mới sắp mở tuần tới chưa? Tớ nghĩ đó sẽ là nơi tuyệt để làm triển lãm. Nhưng cậu biết đấy, tớ tin triển lãm nên khác biệt. Chúng cần trưng bày ý tưởng mới, không phải cứ những thứ cũ kỹ. Nam: Tớ đồng ý triển lãm nên thú vị, nhưng tớ không chắc chúng cần hoàn toàn khác biệt. Đôi khi tôn vinh truyền thống cũng hay, ngay cả khi chúng đang mất dần ý nghĩa. Nữ: Ừ, đúng vậy. Nhưng nếu cứ làm những thứ giống nhau, ta có thể quên mất vì sao những truyền thống đó quan trọng. Càng thay đổi, người ta càng nhớ đến chúng! Nam: Tớ hiểu ý cậu. Tuy nhiên tớ lo các lễ hội địa phương sẽ sớm biến mất. Nếu người ta không quan tâm, họ có thể ngừng tổ chức hẳn. Nữ: Ý hay đấy, nhưng tớ nghĩ ta có thể làm các lễ hội hấp dẫn hơn để thu hút người tới. Ta nên đưa vào những hoạt động ai cũng thích, không chỉ những tục lệ cũ. Nam: Tớ hiểu. Nhưng đừng quên nhà trường quan trọng thế nào trong việc giữ gìn truyền thống. Họ dạy trẻ về văn hóa và giá trị của ta. Nếu trường không chú trọng truyền thống thì ai sẽ làm? Nữ: Đúng vậy! Trường học đóng vai trò lớn. Nhưng có lẽ cha mẹ mới nên là người phụ trách việc này. Giữ gìn truyền thống là trách nhiệm của mọi người, không chỉ nhà trường hay hệ thống giáo dục."
    },
    "p4": [
      {
        "num": 16,
        "intro": "An expert is giving comments on a newly released movie.",
        "questions": [
          {
            "q": "What part of the movie is disappointing?",
            "a": "The dialogues seem unrealistic",
            "opts": [
              {
                "k": "A",
                "t": "The visual effects"
              },
              {
                "k": "B",
                "t": "The soundtrack"
              },
              {
                "k": "C",
                "t": "The dialogues seem unrealistic"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"I found the dialogue to be rather unrealistic... so stiff that it felt forced\".<br>• A sai: phim \"visually stunning\" — hình ảnh đẹp, không phải điểm dở.<br>• B sai: không chê nhạc phim."
          },
          {
            "q": "What is the expert comment on the movie industry?",
            "a": "The new industry demand is negatively influencing script production",
            "opts": [
              {
                "k": "A",
                "t": "The new industry demand is negatively influencing script production"
              },
              {
                "k": "B",
                "t": "Films are getting too expensive"
              },
              {
                "k": "C",
                "t": "There are too few new directors"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"the demands of the modern industry are negatively influencing the way scripts are produced... prioritizing fast turnaround over storytelling\".<br>• B, C sai: không nói phim đắt hay thiếu đạo diễn."
          }
        ],
        "t": "As a long-time observer of the film industry, I couldn't help but notice that The Silver Horizon, while visually stunning, suffers in certain key areas. The first half of the film, in particular, feels disconnected in terms of character development. Now, while I understand the need for certain creative liberties, I found the dialogue to be rather unrealistic. It's almost as if the characters are speaking lines that were meant for a different era or context altogether, and it really pulls the viewer out of the experience. The conversation between the protagonist and his mentor, for example, is meant to be emotionally charged, yet the words used were so stiff that it felt forced, almost like a stage play instead of natural human interaction. Moving on, I think this issue ties into a broader problem in today's filmmaking landscape. We're seeing more and more that the demands of the modern industry are negatively influencing the way scripts are produced. It seems studios are prioritizing fast turnaround times and market trends over well-thought-out storytelling. As a result, many films, like this one, end up feeling rushed and lacking in substance. The pressure to churn out content quickly has, in my opinion, led to a decline in the quality of scripts we're seeing on the big screen. Writers aren't given enough time to craft genuine, layered stories, and it shows in films like The Silver Horizon.",
        "trHL": "The Silver Horizon, while visually stunning, suffers in key areas. **I found the dialogue to be rather unrealistic... so stiff that it felt forced,** like a stage play. This ties into a broader problem: **the demands of the modern industry are negatively influencing the way scripts are produced.** Studios prioritize fast turnaround over well-thought-out storytelling.",
        "viHL": "Là người quan sát ngành điện ảnh lâu năm, tôi không khỏi nhận ra rằng The Silver Horizon, tuy đẹp mắt về hình ảnh, lại yếu ở một vài điểm then chốt. Nửa đầu phim, nói riêng, cảm giác rời rạc về phát triển nhân vật. Dù tôi hiểu cần có những tự do sáng tạo nhất định, tôi thấy lời thoại khá thiếu tự nhiên. Gần như thể các nhân vật đang đọc những câu vốn dành cho một thời đại hay bối cảnh khác hẳn, và nó thật sự kéo người xem ra khỏi trải nghiệm. Chẳng hạn, cuộc trò chuyện giữa nhân vật chính và người thầy lẽ ra phải giàu cảm xúc, vậy mà ngôn từ lại cứng nhắc đến mức gượng ép, như một vở kịch sân khấu thay vì tương tác tự nhiên giữa con người. Tiếp theo, tôi nghĩ vấn đề này gắn với một vấn đề lớn hơn trong bối cảnh làm phim ngày nay. Ta thấy ngày càng rõ rằng những đòi hỏi của ngành hiện đại đang ảnh hưởng tiêu cực đến cách kịch bản được tạo ra. Có vẻ các hãng ưu tiên tốc độ nhanh và xu hướng thị trường hơn là cách kể chuyện được đầu tư kỹ. Kết quả là nhiều phim, như phim này, cảm giác vội vàng và thiếu chiều sâu. Áp lực sản xuất nội dung nhanh, theo tôi, đã dẫn đến sự suy giảm chất lượng kịch bản trên màn ảnh. Người viết không được cho đủ thời gian để tạo nên những câu chuyện chân thực, nhiều tầng lớp, và điều đó lộ rõ trong những phim như The Silver Horizon."
      },
      {
        "num": 17,
        "intro": "A critic is giving opinions about a restaurant.",
        "questions": [
          {
            "q": "What are the critic's opinions about the restaurant?",
            "a": "The service is not good",
            "opts": [
              {
                "k": "A",
                "t": "The food is terrible"
              },
              {
                "k": "B",
                "t": "The service is not good"
              },
              {
                "k": "C",
                "t": "The prices are too high"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"the real issue lies with the service... rushed and impersonal\".<br>• A sai: \"the food itself was decent\" — đồ ăn ổn.<br>• C sai: không phàn nàn về giá."
          },
          {
            "q": "What can compete with online food delivery?",
            "a": "Customers feel valued and welcome",
            "opts": [
              {
                "k": "A",
                "t": "Lower prices"
              },
              {
                "k": "B",
                "t": "Faster cooking"
              },
              {
                "k": "C",
                "t": "Customers feel valued and welcome"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"What can compete... is the feeling of being truly valued and welcomed\".<br>• A, B sai: không nói giá rẻ hơn hay nấu nhanh hơn mới cạnh tranh được với giao đồ ăn online."
          }
        ],
        "t": "As someone who's reviewed dining experiences for years, I was looking forward to my visit to La Bella Bistro. The location and ambiance are certainly inviting; however, my overall experience left much to be desired. While the food itself was decent, the real issue lies with the service. From the moment I arrived, it was clear that the staff were either overwhelmed or under-trained. I had to wait far too long for basic requests, and when I did finally receive attention, it was rushed and impersonal. This level of service really detracts from what should be a pleasant evening out. Now, in an age where online food delivery has become so convenient, restaurants need to focus on what sets them apart. What can compete with the ease of ordering from home is the feeling of being truly valued and welcomed. Diners aren't just looking for good food; they want an experience. A warm greeting, attentive service, and the sense that their presence matters – these are the things that make customers want to return. Unfortunately, at La Bella Bistro, that element was noticeably lacking, and it's something they need to address if they hope to stand out in today's competitive market.",
        "trHL": "I was looking forward to La Bella Bistro. While the food was decent, **the real issue lies with the service... I had to wait far too long, and it was rushed and impersonal.** In an age of online delivery, restaurants need to focus on what sets them apart. **What can compete is the feeling of being truly valued and welcomed** — a warm greeting, attentive service.",
        "viHL": "Là người đánh giá trải nghiệm ẩm thực nhiều năm, tôi rất mong chờ chuyến ghé La Bella Bistro. Vị trí và không gian chắc chắn mời gọi; tuy nhiên, trải nghiệm tổng thể của tôi còn nhiều điều đáng tiếc. Dù bản thân món ăn khá ổn, vấn đề thật sự nằm ở khâu phục vụ. Ngay từ lúc tới, rõ ràng nhân viên hoặc quá tải hoặc thiếu đào tạo. Tôi phải chờ quá lâu cho những yêu cầu cơ bản, và khi cuối cùng được để ý tới thì lại vội vàng và thiếu quan tâm. Mức phục vụ này thật sự làm hỏng một buổi tối lẽ ra dễ chịu. Ngày nay, khi giao đồ ăn online đã quá tiện, các nhà hàng cần tập trung vào điều khiến họ khác biệt. Thứ có thể cạnh tranh với sự tiện lợi khi đặt hàng tại nhà chính là cảm giác được thật sự trân trọng và chào đón. Thực khách không chỉ tìm món ngon; họ muốn một trải nghiệm. Một lời chào ấm áp, sự phục vụ chu đáo, và cảm giác sự hiện diện của họ có ý nghĩa — đó là những điều khiến khách muốn quay lại. Tiếc thay, ở La Bella Bistro, yếu tố đó thiếu rõ rệt, và đó là điều họ cần khắc phục nếu muốn nổi bật trong thị trường cạnh tranh ngày nay."
      }
    ]
  },
  {
    "num": 6,
    "p1": [
      {
        "n": 1,
        "q": "Tom is calling his friend. What time will they meet?",
        "opts": [
          {
            "k": "A",
            "t": "6 PM"
          },
          {
            "k": "B",
            "t": "5 PM"
          },
          {
            "k": "C",
            "t": "7"
          }
        ],
        "narration": "PM Hey Mike, it's Tom! How are you? I was thinking, why don't we meet up tonight? I'm free, and it would be fun to hang out. Let's meet at the park at 7 P.M. Does that work for you? We can grab some snacks and maybe play basketball or just talk. Let me know if you're in, and if anyone else wants to join, we can invite them too! See you later!",
        "correct": "C",
        "a": "7 PM",
        "trHL": "Hey Mike, it's Tom! Why don't we meet up tonight? **Let's meet at the park at 7 P.M.** We can grab some snacks and maybe play basketball.",
        "viHL": "Này Mike, Tom đây! Khỏe không? Tớ nghĩ hay tối nay mình gặp nhau đi? Tớ rảnh, đi chơi chắc vui. **Mình gặp ở công viên lúc 7 giờ tối nhé.** Được không? Mình mua ít đồ ăn vặt rồi chơi bóng rổ hoặc tán gẫu. Đồng ý thì báo tớ, ai muốn tham gia thì rủ luôn! Gặp cậu sau nhé!"
      },
      {
        "n": 2,
        "q": "Lucy is calling her friend. What is her sister like?",
        "opts": [
          {
            "k": "A",
            "t": "She is young"
          },
          {
            "k": "B",
            "t": "They have similar characters"
          },
          {
            "k": "C",
            "t": "She will be wearing red coat"
          }
        ],
        "narration": "Hi Emma, it's Lucy. I hope you're doing well! I need a small favor from you today. Could you pick up my sister after school? She'll be standing at the school gate at 3 P.M. She looks just like me, so you'll recognize her easily. I have a meeting, and I won't make it in time. Thank you so much! Let me know if that's okay with you.",
        "correct": "B",
        "a": "They have similar characters",
        "trHL": "Could you pick up my sister after school? She'll be at the school gate at 3 P.M. **She looks just like me, so you'll recognize her easily.**",
        "viHL": "Chào Emma, Lucy đây. Mong cậu khỏe! Hôm nay tớ cần nhờ cậu một việc nhỏ. Cậu đón em gái tớ sau giờ học nhé? Nó sẽ đứng ở cổng trường lúc 3 giờ chiều. **Nó giống tớ y hệt, nên cậu nhận ra ngay thôi.** Tớ có cuộc họp nên không kịp. Cảm ơn cậu nhiều! Được thì báo tớ nhé. (→ hai chị em giống nhau)"
      },
      {
        "n": 3,
        "q": "A finance expert is giving advice to young people. What shouldn't they do?",
        "opts": [
          {
            "k": "A",
            "t": "Spend too much on clothes"
          },
          {
            "k": "B",
            "t": "Ask for more money"
          },
          {
            "k": "C",
            "t": "Save for emergencies"
          }
        ],
        "narration": "Managing money is very important for everyone. I always make sure to plan my spending carefully, like saving some for emergencies and not buying things I don't need. It's easy to lose control if you don't keep track of your budget. Young people, especially, need to be careful about borrowing money. Many ask for loans from the bank, but that creates debt. It's better to avoid borrowing too much and focus on saving instead.",
        "correct": "B",
        "a": "Ask for more money",
        "trHL": "I always plan my spending carefully. Young people need to be careful about borrowing money. **Many ask for loans from the bank, but that creates debt. It's better to avoid borrowing too much.**",
        "viHL": "Quản lý tiền bạc rất quan trọng với mọi người. Tôi luôn lên kế hoạch chi tiêu cẩn thận, như để dành cho lúc khẩn cấp và không mua thứ không cần. Rất dễ mất kiểm soát nếu không theo dõi ngân sách. Người trẻ nhất là phải thận trọng khi vay tiền. **Nhiều người xin vay ngân hàng, nhưng điều đó tạo ra nợ. Tốt hơn là tránh vay quá nhiều** và tập trung tiết kiệm. (→ điều KHÔNG nên: xin vay thêm tiền)"
      },
      {
        "n": 4,
        "q": "A man is talking about his daily routine. What does he do after work?",
        "opts": [
          {
            "k": "A",
            "t": "Goes to the gym"
          },
          {
            "k": "B",
            "t": "Plays football"
          },
          {
            "k": "C",
            "t": "Reads books"
          }
        ],
        "narration": "Every day, I wake up at 7 A.M. and have a quick breakfast before going to work. I usually take the bus, and it takes about 30 minutes to get to the office. At work, I spend most of my time on the computer, answering emails and working on projects. I have lunch at noon and get back to work until 5 P.M. After work, I like to relax by playing football with my friends. It's a great way to stay active and have fun!",
        "correct": "B",
        "a": "Plays football",
        "trHL": "I wake up at 7, take the bus to work, spend time on the computer. **After work, I like to relax by playing football with my friends.**",
        "viHL": "Mỗi ngày tôi dậy lúc 7 giờ sáng, ăn sáng nhanh rồi đi làm. Tôi thường đi xe buýt, mất khoảng 30 phút tới văn phòng. Ở chỗ làm, tôi dành phần lớn thời gian trên máy tính, trả lời email và làm dự án. Tôi ăn trưa lúc trưa rồi làm tiếp đến 5 giờ chiều. **Sau giờ làm, tôi thư giãn bằng cách chơi bóng đá với bạn bè.** Đó là cách hay để vận động và vui vẻ! (→ chơi bóng đá)"
      },
      {
        "n": 5,
        "q": "Lily is talking about her daily routine. What does she do in the evening?",
        "opts": [
          {
            "k": "A",
            "t": "Goes for a walk"
          },
          {
            "k": "B",
            "t": "Plays video games"
          },
          {
            "k": "C",
            "t": "Cooks dinner"
          }
        ],
        "narration": "Hi, I'm Lily, and I want to tell you about my daily routine. I wake up early around 6:30 A.M. and have breakfast before going to work. I work in a small office, and my job keeps me busy until about 5 P.M. After dinner, I usually go for a walk to relax, but today I'm going to try something different—I'll do some yoga at home. It sounds fun and peaceful. After that, I'll probably watch a movie before going to bed. It's a simple day, but I like it!",
        "correct": "A",
        "a": "Goes for a walk",
        "trHL": "I wake up around 6:30. My job keeps me busy until 5 P.M. **After dinner, I usually go for a walk to relax,** but today I'm going to try yoga.",
        "viHL": "Chào, tôi là Lily, tôi muốn kể về thói quen hằng ngày của mình. Tôi dậy sớm khoảng 6:30 sáng và ăn sáng trước khi đi làm. Tôi làm ở một văn phòng nhỏ, công việc bận đến khoảng 5 giờ chiều. **Sau bữa tối, tôi thường đi dạo để thư giãn,** nhưng hôm nay tôi sẽ thử điều khác — tập chút yoga ở nhà. Nghe vui và thư thái. Sau đó chắc tôi xem một bộ phim trước khi ngủ. Một ngày giản dị, nhưng tôi thích. (câu hỏi hỏi thói quen buổi tối → đi dạo)"
      },
      {
        "n": 6,
        "q": "A woman is talking to a police officer. What did she lose?",
        "opts": [
          {
            "k": "A",
            "t": "Wallet"
          },
          {
            "k": "B",
            "t": "Phone"
          },
          {
            "k": "C",
            "t": "Car"
          }
        ],
        "narration": "Woman: Excuse me, officer. I need help, please. Police Officer: Of course. What happened? Woman: I was walking in the park, and I think I lost my phone. I thought it was in my bag, but now I can't find it. Police Officer: I see. Don't worry, we'll help you. Can you remember where you last saw it? Woman: I had it with me when I sat on the bench, but after that, I'm not sure. Police Officer: Okay, we'll check the area. Please stay here for a moment, and we'll try to find it for you. Woman: Thank you so much, officer!",
        "correct": "B",
        "a": "Phone",
        "trHL": "Woman: I was walking in the park, **and I think I lost my phone.** I thought it was in my bag, but now I can't find it.",
        "viHL": "Nữ: Xin lỗi anh cảnh sát. Tôi cần giúp đỡ ạ. Cảnh sát: Được chứ. Có chuyện gì vậy? **Nữ: Tôi đang đi bộ trong công viên, và hình như tôi làm mất điện thoại.** Tôi tưởng nó trong túi nhưng giờ tìm không thấy. Cảnh sát: Tôi hiểu. Đừng lo, chúng tôi sẽ giúp. Chị nhớ lần cuối thấy nó ở đâu không? Nữ: Lúc ngồi ở ghế băng tôi còn cầm nó, nhưng sau đó thì không chắc. Cảnh sát: Được, chúng tôi sẽ kiểm tra khu vực. Chị đợi ở đây chút nhé, chúng tôi sẽ cố tìm giúp. Nữ: Cảm ơn anh nhiều! (→ điện thoại)"
      },
      {
        "n": 7,
        "q": "A man and a woman are going shopping. What does he buy in the store?",
        "opts": [
          {
            "k": "A",
            "t": "A T-shirt"
          },
          {
            "k": "B",
            "t": "A suit for the office"
          },
          {
            "k": "C",
            "t": "A pair of shoes"
          }
        ],
        "narration": "Man: Hey, Sarah! Let's check out this store. I need something for work. Woman: Sure, John. How about this T-shirt? It looks nice. Man: Hmm, it's cool, but I don't really need a T-shirt right now. I'm actually looking for something more formal. Woman: Oh, okay. What about this hat? It would look great on you. Man: Haha, maybe, but not today. I really need a suit for the office. Look, this one seems perfect. Woman: That's a good choice! It's smart and looks comfortable. Man: Great! I'll buy the suit. Let's keep looking for other things we might need.",
        "correct": "B",
        "a": "A suit for the office",
        "trHL": "Man: I need something for work. Woman: How about this T-shirt? Man: I'm looking for something more formal. **I really need a suit for the office.**",
        "viHL": "Nam: Này Sarah! Mình vào cửa hàng này xem đi. Tớ cần đồ đi làm. Nữ: Được thôi John. Cái áo thun này thì sao? Trông đẹp đấy. Nam: Hừm, ngầu đấy, nhưng giờ tớ không cần áo thun. Tớ đang tìm thứ trang trọng hơn. Nữ: Ồ, vậy à. Cái mũ này thì sao? Đội lên chắc hợp cậu. Nam: Haha, có thể, nhưng không phải hôm nay. **Tớ thật sự cần một bộ vest cho công sở.** Nhìn này, cái này có vẻ hoàn hảo. Nữ: Lựa chọn tốt đấy! Lịch sự mà trông thoải mái. Nam: Tuyệt! Tớ mua bộ vest. Mình xem tiếp mấy thứ khác cần nhé. (→ bộ vest)"
      },
      {
        "n": 8,
        "q": "A student is talking about housing. Where does he live now?",
        "opts": [
          {
            "k": "A",
            "t": "In a small village"
          },
          {
            "k": "B",
            "t": "In an apartment"
          },
          {
            "k": "C",
            "t": "In a town hall"
          }
        ],
        "narration": "Hi, I'm Jack, and I want to talk about where I live. Right now, I'm staying in a town hall near my university. It's a nice place, and I've met a lot of other students here. Before this, I used to live with my parents in a small village. It was quiet, but I needed to be closer to school. Soon, I'll move to an apartment nearby with a few friends. I think it'll be fun to share a place with them. I'm excited about the change!",
        "correct": "C",
        "a": "In a town hall",
        "trHL": "Right now, **I'm staying in a town hall near my university.** Before this, I lived with my parents in a small village. Soon, I'll move to an apartment.",
        "viHL": "Chào, tôi là Jack, tôi muốn nói về nơi mình ở. Hiện tại **tôi đang ở một town hall (nhà chung) gần trường đại học.** Chỗ này dễ chịu, tôi quen được nhiều bạn sinh viên khác ở đây. Trước đó tôi sống với bố mẹ ở một ngôi làng nhỏ. Yên tĩnh, nhưng tôi cần ở gần trường hơn. Sắp tới tôi sẽ chuyển sang một căn hộ gần đây với vài người bạn. Chắc ở chung sẽ vui lắm. Tôi háo hức với sự thay đổi này! (câu hỏi: hiện giờ ở đâu → town hall)"
      },
      {
        "n": 9,
        "q": "Listen to a radio man talking about a new popular song. Which is the most attractive part of the song?",
        "opts": [
          {
            "k": "A",
            "t": "The words"
          },
          {
            "k": "B",
            "t": "The instruments"
          },
          {
            "k": "C",
            "t": "The cover art"
          }
        ],
        "narration": "Good evening, listeners! Today, I want to talk about a new song that's quickly becoming popular - You're my everything. The tune is really catchy, and it makes you want to dance right away. The instruments used are simple but create a great rhythm. However, the most attractive part of all is the words. The lyrics tell a beautiful story that everyone can relate to. It's no wonder so many people are loving this song! If you haven't heard it yet, make sure to give it a listen soon!",
        "correct": "A",
        "a": "The words",
        "trHL": "The tune is catchy. The instruments are simple but create a great rhythm. **However, the most attractive part of all is the words. The lyrics tell a beautiful story.**",
        "viHL": "Chào quý thính giả! Hôm nay tôi muốn nói về một bài hát đang nhanh chóng nổi tiếng — You're my everything. Giai điệu rất bắt tai, khiến bạn muốn nhảy ngay. Nhạc cụ sử dụng đơn giản nhưng tạo tiết tấu tuyệt vời. **Tuy nhiên, phần hấp dẫn nhất chính là ca từ. Lời bài hát kể một câu chuyện đẹp** mà ai cũng thấy đồng cảm. Chẳng trách nhiều người mê bài này! Nếu bạn chưa nghe, nhớ nghe thử sớm nhé! (→ ca từ/lời bài hát)"
      },
      {
        "n": 10,
        "q": "Listen to a saleswoman talking about a property. Which room is the largest?",
        "opts": [
          {
            "k": "A",
            "t": "Bedroom"
          },
          {
            "k": "B",
            "t": "Kitchen"
          },
          {
            "k": "C",
            "t": "Bathroom"
          }
        ],
        "narration": "Hello, and welcome! Let me tell you about this lovely property. It has two spacious bedrooms, both with big windows that let in lots of natural light. The bathroom is modern, with a large shower and plenty of storage space. The living room is cozy, perfect for relaxing after a long day. But the kitchen is the star of the house—it's the largest room, with lots of counter space for cooking, and it's great for hosting dinners. You'll love it here!",
        "correct": "B",
        "a": "Kitchen",
        "trHL": "Two bedrooms with big windows. A modern bathroom. A cozy living room. **But the kitchen is the star of the house — it's the largest room, with lots of counter space.**",
        "viHL": "Xin chào và chào mừng! Để tôi giới thiệu về ngôi nhà đáng yêu này. Nó có hai phòng ngủ rộng rãi, cả hai đều có cửa sổ lớn đón nhiều ánh sáng tự nhiên. Phòng tắm hiện đại, có buồng tắm lớn và nhiều chỗ chứa đồ. Phòng khách ấm cúng, hoàn hảo để thư giãn sau ngày dài. **Nhưng bếp mới là ngôi sao của ngôi nhà — đó là phòng lớn nhất, nhiều mặt bàn** để nấu nướng và rất hợp để tổ chức tiệc tối. Bạn sẽ thích nơi này! (→ phòng lớn nhất: bếp)"
      },
      {
        "n": 11,
        "q": "Listen to a student talking about his study. What course is the student going to take this year?",
        "opts": [
          {
            "k": "A",
            "t": "Math"
          },
          {
            "k": "B",
            "t": "Computer"
          },
          {
            "k": "C",
            "t": "Science"
          }
        ],
        "narration": "Hi, I'm Ben, and I want to share a bit about my studies. Last term, I took English, math, and science. They were all interesting, but math was a bit tough for me. I worked hard, though, and got good results in the end. This year, I'm really excited because I'm going to take a computer course. I've always wanted to learn more about technology, so I'm looking forward to it!",
        "correct": "B",
        "a": "Computer",
        "trHL": "Last term, I took English, math, and science. **This year, I'm really excited because I'm going to take a computer course.**",
        "viHL": "Chào, tôi là Ben, tôi muốn kể chút về việc học. Học kỳ trước tôi học tiếng Anh, toán và khoa học. Đều thú vị, nhưng toán hơi khó với tôi. Dù vậy tôi cố gắng và cuối cùng đạt kết quả tốt. **Năm nay tôi rất háo hức vì sắp học một khóa máy tính.** Tôi luôn muốn tìm hiểu thêm về công nghệ, nên tôi rất mong chờ!"
      },
      {
        "n": 12,
        "q": "A girl is talking about a show she will attend. What will it end with?",
        "opts": [
          {
            "k": "A",
            "t": "A dance performance"
          },
          {
            "k": "B",
            "t": "A big celebration"
          },
          {
            "k": "C",
            "t": "A surprise performance"
          }
        ],
        "narration": "Hi, I'm Emma, and I'm super excited about a show I'm going to this weekend! It's happening on Saturday at 7 P.M. at the city theater. There will be different performances, like dancing and singing. I've heard the show is really fun, and I can't wait to see it. But the best part is that it will end with a surprise performance! I'm really curious to find out what it is!",
        "correct": "C",
        "a": "A surprise performance",
        "trHL": "There will be dancing and singing. **But the best part is that it will end with a surprise performance!**",
        "viHL": "Chào, tôi là Emma, tôi cực kỳ háo hức về một buổi diễn cuối tuần này! Nó diễn ra vào Thứ Bảy lúc 7 giờ tối tại nhà hát thành phố. Sẽ có nhiều tiết mục như nhảy múa và ca hát. Nghe nói buổi diễn rất vui, tôi nóng lòng được xem. **Nhưng phần hay nhất là chương trình sẽ kết thúc bằng một màn trình diễn bất ngờ!** Tôi rất tò mò không biết đó là gì!"
      },
      {
        "n": 13,
        "q": "A boy is talking about his cat. What does he feed the cat?",
        "opts": [
          {
            "k": "A",
            "t": "Mice"
          },
          {
            "k": "B",
            "t": "Insects"
          },
          {
            "k": "C",
            "t": "Fish"
          }
        ],
        "narration": "Hi, I'm Alex, and I want to tell you about my cat, Whiskers. He's really friendly and loves to play. Whiskers is a bit picky about food, though. He doesn't like eating mice or insects, which is funny for a cat! But he absolutely loves fish. Every time I give him some, he gets so excited! He also enjoys sleeping by the window and watching the birds outside. He's the best pet ever!",
        "correct": "C",
        "a": "Fish",
        "trHL": "Whiskers is picky. He doesn't like eating mice or insects, which is funny for a cat! **But he absolutely loves fish.**",
        "viHL": "Chào, tôi là Alex, tôi muốn kể về con mèo Whiskers của tôi. Nó rất thân thiện và thích chơi đùa. Có điều Whiskers hơi kén ăn. Nó không thích ăn chuột hay côn trùng, buồn cười cho một con mèo! **Nhưng nó cực kỳ thích cá.** Mỗi lần tôi cho cá là nó phấn khích lắm! Nó cũng thích ngủ bên cửa sổ và ngắm chim bên ngoài. Thú cưng tuyệt nhất luôn! (→ cá)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Study preference)",
      "intro": "Four people are talking about their study preferences. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "Prefer to study late at night",
          "t": "Person A: Surprisingly, I find that late-night hours work best for my studying. The quietness of the night really helps me concentrate. While others are winding down, I feel more alert and inspired. Those late hours give me a chance to dive deep into my work without interruptions, turning them into my most productive study sessions.",
          "letter": "A",
          "trHL": "Person A: **I find that late-night hours work best for my studying.** The quietness of the night helps me concentrate.",
          "viHL": "Người A: Ngạc nhiên là **tôi thấy học vào giờ khuya hợp với mình nhất.** Sự tĩnh lặng ban đêm thật sự giúp tôi tập trung. Khi người khác đang thư giãn nghỉ ngơi, tôi lại thấy tỉnh táo và đầy cảm hứng. Những giờ khuya cho tôi cơ hội đào sâu vào công việc mà không bị gián đoạn, biến chúng thành những buổi học năng suất nhất của tôi. (→ khuya)"
        },
        {
          "label": "Speaker B",
          "answer": "Prefer to study at various places",
          "t": "Person B: I've realized that my study environment has a significant impact on my productivity. Changing my study space has really helped me focus better. The library offers a quiet atmosphere that's perfect for serious work, but sometimes, a lively cafe is just what I need for a refreshing change. Being outdoors in a park with fresh air can also clear my mind. Each place keeps my study sessions interesting and engaging.",
          "letter": "B",
          "trHL": "Person B: **Changing my study space has really helped me focus better** — the library, a lively cafe, a park. Each place keeps sessions interesting.",
          "viHL": "Người B: Tôi nhận ra môi trường học ảnh hưởng lớn tới năng suất của mình. **Đổi chỗ học thật sự giúp tôi tập trung tốt hơn.** Thư viện có không khí yên tĩnh hoàn hảo cho việc nghiêm túc, nhưng đôi khi một quán cà phê nhộn nhịp lại chính là sự đổi gió tôi cần. Ngồi ngoài trời ở công viên với không khí trong lành cũng giúp tôi thư thái. Mỗi nơi giữ cho buổi học thú vị và cuốn hút. (→ nhiều nơi khác nhau)"
        },
        {
          "label": "Speaker C",
          "answer": "Prefer to study with music",
          "t": "Person C: I've discovered that the right soundtrack can enhance my study sessions significantly. When I study, having some background music makes a noticeable difference. I tend to choose soft melodies or instrumental tracks that won't distract me. The right music helps maintain my energy and makes long study sessions feel less tedious. It creates a motivating atmosphere that encourages me to keep pushing through.",
          "letter": "C",
          "trHL": "Person C: **Having some background music makes a noticeable difference** when I study. I choose soft melodies or instrumental tracks.",
          "viHL": "Người C: Tôi phát hiện đúng bản nhạc có thể nâng tầm buổi học đáng kể. **Khi học, có chút nhạc nền tạo khác biệt rõ rệt.** Tôi hay chọn giai điệu nhẹ hoặc nhạc không lời để không làm gián đoạn suy nghĩ. Nhạc phù hợp giúp tôi giữ năng lượng và khiến những buổi học dài bớt nhàm. Nó tạo bầu không khí đầy động lực để tôi tiếp tục cố gắng. (→ có nhạc)"
        },
        {
          "label": "Speaker D",
          "answer": "Prefer to study in a quiet place",
          "t": "Person D: Finding the right space to study is crucial for effective learning. I usually end up in a quiet room at home or a secluded corner in the library. It's incredible how much I can absorb without distractions. This kind of environment really allows me to think deeply and connect with the material I'm learning.",
          "letter": "D",
          "trHL": "Person D: **I usually end up in a quiet room at home or a secluded corner in the library.** It's incredible how much I can absorb without distractions.",
          "viHL": "Người D: Tìm đúng không gian học là điều then chốt để học hiệu quả. **Tôi thường học trong một phòng yên tĩnh ở nhà hoặc một góc khuất trong thư viện.** Thật đáng kinh ngạc lượng kiến thức tôi tiếp thu được khi không bị phân tâm. Kiểu môi trường này thật sự cho tôi suy nghĩ sâu và kết nối với nội dung đang học. (→ nơi yên tĩnh)"
        }
      ],
      "qnum": 14,
      "pool": [
        "Prefer to study late at night",
        "Prefer to study at various places",
        "Prefer to study with music",
        "Prefer to study in a quiet place"
      ]
    },
    "p3": {
      "intro": "Two professional educators are talking about university. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both.",
      "statements": [
        {
          "text": "The internet makes education more accessible.",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nữ: \"the internet has made education more accessible\"; Nam: \"Absolutely, I agree with that\" → cả hai đồng ý."
        },
        {
          "text": "Social interactions are essential to university life.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam: \"social interactions are a crucial part of university life… online can never replace friendships\". Nữ: \"I'm not so sure\" (thiên về học online) → chỉ Nam."
        },
        {
          "text": "A diverse curriculum is not always a good thing.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ: \"I'm not a fan of too many options… a diverse curriculum can overwhelm students\". Nam ủng hộ sự đa dạng → chỉ Nữ."
        },
        {
          "text": "Competition between universities should be encouraged.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam: \"I'm really in favor of encouraging competition between universities… it drives innovation\". Nữ: \"I disagree there\" → chỉ Nam."
        }
      ],
      "transcript": "Man: I just came across an interesting report about universities and how they're evolving in the digital age. It talked about the impact of the internet, student experiences, and even competition between institutions.\nWoman: Yeah, I've been reading about similar things lately. I think we can both agree that the internet has made education more accessible. People from different backgrounds can now access high-quality education without being physically on campus.\nMan: Absolutely, I agree with that. It's a game changer for those who can't afford to relocate. But I still believe that social interactions are a crucial part of university life. Online education can never truly replace the friendships, group work, and networking that happen in a physical setting.\nWoman: Hmm, I'm not so sure. While social interactions can be important, I think online learning allows students to focus more on their studies without all the distractions of campus life.\nMan: I see your point, but universities provide a unique space to develop social skills alongside academic ones. Another thing I'm really in favor of is encouraging competition between universities. When universities compete, it drives innovation.\nWoman: I disagree there. Competition can lead universities to focus too much on rankings and flashy features instead of the quality of education.\nMan: That's a fair concern, but competition also forces universities to constantly improve. What about diversity in the curriculum?\nWoman: To be honest, I'm not a fan of having too many options in the curriculum. A diverse curriculum sounds good in theory, but it can overwhelm students and take away from the depth of learning in core subjects.\nMan: I can see that, but having variety gives students the flexibility to explore different fields.",
      "qnum": 15,
      "trHL": "Woman: **the internet has made education more accessible.** Man: **Absolutely, I agree with that.**\nMan: **social interactions are a crucial part of university life.** Woman: I'm not so sure.\nMan: **I'm really in favor of encouraging competition between universities.** Woman: I disagree there.\nWoman: **I'm not a fan of having too many options in the curriculum** — a diverse curriculum can overwhelm students.",
      "viHL": "Nữ: **Internet đã giúp giáo dục dễ tiếp cận hơn.** Nam: **Chắc chắn rồi, tôi đồng ý.**\nNam: **Tương tác xã hội là phần cốt lõi của đời sống đại học.** Nữ: Tôi không chắc lắm.\nNam: **Tôi rất ủng hộ việc khuyến khích cạnh tranh giữa các trường.** Nữ: Tôi không đồng ý.\nNữ: **Tôi không thích chương trình học quá nhiều lựa chọn** — chương trình đa dạng có thể làm sinh viên quá tải."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a lecturer talking about two big writers of history, William Shakespeare and Louis Michael.",
        "questions": [
          {
            "q": "What was the lecturer's opinion about both authors' past work?",
            "a": "They have both been overlooked by academics",
            "opts": [
              {
                "k": "A",
                "t": "They have both been overlooked by academics"
              },
              {
                "k": "B",
                "t": "They were both very popular in their time"
              },
              {
                "k": "C",
                "t": "They wrote in the same style"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"their contributions have often been overlooked by academics\" — Shakespeare từng bị chê 'too common', Louis Michael chưa được công nhận xứng đáng.<br>• B, C sai: không nói cả hai đều nổi tiếng thời của họ hay viết cùng phong cách."
          },
          {
            "q": "What did the lecturer say about both authors?",
            "a": "It is not always easy for the meanings to be identified",
            "opts": [
              {
                "k": "A",
                "t": "Their works are easy to read"
              },
              {
                "k": "B",
                "t": "It is not always easy for the meanings to be identified"
              },
              {
                "k": "C",
                "t": "They only wrote about love"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"It is not always easy for the meanings in their works to be identified\" — Shakespeare ngôn ngữ dày đặc, Louis Michael đầy ẩn dụ.<br>• A sai: trái ngược — khó đọc.<br>• C sai: không nói chỉ viết về tình yêu."
          }
        ],
        "t": "Today, I'd like to talk about two of the most influential writers in history: William Shakespeare and Louis Michael. Both of these figures have left a lasting mark on literature, yet, interestingly, their contributions have often been overlooked by academics throughout various periods in history. Shakespeare, of course, is a household name, known for his plays and sonnets that explore the depths of human emotion and experience. However, there was a time when scholars dismissed his works as 'too common,' underestimating their complexity. On the other hand, Louis Michael, whose works have reshaped modern storytelling, has yet to receive the recognition he truly deserves. His focus on social issues, mixed with poetic symbolism, is often underappreciated in academic circles. What these two writers have in common is that they both challenge readers to look beyond the surface. It is not always easy for the meanings in their works to be identified. With Shakespeare, the language can be dense, making it difficult to grasp the deeper themes. Louis Michael, in contrast, weaves intricate layers of metaphor and allegory into his writing, requiring careful thought and analysis. Yet, once these hidden meanings are uncovered, the richness of their works becomes undeniable.",
        "trHL": "Today I'll talk about William Shakespeare and Louis Michael. **Their contributions have often been overlooked by academics.** Shakespeare was once dismissed as 'too common'; Louis Michael hasn't received the recognition he deserves. What they share: **it is not always easy for the meanings in their works to be identified.** Shakespeare's language is dense; Louis Michael weaves intricate metaphor and allegory.",
        "viHL": "Hôm nay, tôi muốn nói về hai trong số những nhà văn có ảnh hưởng nhất lịch sử: William Shakespeare và Louis Michael. Cả hai đều để lại dấu ấn lâu dài lên văn chương, vậy mà, thú vị thay, đóng góp của họ thường bị giới học thuật xem nhẹ qua nhiều thời kỳ. Shakespeare, tất nhiên, là cái tên quen thuộc, nổi tiếng với những vở kịch và bài sonnet khám phá chiều sâu cảm xúc và trải nghiệm con người. Tuy nhiên, có thời các học giả gạt bỏ tác phẩm của ông là 'quá tầm thường', đánh giá thấp sự phức tạp của chúng. Mặt khác, Louis Michael, người có tác phẩm định hình lại cách kể chuyện hiện đại, vẫn chưa nhận được sự công nhận xứng đáng. Việc ông tập trung vào các vấn đề xã hội, hòa quyện với biểu tượng đầy chất thơ, thường bị giới học thuật đánh giá thấp. Điểm chung của hai nhà văn này là cả hai đều thách thức người đọc nhìn xa hơn bề mặt. Không phải lúc nào cũng dễ nhận ra ý nghĩa trong tác phẩm của họ. Với Shakespeare, ngôn ngữ có thể rậm rạp, khiến khó nắm bắt những chủ đề sâu xa. Trái lại, Louis Michael đan cài những lớp ẩn dụ và ngụ ngôn tinh vi vào tác phẩm, đòi hỏi suy nghĩ và phân tích cẩn thận. Nhưng một khi những ý nghĩa ẩn giấu ấy được hé lộ, sự phong phú trong tác phẩm của họ trở nên không thể chối cãi."
      },
      {
        "num": 17,
        "intro": "Listen to an educational expert talking about sport competition in school.",
        "questions": [
          {
            "q": "What is the expert's opinion about sport competitions?",
            "a": "They can cause harmful effects",
            "opts": [
              {
                "k": "A",
                "t": "They are always good for children"
              },
              {
                "k": "B",
                "t": "They can cause harmful effects"
              },
              {
                "k": "C",
                "t": "They should replace classroom learning"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"competitive sports can have negative effects... constantly comparing one child to another... can be harmful\".<br>• A sai: không phải 'luôn tốt' — có mặt hại khi mang tính cạnh tranh.<br>• C sai: không nói thay thế việc học trên lớp."
          },
          {
            "q": "What is the expert's advice for schools?",
            "a": "Provides them with a balance in their lives",
            "opts": [
              {
                "k": "A",
                "t": "Provides them with a balance in their lives"
              },
              {
                "k": "B",
                "t": "Focus only on winning"
              },
              {
                "k": "C",
                "t": "Remove sports from schools"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"sports... serving as a counterbalance to the academic focus... promote cooperation, physical wellness, and holistic growth\" → mang lại sự cân bằng.<br>• B, C sai: trái ngược — không nên chỉ chú trọng thắng, cũng không bỏ thể thao."
          }
        ],
        "t": "Many people question whether sports are beneficial or harmful to children's development. This is not an easy question to answer. Sports are often understood as inherently competitive, which makes it debatable whether they are good or bad. However, when the competitive element is excluded, sports play a crucial role in children's development. They provide opportunities for socializing and learning essential life skills that are not typically taught in the classroom, such as teamwork, communication, and resilience. On the other hand, competitive sports can have negative effects. By this, I mean that constantly comparing one child to another to determine who is better or worse can be harmful. Many students thrive in neutral, active environments where cooperation is encouraged, rather than in competitive settings. It is extremely important to recognize that sports are essential for children's development, serving as a counterbalance to the academic focus of classrooms. Schools should view sports not as a means of fostering competition, but as a way to promote cooperation, physical wellness, and holistic growth.",
        "trHL": "When the competitive element is excluded, sports play a crucial role — teamwork, communication, resilience. **On the other hand, competitive sports can have negative effects... constantly comparing one child to another can be harmful.** Schools should view sports not as competition but **as a way to promote cooperation, physical wellness, and holistic growth** — a counterbalance to academics.",
        "viHL": "Nhiều người tự hỏi liệu thể thao có lợi hay hại cho sự phát triển của trẻ. Đây không phải câu hỏi dễ trả lời. Thể thao thường được hiểu là mang tính cạnh tranh về bản chất, khiến việc nó tốt hay xấu trở nên tranh cãi. Tuy nhiên, khi loại bỏ yếu tố cạnh tranh, thể thao đóng vai trò then chốt trong sự phát triển của trẻ. Nó tạo cơ hội để giao lưu và học những kỹ năng sống thiết yếu mà lớp học thường không dạy, như làm việc nhóm, giao tiếp và sự kiên cường. Mặt khác, thể thao cạnh tranh có thể gây tác động tiêu cực. Ý tôi là, việc liên tục so sánh đứa trẻ này với đứa khác để xem ai giỏi hơn có thể có hại. Nhiều học sinh phát triển tốt trong môi trường trung tính, năng động nơi sự hợp tác được khuyến khích, hơn là trong bối cảnh cạnh tranh. Cực kỳ quan trọng phải nhận ra rằng thể thao thiết yếu cho sự phát triển của trẻ, như một sự đối trọng với trọng tâm học thuật của lớp học. Nhà trường nên xem thể thao không phải là cách nuôi dưỡng cạnh tranh, mà là cách thúc đẩy hợp tác, sức khỏe thể chất và sự phát triển toàn diện."
      }
    ]
  },
  {
    "num": 7,
    "p1": [
      {
        "n": 1,
        "q": "A woman is talking about her family's weekend. What does the family do most weekends?",
        "opts": [
          {
            "k": "A",
            "t": "Goes for a walk"
          },
          {
            "k": "B",
            "t": "Goes picnic"
          },
          {
            "k": "C",
            "t": "Goes to the beach"
          }
        ],
        "narration": "Hello, everyone! I want to share what my family usually does on weekends. We love spending time together and often go for a walk in the park. It's a nice way to relax and enjoy nature. We like to see the flowers and sometimes have a picnic. However, this weekend is different! My sister is visiting us, and we have planned a small family gathering at home. We will cook a big meal together and play some games. It will be fun to catch up and spend quality time as a family. I'm really looking forward to it!",
        "correct": "A",
        "a": "Goes for a walk",
        "trHL": "We love spending time together and often go for a walk in the park. However, this weekend is different! **My sister is visiting us, and we have planned a small family gathering at home.** We will cook a big meal together.",
        "viHL": "Chào cả nhà! Tôi muốn kể gia đình tôi thường làm gì vào cuối tuần. Chúng tôi thích ở bên nhau và hay đi dạo công viên. Đó là cách hay để thư giãn và tận hưởng thiên nhiên. Chúng tôi thích ngắm hoa và đôi khi ăn picnic. Nhưng cuối tuần này thì khác! **Chị/em gái tôi tới thăm, và chúng tôi đã lên kế hoạch họp mặt gia đình nhỏ tại nhà.** Chúng tôi sẽ cùng nấu một bữa lớn và chơi vài trò. Sẽ vui khi hàn huyên và dành thời gian chất lượng bên nhau. Tôi mong lắm! (câu hỏi hỏi việc THƯỜNG LÀM → đi dạo công viên)"
      },
      {
        "n": 2,
        "q": "A man is talking to a shop assistant. What does the man buy in the shop?",
        "opts": [
          {
            "k": "A",
            "t": "Mugs"
          },
          {
            "k": "B",
            "t": "Candles"
          },
          {
            "k": "C",
            "t": "Clothes"
          }
        ],
        "narration": "Man: Hi there! I need some help buying gifts for my friends. Shop Assistant: Of course! What kind of gifts are you looking for? Man: I'm not sure yet. What do you have? Shop Assistant: How about mugs? We have many colorful designs. Would you like to buy some? Man: They're nice, but I think my friends have enough mugs already. Is there anything else? Shop Assistant: Candles can also be a great choice! We have some lovely scented ones. Man: Hmm, I like them, but I'm looking for something else. Shop Assistant: How about clothes? We have some stylish shirts and sweaters. Man: That sounds good! I think I'll buy some clothes for my friends in the end. Thank you for your help!",
        "correct": "C",
        "a": "Clothes",
        "trHL": "Assistant: How about mugs? Man: My friends have enough mugs. Assistant: Candles? Man: I'm looking for something else. Assistant: How about clothes? **Man: That sounds good! I think I'll buy some clothes for my friends in the end.**",
        "viHL": "Nam: Chào chị! Tôi cần giúp chút để mua quà cho bạn bè. Nhân viên: Vâng! Anh tìm loại quà nào ạ? Nam: Tôi cũng chưa chắc. Chị có gì? Nhân viên: Cốc thì sao? Chúng tôi có nhiều mẫu nhiều màu. Anh muốn mua không? Nam: Đẹp đấy, nhưng bạn tôi chắc đủ cốc rồi. Có gì khác không? Nhân viên: Nến cũng là lựa chọn hay! Chúng tôi có mấy loại nến thơm đáng yêu. Nam: Hừm, tôi cũng thích, nhưng tôi tìm thứ khác. Nhân viên: Vậy quần áo thì sao? Chúng tôi có áo sơ mi và áo len khá phong cách. **Nam: Nghe hay đấy! Cuối cùng chắc tôi sẽ mua quần áo cho bạn.** Cảm ơn chị nhé! (→ quần áo)"
      },
      {
        "n": 3,
        "q": "A man is talking on the phone. What did the man lose?",
        "opts": [
          {
            "k": "A",
            "t": "Jacket"
          },
          {
            "k": "B",
            "t": "Glasses"
          },
          {
            "k": "C",
            "t": "Books"
          }
        ],
        "narration": "Hello! This is Mark. I think I might have lost my glasses when I was at your store earlier today. I remember trying on a jacket, and I may have left them there. They are brown and round. I really need them for reading and driving! I want to come back and check if they are still there. Can you please hold them for me if you find them? Thank you so much for your help! I'll be there in about 20 minutes.",
        "correct": "B",
        "a": "Glasses",
        "trHL": "This is Mark. **I think I might have lost my glasses when I was at your store.** They are brown and round. I really need them for reading and driving!",
        "viHL": "Xin chào! Mark đây. **Tôi nghĩ mình có thể đã làm mất kính khi ở cửa hàng của bạn hồi sáng nay.** Tôi nhớ có thử một cái áo khoác, và có lẽ để quên kính ở đó. Kính màu nâu, gọng tròn. Tôi rất cần nó để đọc và lái xe! Tôi muốn quay lại xem nó còn ở đó không. Nếu tìm thấy, bạn giữ giúp tôi nhé? Cảm ơn bạn nhiều! Khoảng 20 phút nữa tôi tới. (→ kính)"
      },
      {
        "n": 4,
        "q": "Jack is phoning his mom. What does Jack need to buy for his sister?",
        "opts": [
          {
            "k": "A",
            "t": "Chocolates"
          },
          {
            "k": "B",
            "t": "Milk"
          },
          {
            "k": "C",
            "t": "Fruit"
          }
        ],
        "narration": "Hi, Mom! It's Jack. I hope you're doing well! I'm out shopping, and I need to buy some chocolates for my sister's birthday. She loves dark chocolate, so I want to get her some nice ones. By the way, do you need anything while I'm here? I can pick up some milk or fruit if you want. Let me know! I'll talk to you soon!",
        "correct": "A",
        "a": "Chocolates",
        "trHL": "Hi Mom! It's Jack. I'm out shopping, and **I need to buy some chocolates for my sister's birthday. She loves dark chocolate.**",
        "viHL": "Chào mẹ! Jack đây. Mong mẹ khỏe! Con đang đi mua sắm, và **con cần mua ít sô-cô-la cho sinh nhật em gái. Nó thích sô-cô-la đen** nên con muốn chọn loại ngon. À, mẹ có cần gì khi con đang ở đây không? Con mua giúp mẹ sữa hoặc trái cây nếu mẹ muốn. Báo con nhé! Con sẽ gọi lại sau!"
      },
      {
        "n": 5,
        "q": "Lucy is calling her brother. What does the brother have to drink?",
        "opts": [
          {
            "k": "A",
            "t": "Milk"
          },
          {
            "k": "B",
            "t": "Medicine"
          },
          {
            "k": "C",
            "t": "Water"
          }
        ],
        "narration": "Hi, Jake! It's Lucy. I just wanted to check in on you. How are you doing? I know you've been busy with work and school lately. I'm worried that you're not drinking enough water. Staying hydrated is really important, especially when you're working hard! Remember to keep a bottle with you. Anyway, I hope you're taking care of yourself. Let's catch up soon!",
        "correct": "C",
        "a": "Water",
        "trHL": "Hi, Jake! It's Lucy. I know you've been busy. **I'm worried that you're not drinking enough water. Staying hydrated is really important!** Remember to keep a bottle with you.",
        "viHL": "Chào Jake! Lucy đây. Tớ chỉ muốn hỏi thăm cậu. Dạo này khỏe không? Tớ biết cậu bận với công việc và học hành. **Tớ lo cậu không uống đủ nước. Giữ đủ nước rất quan trọng,** nhất là khi cậu làm việc căng! Nhớ mang theo một chai nước nhé. Dù sao, mong cậu tự chăm sóc bản thân. Sớm gặp nhau nhé! (→ nhắc uống nước)"
      },
      {
        "n": 6,
        "q": "Anna is calling her friend. Where will they meet?",
        "opts": [
          {
            "k": "A",
            "t": "At the marketplace"
          },
          {
            "k": "B",
            "t": "At the mall"
          },
          {
            "k": "C",
            "t": "At the park"
          }
        ],
        "narration": "Hi, Mia! It's Anna. I hope you're having a great day! I wanted to see if we are still meeting at the marketplace later. I'm really excited because I want to try that new ice cream shop we talked about. I heard they have some amazing flavors! I'll be there around 3 P.M. Let's also check out the fresh fruits and vegetables. It's always fun to shop together! See you soon!",
        "correct": "A",
        "a": "At the marketplace",
        "trHL": "Hi Mia! It's Anna. **I wanted to see if we are still meeting at the marketplace later.** I want to try that new ice cream shop. I'll be there around 3 P.M.",
        "viHL": "Chào Mia! Anna đây. Mong cậu có một ngày vui! **Tớ muốn hỏi xem lát nữa mình còn gặp nhau ở chợ (marketplace) không.** Tớ háo hức lắm vì muốn thử tiệm kem mới mình từng nói. Nghe bảo có mấy vị tuyệt lắm! Tớ sẽ tới khoảng 3 giờ chiều. Mình cũng ngó qua rau củ trái cây tươi nữa nhé. Đi chợ chung lúc nào cũng vui! Gặp sớm nhé! (→ ở chợ)"
      },
      {
        "n": 7,
        "q": "Listen to an auction man talking about a cabinet. Which part of the cabinet is original?",
        "opts": [
          {
            "k": "A",
            "t": "The drawer"
          },
          {
            "k": "B",
            "t": "The doors"
          },
          {
            "k": "C",
            "t": "The handles"
          }
        ],
        "narration": "Ladies and gentlemen, welcome to today's auction! I have a beautiful cabinet here that I want to show you. This cabinet is made of high-quality wood, and it has a lovely design that will fit in any room. What makes it special is that the drawer is kept original, which adds to its charm and value. You can store your favorite items or use it as a display for your beautiful decorations. Don't miss this chance to own a unique piece of furniture! Let's start the bidding!",
        "correct": "A",
        "a": "The drawer",
        "trHL": "I have a beautiful cabinet to show you, made of high-quality wood. **What makes it special is that the drawer is kept original, which adds to its charm and value.**",
        "viHL": "Kính thưa quý vị, chào mừng đến buổi đấu giá hôm nay! Tôi có một chiếc tủ đẹp muốn giới thiệu. Chiếc tủ này làm từ gỗ chất lượng cao, thiết kế đáng yêu, hợp với mọi căn phòng. **Điều làm nó đặc biệt là ngăn kéo được giữ nguyên bản, làm tăng sức hút và giá trị của nó.** Bạn có thể cất những món yêu thích hoặc dùng nó để trưng bày đồ trang trí. Đừng bỏ lỡ cơ hội sở hữu món đồ nội thất độc đáo này! Bắt đầu đấu giá nào! (→ ngăn kéo)"
      },
      {
        "n": 8,
        "q": "Listen to a voice message. How does Evan feel?",
        "opts": [
          {
            "k": "A",
            "t": "Sick"
          },
          {
            "k": "B",
            "t": "Happy"
          },
          {
            "k": "C",
            "t": "Tired"
          }
        ],
        "narration": "Hi, Evan! This is Mom. I just wanted to leave you a message to check on you. I heard you're not feeling well, and I'm really worried about you. Make sure you're resting and drinking plenty of fluids. Do you need anything? I can bring you some soup or your favorite snacks. Please take care of yourself! I love you and hope you feel better soon. Call me back when you can!",
        "correct": "A",
        "a": "Sick",
        "trHL": "Hi Evan! This is Mom. **I heard you're not feeling well, and I'm really worried about you.** Make sure you're resting and drinking plenty of fluids.",
        "viHL": "Chào Evan! Mẹ đây. Mẹ để lại lời nhắn để hỏi thăm con. **Mẹ nghe con không khỏe, và mẹ rất lo cho con.** Nhớ nghỉ ngơi và uống nhiều nước nhé. Con cần gì không? Mẹ có thể mang cho con ít súp hoặc mấy món con thích. Nhớ giữ gìn sức khỏe nhé! Mẹ yêu con và mong con mau khỏe. Khi nào được thì gọi lại cho mẹ nhé! (→ con bị ốm)"
      },
      {
        "n": 9,
        "q": "Two friends are talking about their trip. What will the weather be like?",
        "opts": [
          {
            "k": "A",
            "t": "Cold and wet"
          },
          {
            "k": "B",
            "t": "Hot and sunny"
          },
          {
            "k": "C",
            "t": "Warm and dry"
          }
        ],
        "narration": "Friend 1: Hey, Sarah! Are you excited about our trip next week? Friend 2: Hi, Mike! Yes, I can't wait! I've been looking forward to it for a long time. Friend 1: Me too! But I heard the weather is going to be cold and wet. We should prepare for that. Friend 2: Oh no! I hope it doesn't rain too much. We need to pack our rain jackets and warm clothes. Friend 1: Definitely! I'll also bring an umbrella just in case. Friend 2: Good idea! Let's plan some fun indoor activities if the weather is bad. Friend 1: Yes! We can visit museums or try some local food. It will still be a great trip!",
        "correct": "A",
        "a": "Cold and wet",
        "trHL": "Friend 2: Are you excited about our trip? Friend 1: Yes! But **I heard the weather is going to be cold and wet. We should prepare for that.**",
        "viHL": "Bạn 1: Này Sarah! Cậu háo hức về chuyến đi tuần tới không? Bạn 2: Chào Mike! Có chứ, tớ nóng lòng lắm! Tớ mong nó lâu rồi. Bạn 1: Tớ cũng vậy! Nhưng **tớ nghe nói thời tiết sẽ lạnh và ẩm ướt. Mình nên chuẩn bị.** Bạn 2: Ôi không! Mong là mưa không nhiều quá. Mình cần mang áo mưa và đồ ấm. Bạn 1: Chắc chắn rồi! Tớ mang thêm cái ô phòng khi cần. Bạn 2: Ý hay! Nếu thời tiết xấu thì mình lên kế hoạch mấy hoạt động trong nhà. Bạn 1: Ừ! Mình có thể thăm bảo tàng hoặc thử đồ ăn địa phương. Vẫn sẽ là chuyến đi tuyệt! (→ lạnh và ẩm ướt)"
      },
      {
        "n": 10,
        "q": "A man is talking about his holiday. How is he going to travel to the city?",
        "opts": [
          {
            "k": "A",
            "t": "by car"
          },
          {
            "k": "B",
            "t": "by train"
          },
          {
            "k": "C",
            "t": "by bus"
          }
        ],
        "narration": "Hello, everyone! I want to share my plans for the holiday. This year, I'm going to travel to the city for a few days. I'm very excited because I love exploring new places. I plan to visit some interesting museums and try different foods at local restaurants. The best part is that I will travel by train, which is fun and also very cheap! I will leave early in the morning to enjoy the day. I can't wait to see all the sights and take lots of pictures! It will be an amazing holiday!",
        "correct": "B",
        "a": "by train",
        "trHL": "This year, I'm going to travel to the city. **The best part is that I will travel by train, which is fun and also very cheap!**",
        "viHL": "Chào cả nhà! Tôi muốn chia sẻ kế hoạch nghỉ lễ. Năm nay tôi sẽ đi tới thành phố vài ngày. Tôi rất háo hức vì thích khám phá nơi mới. Tôi định thăm mấy bảo tàng thú vị và thử món ăn ở các nhà hàng địa phương. **Điều tuyệt nhất là tôi sẽ đi bằng tàu, vừa vui vừa rất rẻ!** Tôi sẽ khởi hành sớm để tận hưởng cả ngày. Tôi nóng lòng ngắm mọi cảnh đẹp và chụp thật nhiều ảnh! Sẽ là kỳ nghỉ tuyệt vời! (→ đi bằng tàu)"
      },
      {
        "n": 11,
        "q": "Listen to a nutrition expert. What time is the best for children to eat fruit?",
        "opts": [
          {
            "k": "A",
            "t": "In the evening"
          },
          {
            "k": "B",
            "t": "In the afternoon"
          },
          {
            "k": "C",
            "t": "In the morning"
          }
        ],
        "narration": "Hello, everyone! I'm here to talk about nutrition and how important it is for our health. Eating fruits is very beneficial, especially for children. Fruits have vitamins and minerals that help kids grow strong and stay healthy. The best time for children to eat fruit is in the morning. This gives them energy for the day ahead. You can add fruit to breakfast, like in a smoothie or with yogurt. It's a delicious and healthy way to start the day! So, let's encourage our kids to eat more fruit in the morning! Thank you!",
        "correct": "C",
        "a": "In the morning",
        "trHL": "Eating fruits is very beneficial for children. **The best time for children to eat fruit is in the morning. This gives them energy for the day ahead.**",
        "viHL": "Chào cả nhà! Tôi ở đây để nói về dinh dưỡng và tầm quan trọng của nó với sức khỏe. Ăn trái cây rất tốt, đặc biệt với trẻ em. Trái cây có vitamin và khoáng chất giúp trẻ lớn khỏe và giữ sức khỏe. **Thời điểm tốt nhất để trẻ ăn trái cây là buổi sáng. Điều này cho trẻ năng lượng cho cả ngày.** Bạn có thể thêm trái cây vào bữa sáng, như trong sinh tố hoặc với sữa chua. Đó là cách ngon và lành mạnh để bắt đầu ngày mới! Vậy nên, hãy khuyến khích trẻ ăn nhiều trái cây vào buổi sáng nhé! Cảm ơn! (→ buổi sáng)"
      },
      {
        "n": 12,
        "q": "Greg is talking about a working day in his life. How does he go to work?",
        "opts": [
          {
            "k": "A",
            "t": "By bus"
          },
          {
            "k": "B",
            "t": "By bike"
          },
          {
            "k": "C",
            "t": "On foot"
          }
        ],
        "narration": "Hi, everyone! I'm Greg, and I want to tell you about a typical working day in my life. I usually wake up early, around 7 A.M. After a quick breakfast, I get ready for work. I like to wear smart clothes because I work in an office. I go by bus every day, which takes about 30 minutes. I enjoy looking out the window and listening to music on my way. When I arrive at the office, I start my day by checking emails and planning my tasks. I have meetings with my team, and we work together on projects.",
        "correct": "A",
        "a": "By bus",
        "trHL": "I'm Greg. I work in an office. **I go by bus every day, which takes about 30 minutes.** I enjoy looking out the window.",
        "viHL": "Chào cả nhà! Tôi là Greg, tôi muốn kể về một ngày làm việc điển hình của mình. Tôi thường dậy sớm, khoảng 7 giờ sáng. Sau bữa sáng nhanh, tôi chuẩn bị đi làm. Tôi thích mặc đồ lịch sự vì làm ở văn phòng. **Tôi đi xe buýt mỗi ngày, mất khoảng 30 phút.** Tôi thích nhìn ra cửa sổ và nghe nhạc trên đường. Tới văn phòng, tôi bắt đầu ngày bằng việc kiểm tra email và lên kế hoạch công việc. Tôi họp với nhóm, và chúng tôi cùng làm dự án. (→ đi buýt)"
      },
      {
        "n": 13,
        "q": "Listen to a tour guide. Where is the office located?",
        "opts": [
          {
            "k": "A",
            "t": "Next to the park"
          },
          {
            "k": "B",
            "t": "Opposite the hotel"
          },
          {
            "k": "C",
            "t": "Above a restaurant"
          }
        ],
        "narration": "Hello, everyone! Welcome to our tour! My name is Sam, and I'm your tour guide today. I'm excited to show you around this beautiful city. We will visit many interesting places, including parks, museums, and local markets. As we walk, I'll share fun facts and stories about each location. If you have any questions, feel free to ask! Now, before we start, I want to let you know that our office is opposite the hotel where you are staying. If you need any help or information during your stay, you can always come to us. Let's begin our adventure and enjoy exploring together!",
        "correct": "B",
        "a": "Opposite the hotel",
        "trHL": "I'm Sam, your tour guide. **I want to let you know that our office is opposite the hotel where you are staying.** You can always come to us.",
        "viHL": "Chào cả đoàn! Chào mừng đến với tour của chúng tôi! Tôi là Sam, hướng dẫn viên của các bạn hôm nay. Tôi rất vui được đưa các bạn tham quan thành phố xinh đẹp này. Chúng ta sẽ ghé nhiều nơi thú vị, gồm công viên, bảo tàng và chợ địa phương. Vừa đi tôi vừa kể những chuyện hay về từng nơi. Có thắc mắc gì cứ hỏi nhé! Trước khi bắt đầu, **tôi muốn báo rằng văn phòng của chúng tôi nằm đối diện khách sạn các bạn đang ở.** Cần giúp đỡ hay thông tin gì trong thời gian ở đây, cứ đến gặp chúng tôi. Bắt đầu hành trình và cùng khám phá nào! (→ đối diện khách sạn)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Journey to work)",
      "intro": "Four people are talking about their journey to work. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "Walk with friends",
          "t": "\"Mornings are actually my favorite time of day. I get to catch up with my friends, laugh about silly things, and just share a moment before the real day starts. We're out there together, moving through the city like it's our own little world. It's funny how just talking and walking can make you forget about everything else. Sometimes, we even take a longer route just to keep the conversation going. By the time we get to work, I'm already in a good mood, ready for whatever comes my way.\"",
          "letter": "A",
          "trHL": "**I get to catch up with my friends,** laugh, and share a moment. Sometimes we even take a longer route just to keep the conversation going.",
          "viHL": "\"Buổi sáng thật ra là thời điểm tôi thích nhất trong ngày. **Tôi được trò chuyện với bạn bè, cười đùa những chuyện vớ vẩn, và chia sẻ một khoảnh khắc trước khi ngày thật sự bắt đầu.** Bọn tôi cùng nhau len lỏi qua thành phố như thể đó là thế giới nhỏ của riêng mình. Buồn cười là chỉ nói chuyện và đi bộ cũng khiến bạn quên hết mọi thứ. Đôi khi bọn tôi còn đi đường vòng để tiếp tục câu chuyện. Đến chỗ làm là tôi đã vui vẻ, sẵn sàng cho mọi thứ.\" (→ đi bộ cùng bạn)"
        },
        {
          "label": "Speaker B",
          "answer": "Go by bus",
          "t": "\"There's something oddly comforting about my mornings. It's like this in-between space where I'm not quite at home, not quite at work. I hop on the bus, find a seat if I'm lucky, and just watch the world go by. You see all kinds of faces, each with their own story, each heading somewhere. It's not glamorous, but it's my little escape—time to listen to my favorite songs or daydream out the window. By the time I step off, I'm ready to face whatever the day throws at me.\"",
          "letter": "B",
          "trHL": "**I hop on the bus, find a seat, and just watch the world go by.** Time to listen to my favorite songs or daydream.",
          "viHL": "\"Buổi sáng của tôi có gì đó dễ chịu lạ. Như một khoảng lưng chừng, chưa hẳn ở nhà, chưa hẳn ở chỗ làm. **Tôi lên xe buýt, may thì tìm được chỗ ngồi, rồi cứ thế ngắm thế giới trôi qua.** Bạn thấy đủ loại gương mặt, mỗi người một câu chuyện, mỗi người đi về một nơi. Không hào nhoáng, nhưng đó là khoảng trốn nhỏ của tôi — thời gian để nghe nhạc yêu thích hay mơ mộng bên cửa sổ. Đến lúc bước xuống, tôi đã sẵn sàng đối mặt mọi thứ trong ngày.\" (→ đi buýt)"
        },
        {
          "label": "Speaker C",
          "answer": "Walk alone",
          "t": "\"Mornings are quiet, and that's how I like it. It's just me, the fresh air, and the city slowly waking up. I take my time, choosing the paths that are less crowded. I guess you could say it's my way of getting ready for the day. There's no rush, just the steady rhythm of my own footsteps. It's my chance to breathe, to think, to just be by myself. By the time I reach work, I feel like I've had a small adventure all my own.\"",
          "letter": "C",
          "trHL": "**It's just me, the fresh air, and the city slowly waking up.** There's no rush, just the steady rhythm of my own footsteps.",
          "viHL": "\"Buổi sáng yên tĩnh, và tôi thích thế. **Chỉ có tôi, không khí trong lành, và thành phố đang chầm chậm thức giấc.** Tôi thong thả, chọn những lối ít đông người. Có thể nói đó là cách tôi chuẩn bị cho ngày mới. Chẳng vội vàng, chỉ có nhịp bước chân đều đặn của riêng mình. Đó là dịp để tôi thở, suy nghĩ, và ở một mình. Đến chỗ làm, tôi thấy như mình vừa có một cuộc phiêu lưu nhỏ của riêng mình.\" (→ đi bộ một mình)"
        },
        {
          "label": "Speaker D",
          "answer": "Drive car",
          "t": "\"Every morning, it's just me, my car, and the open road. There's a kind of freedom in it, you know? I get to decide my route, crank up my favorite tunes, and just go. Traffic can be a pain, sure, but it's worth it for those moments when it's just me and my thoughts. I like having that bit of control, especially before a busy day. Sometimes, I even take the scenic route, just to stretch out the time a bit. By the time I park, I'm in my zone, ready to take on whatever comes next.\"",
          "letter": "D",
          "trHL": "**Every morning, it's just me, my car, and the open road.** I get to decide my route and crank up my favorite tunes.",
          "viHL": "\"Mỗi sáng, chỉ có tôi, chiếc xe và con đường rộng mở. **Có một kiểu tự do trong đó, bạn biết không? Tôi tự quyết lộ trình, bật nhạc yêu thích lên và cứ thế đi.** Kẹt xe thì phiền thật, nhưng đáng, vì những lúc chỉ có tôi và suy nghĩ của mình. Tôi thích cảm giác kiểm soát đó, nhất là trước một ngày bận rộn. Đôi khi tôi còn đi đường vòng ngắm cảnh, kéo dài thời gian chút. Đến lúc đỗ xe, tôi đã vào 'guồng', sẵn sàng cho mọi thứ tiếp theo.\" (→ lái xe)"
        }
      ],
      "qnum": 14,
      "pool": [
        "Walk with friends",
        "Go by bus",
        "Walk alone",
        "Drive car"
      ]
    },
    "p3": {
      "intro": "A man and a woman are talking about urban farming. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "Living space is more important than farming space",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"Cities are already overcrowded. There isn't enough space for housing, let alone farming\" → ưu tiên chỗ ở hơn chỗ trồng trọt. Nữ ủng hộ nông nghiệp đô thị → chỉ Nam."
        },
        {
          "text": "Farming space is appealing",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói không gian trồng trọt \"could be both beneficial and visually attractive, like turning them into green spaces or local parks\" → hấp dẫn. Nam hoài nghi → chỉ Nữ."
        },
        {
          "text": "Farming space will benefit the urban economy",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"balance ecological and economic needs\" và \"saves on transportation costs, uses resources more efficiently\" → có lợi cho kinh tế đô thị. Nam không nêu ý này → chỉ Nữ."
        },
        {
          "text": "Farming space is in need of more food",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Cả hai đều thừa nhận thực phẩm là vấn đề then chốt: Nữ nói \"food has become a critical issue\", Nam nói \"this is mostly about food\" và đồng ý cần thay đổi → Both."
        }
      ],
      "transcript": "Statement | Answer Woman: Hey Carlos, have you read the article about urban farming? Man: Urban farming? What exactly is it? Woman: Well, it's about growing food in urban areas, like on rooftops or unused spaces, to help address food supply issues in cities. Man: You mean farming in cities? How could that even work? Cities are already overcrowded. There isn't enough space for housing, let alone farming. Urban farming will take up land that could be used for accommodation. Woman: I think it makes sense. More people from rural areas are moving to cities, and food has become a critical issue. It's vital that we adapt over time. Man: That's exactly my point. Where are all these people supposed to live? Woman: You don't have to take \"urban farming\" literally. It's not about large-scale farming right away. Small changes are necessary. Over time, we need to find ways to balance ecological and economic needs. Man: Sure, I support green initiatives, but they need to be practical. How can this approach actually work? Woman: Unused spaces that are too small for housing can be converted into farming areas. If done right, this could be both beneficial and visually attractive, like turning them into green spaces or local parks. Man: I still think this could have negative effects, especially on rural areas where traditional farmers might lose their jobs if urban farming takes over. Woman: You should think of it as a supplement, not a replacement. For rural areas, producing vegetables closer to where they're consumed can actually be beneficial. It saves on transportation costs and uses resources more efficiently. Man: But this is mostly about food, right? I don't think urban farming can solve the problem of scarcity. Cities just can't realistically support large-scale farming. Rural farming is still a more practical option. Woman: That's true, and I agree. But changes need to happen. Sooner or later, urban farming will become a key trend for the future.",
      "qnum": 15,
      "trHL": "Woman: It's about growing food in urban areas to help food supply. **Man: Cities are already overcrowded. There isn't enough space for housing, let alone farming.** Woman: More people are moving to cities, and **food has become a critical issue.** Man: Where are these people supposed to live? Woman: Unused spaces too small for housing can be converted into farming — **this could be both beneficial and visually attractive, like green spaces or local parks.** Woman: **Producing vegetables closer to where they're consumed saves transportation costs and uses resources more efficiently.** Man: **This is mostly about food** — cities can't support large-scale farming. Woman: But changes need to happen.",
      "viHL": "Nữ: Này Carlos, cậu đọc bài về nông nghiệp đô thị chưa? Nam: Nông nghiệp đô thị? Chính xác là gì vậy? Nữ: À, là trồng thực phẩm ở khu đô thị, như trên mái nhà hay khoảng không gian bỏ trống, để giúp giải quyết vấn đề nguồn cung thực phẩm ở thành phố. Nam: Ý cậu là làm nông trong thành phố? Sao mà được? Thành phố đã quá đông rồi. Không đủ chỗ để ở, nói gì đến làm nông. Nông nghiệp đô thị sẽ chiếm đất lẽ ra dùng để ở. Nữ: Tớ nghĩ nó hợp lý. Ngày càng nhiều người từ nông thôn chuyển ra thành phố, và thực phẩm đã thành vấn đề nghiêm trọng. Việc ta thích nghi theo thời gian là thiết yếu. Nam: Đó chính là ý tớ. Vậy ngần ấy người ở đâu? Nữ: Cậu không cần hiểu 'nông nghiệp đô thị' theo nghĩa đen. Không phải làm nông quy mô lớn ngay lập tức. Những thay đổi nhỏ là cần thiết. Theo thời gian, ta cần tìm cách cân bằng nhu cầu sinh thái và kinh tế. Nam: Ừ, tớ ủng hộ các sáng kiến xanh, nhưng chúng phải thực tế. Cách này thật sự vận hành thế nào? Nữ: Những khoảng đất trống quá nhỏ để xây nhà có thể chuyển thành khu trồng trọt. Nếu làm đúng, việc này vừa có lợi vừa đẹp mắt, như biến chúng thành không gian xanh hay công viên. Nam: Tớ vẫn nghĩ điều này có thể gây tác động tiêu cực, nhất là ở nông thôn nơi nông dân truyền thống có thể mất việc nếu nông nghiệp đô thị lấn át. Nữ: Cậu nên coi nó là sự bổ sung, không phải thay thế. Với nông thôn, sản xuất rau gần nơi tiêu thụ thật ra có lợi. Nó tiết kiệm chi phí vận chuyển và dùng tài nguyên hiệu quả hơn. Nam: Nhưng chuyện này chủ yếu về thực phẩm mà, đúng không? Tớ không nghĩ nông nghiệp đô thị giải quyết được vấn đề khan hiếm. Thành phố không thể thực sự đáp ứng nông nghiệp quy mô lớn. Nông nghiệp nông thôn vẫn thực tế hơn. Nữ: Đúng vậy, tớ đồng ý. Nhưng thay đổi cần phải xảy ra. Sớm muộn gì, nông nghiệp đô thị cũng sẽ thành xu hướng chủ đạo của tương lai."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a critic talking about a newly broadcasted TV series.",
        "questions": [
          {
            "q": "What happened to the TV series?",
            "a": "It caught the audience's attention from the start",
            "opts": [
              {
                "k": "A",
                "t": "It caught the audience's attention from the start"
              },
              {
                "k": "B",
                "t": "It was cancelled early"
              },
              {
                "k": "C",
                "t": "It received mixed reviews"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"it caught the audience's attention from the start... filled with suspense\".<br>• B, C sai: không bị hủy, không nói review trái chiều."
          },
          {
            "q": "According to the expert, what is the series' potential?",
            "a": "Series are damaged by overexposure",
            "opts": [
              {
                "k": "A",
                "t": "It could lose viewers over time"
              },
              {
                "k": "B",
                "t": "It reached new customers for the network"
              },
              {
                "k": "C",
                "t": "Series are damaged by overexposure"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"helped its network reach new customers... expand a network's reach and boost subscriptions\" → tiềm năng mở rộng khách hàng.<br>• A, C sai: không nói mất khán giả hay bị hại vì lộ diện quá nhiều."
          }
        ],
        "t": "A famous TV series called Mystery City was recently broadcasted, and it caught the audience's attention from the start. The first episode was filled with suspense and surprising twists that left viewers eager for more. The engaging storyline and strong characters made it easy for people to connect with the show, which quickly became a topic of conversation. Social media buzzed with reactions and theories, making it a true phenomenon. Beyond just entertaining, Mystery City has also helped its network reach new customers. The show attracted a diverse audience, including younger viewers who might not have watched traditional TV before. This is important for marketing because it shows how a single series can expand a network's reach and boost subscriptions. With clever promotions and partnerships, the series brought in new fans who may now explore other shows on the platform. Overall, Mystery City is not just a popular series; it's a powerful tool for building a community around a brand. The combination of captivating storytelling and strategic marketing has made it a success that other networks will likely try to replicate. As the series continues, it will be interesting to see how it evolves and what new customers it brings in!",
        "trHL": "Mystery City was recently broadcasted, and **it caught the audience's attention from the start.** Beyond entertaining, **Mystery City has also helped its network reach new customers,** attracting a diverse audience including younger viewers — showing how a single series can expand a network's reach and boost subscriptions.",
        "viHL": "Một loạt phim truyền hình nổi tiếng tên Mystery City vừa được phát sóng, và nó thu hút sự chú ý của khán giả ngay từ đầu. Tập đầu đầy hồi hộp và những bước ngoặt bất ngờ khiến người xem muốn xem thêm. Cốt truyện cuốn hút và dàn nhân vật mạnh mẽ khiến người ta dễ đồng cảm với phim, và nó nhanh chóng thành đề tài bàn tán. Mạng xã hội xôn xao những phản ứng và giả thuyết, biến nó thành một hiện tượng thực sự. Không chỉ giải trí, Mystery City còn giúp kênh của nó tiếp cận khách hàng mới. Phim thu hút khán giả đa dạng, gồm cả người xem trẻ có thể trước đây chưa từng xem TV truyền thống. Điều này quan trọng với tiếp thị vì cho thấy một loạt phim có thể mở rộng phạm vi tiếp cận của kênh và tăng lượng đăng ký. Với những chiến dịch quảng bá và hợp tác khéo léo, loạt phim mang về những fan mới, những người giờ có thể khám phá các chương trình khác trên nền tảng. Nhìn chung, Mystery City không chỉ là một loạt phim ăn khách; nó là công cụ mạnh mẽ để xây dựng cộng đồng quanh một thương hiệu. Sự kết hợp giữa cách kể chuyện cuốn hút và tiếp thị chiến lược đã biến nó thành thành công mà các kênh khác chắc sẽ cố sao chép. Khi loạt phim tiếp diễn, sẽ thú vị khi xem nó phát triển ra sao và mang về những khách hàng mới nào!"
      },
      {
        "num": 17,
        "intro": "Listen to an advertising expert talking about the advertising industry.",
        "questions": [
          {
            "q": "What does the expert say about advertising?",
            "a": "It helps to reach new customers",
            "opts": [
              {
                "k": "A",
                "t": "It helps to reach new customers"
              },
              {
                "k": "B",
                "t": "It ruins every match"
              },
              {
                "k": "C",
                "t": "It should be banned in sports"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"advertising strategies help brands expand their customer base to other countries\".<br>• B, C sai: không nói phá mọi trận hay nên cấm."
          },
          {
            "q": "In what way can advertising affect sports?",
            "a": "They are not always good for sport fans",
            "opts": [
              {
                "k": "A",
                "t": "They are not always good for sport fans"
              },
              {
                "k": "B",
                "t": "They lower ticket prices"
              },
              {
                "k": "C",
                "t": "They improve the players"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"not all commercial advertising activities are beneficial for sports fans... interruptions or overly commercialized content\".<br>• B, C sai: không nhắc giá vé hay cầu thủ."
          }
        ],
        "t": "The once-every-four-years Champion League is back this year, and it's creating a wave of excitement among sports fans. This year promises to be more thrilling than ever, especially with a rising star defeating one of the top three teams from last year to advance to the knockout stage. As interest grows among sports fans, advertising plays a crucial role in maintaining the game's popularity. Innovative advertising strategies help brands expand their customer base to other countries, increasing their global reach. However, not all commercial advertising activities are beneficial for sports fans. While advertisements may boost the game's visibility and attract new audiences, they can sometimes detract from the viewing experience, with interruptions or overly commercialized content. It's important to strike a balance between promoting the sport and maintaining its integrity for true fans.",
        "trHL": "The Champion League is back. As interest grows, **innovative advertising strategies help brands expand their customer base to other countries.** However, **not all commercial advertising activities are beneficial for sports fans** — interruptions or overly commercialized content can detract from the experience.",
        "viHL": "Giải Champion League bốn năm một lần lại trở lại năm nay, tạo nên làn sóng phấn khích trong giới hâm mộ thể thao. Năm nay hứa hẹn gay cấn hơn bao giờ hết, nhất là khi một ngôi sao đang lên đánh bại một trong ba đội mạnh nhất năm ngoái để vào vòng loại trực tiếp. Khi sự quan tâm của người hâm mộ tăng lên, quảng cáo đóng vai trò then chốt trong việc duy trì sức hút của giải. Những chiến lược quảng cáo sáng tạo giúp các thương hiệu mở rộng tệp khách hàng ra nước khác, tăng độ phủ toàn cầu. Tuy nhiên, không phải mọi hoạt động quảng cáo thương mại đều có lợi cho người hâm mộ. Dù quảng cáo có thể tăng độ nhận diện của giải và thu hút khán giả mới, đôi khi chúng làm giảm trải nghiệm xem, với những lần gián đoạn hoặc nội dung quá thương mại. Điều quan trọng là cân bằng giữa quảng bá môn thể thao và giữ gìn sự trọn vẹn của nó cho những fan chân chính."
      }
    ]
  },
  {
    "num": 8,
    "p1": [
      {
        "n": 1,
        "q": "Listen to the announcement. When does the train leave?",
        "opts": [
          {
            "k": "A",
            "t": "At 9:15"
          },
          {
            "k": "B",
            "t": "At 9.30"
          },
          {
            "k": "C",
            "t": "At 9.45"
          }
        ],
        "narration": "Woman: Good morning, everyone. This is an important announcement about a change in the train schedule. The train to London will now leave at 9:15, not 9:30 as planned. Please listen carefully to this information. If you are taking this train, please go to Platform 3 now. Thank you for your attention, and have a good day.",
        "correct": "A",
        "a": "At 9:15",
        "trHL": "Important announcement about a change in the train schedule. **The train to London will now leave at 9:15, not 9:30 as planned.** Please go to Platform 3 now.",
        "viHL": "Nữ: Chào buổi sáng cả nhà. Đây là thông báo quan trọng về thay đổi lịch tàu. **Tàu đi London giờ sẽ khởi hành lúc 9:15, không phải 9:30 như dự kiến.** Vui lòng lắng nghe kỹ thông tin này. Nếu quý khách đi chuyến này, vui lòng ra Sân ga 3 ngay bây giờ. Cảm ơn quý khách đã chú ý, chúc một ngày tốt lành. (→ 9:15)"
      },
      {
        "n": 2,
        "q": "Listening to a tour guide talking about Rock city. How old is the city?",
        "opts": [
          {
            "k": "A",
            "t": "2500 years"
          },
          {
            "k": "B",
            "t": "1500 years"
          },
          {
            "k": "C",
            "t": "3500 years"
          }
        ],
        "narration": "Welcome to Rock City, everyone! I'm excited to show you around this amazing place. Rock City has a very long and interesting history. People first started living here about 1500 years ago. Can you believe how old that is? It's older than many famous cities in the world! The city got its name because of all the big rocks you can see around us. Over time, people built houses and roads between these rocks. Today, we can still see many old buildings from long ago.",
        "correct": "B",
        "a": "1500 years",
        "trHL": "Welcome to Rock City! **People first started living here about 1500 years ago.** The city got its name because of all the big rocks.",
        "viHL": "Chào mừng đến Rock City! Tôi rất vui được đưa các bạn tham quan nơi tuyệt vời này. Rock City có lịch sử rất lâu đời và thú vị. **Người ta bắt đầu sinh sống ở đây khoảng 1500 năm trước.** Bạn tin nổi nó cổ đến vậy không? Còn xưa hơn nhiều thành phố nổi tiếng trên thế giới! Thành phố có tên này vì những tảng đá lớn quanh ta. Theo thời gian, người ta xây nhà và đường giữa các tảng đá. Ngày nay ta vẫn thấy nhiều công trình cổ từ xa xưa. (→ 1500 năm)"
      },
      {
        "n": 3,
        "q": "Listening to Sarah leaving a message for her friend. When does she want to meet?",
        "opts": [
          {
            "k": "A",
            "t": "Two o'clock"
          },
          {
            "k": "B",
            "t": "Three o'clock"
          },
          {
            "k": "C",
            "t": "One o'clock"
          }
        ],
        "narration": "Girl: Hi John, this is Sarah calling. I'm leaving you a message about our meeting today. I know we said we'd meet at two, but something's come up. Can we change the time to three o'clock instead? I'll be at the usual coffee shop at three. Please call me back if this doesn't work for you.",
        "correct": "B",
        "a": "Three o'clock",
        "trHL": "Hi John, this is Sarah. I know we said we'd meet at two, but something's come up. **Can we change the time to three o'clock instead?**",
        "viHL": "Nữ: Chào John, Sarah gọi đây. Tớ để lại lời nhắn về cuộc gặp hôm nay. Tớ biết mình đã hẹn 2 giờ, nhưng có việc phát sinh. **Đổi sang 3 giờ được không?** Tớ sẽ ở quán cà phê quen lúc 3 giờ. Nếu không tiện thì gọi lại cho tớ nhé. (→ 3 giờ)"
      },
      {
        "n": 4,
        "q": "Listen to a woman talking about what she has just bought. What is the dress she wears like?",
        "opts": [
          {
            "k": "A",
            "t": "black and white"
          },
          {
            "k": "B",
            "t": "long and white"
          },
          {
            "k": "C",
            "t": "long and red"
          }
        ],
        "narration": "Girl: I want to tell you about something special I just bought. It's a beautiful dress. The dress is long and red, just like a sunset! I feel so happy when I wear it. The fabric is soft, and it flows nicely when I walk. I can wear it to a party or a nice dinner. I love my new dress!",
        "correct": "C",
        "a": "long and red",
        "trHL": "I want to tell you about a beautiful dress I bought. **The dress is long and red, just like a sunset!**",
        "viHL": "Nữ: Tớ muốn khoe một thứ đặc biệt tớ vừa mua. Là một chiếc váy đẹp. **Chiếc váy dài và màu đỏ, y như ánh hoàng hôn!** Mặc vào tớ thấy vui lắm. Vải mềm, và tha thướt khi tớ bước đi. Tớ có thể mặc đi tiệc hoặc đi ăn tối sang trọng. Tớ mê chiếc váy mới này! (→ dài và đỏ)"
      },
      {
        "n": 5,
        "q": "A man is seeking advice on future career. What is he going to do?",
        "opts": [
          {
            "k": "A",
            "t": "To work in business"
          },
          {
            "k": "B",
            "t": "To become a teacher"
          },
          {
            "k": "C",
            "t": "To study at college"
          }
        ],
        "narration": "Woman: Welcome, how may I help you? Man: Yes, I would like to have some advice for my future job. I majored in Mathematics. Is there anything that I could do? Woman: Well there are a variety of career paths you can take, let's say becoming a teacher, a businessman, or continue to study higher to become a researcher. Man: I have a friend who also majors in Mathematics and he is now a businessman with his own company. I guess that would be my choice then. I am not suitable to become a teacher since I think I am a bit impatient.",
        "correct": "A",
        "a": "To work in business",
        "trHL": "Man: I majored in Mathematics. Woman: You could be a teacher, a businessman, or a researcher. Man: I have a friend who is a businessman... **I guess that would be my choice then.** I am not suitable to become a teacher.",
        "viHL": "Nữ: Chào anh, tôi giúp gì được ạ? Nam: Vâng, tôi muốn xin lời khuyên về công việc tương lai. Tôi học chuyên ngành Toán. Có nghề nào tôi có thể làm không? Nữ: À, có nhiều hướng đi, ví dụ làm giáo viên, doanh nhân, hoặc học lên cao thành nhà nghiên cứu. Nam: Tôi có người bạn cũng học Toán, giờ là doanh nhân có công ty riêng. **Vậy chắc tôi chọn hướng đó.** Tôi không hợp làm giáo viên vì tôi hơi thiếu kiên nhẫn. (→ làm kinh doanh)"
      },
      {
        "n": 6,
        "q": "Listen to Anna talk about her old manager, George. What did Anna say about George?",
        "opts": [
          {
            "k": "A",
            "t": "he didn't like her"
          },
          {
            "k": "B",
            "t": "he taught her a lot"
          },
          {
            "k": "C",
            "t": "he was very strict"
          }
        ],
        "narration": "Woman: You know, I want to talk about my old manager, George. He was a very smart man, and he taught me a lot about work. I remember the first time I joined the team; he showed me how to do my job well. George was not very strict, but he had high expectations. I learned to be better because of him. Overall, I am thankful for his guidance and support during my early days.",
        "correct": "B",
        "a": "he taught her a lot",
        "trHL": "I want to talk about my old manager, George. He was a smart man, and **he taught me a lot about work.** I learned to be better because of him.",
        "viHL": "Nữ: Này, tôi muốn kể về sếp cũ của tôi, George. Ông ấy rất thông minh, và **ông ấy dạy tôi rất nhiều về công việc.** Tôi nhớ lần đầu vào nhóm, ông chỉ tôi cách làm việc cho tốt. George không quá nghiêm khắc, nhưng ông đặt kỳ vọng cao. Nhờ ông tôi tiến bộ hơn. Nhìn chung, tôi biết ơn sự dìu dắt và hỗ trợ của ông trong những ngày đầu. (→ ông dạy cô ấy nhiều)"
      },
      {
        "n": 7,
        "q": "Listen to Sarah talking about her hobby. What does she do in her free time?",
        "opts": [
          {
            "k": "A",
            "t": "Read books and paint"
          },
          {
            "k": "B",
            "t": "Watch movies and go shopping"
          },
          {
            "k": "C",
            "t": "go to the theater and play sports"
          }
        ],
        "narration": "Woman: In my free time, I love to go to the theater. There is something magical about watching a live performance. It makes me feel alive and happy. I also enjoy playing sports with my friends. We have so much fun together, whether it's soccer or basketball. These activities help me relax and make my days brighter.",
        "correct": "C",
        "a": "go to the theater and play sports",
        "trHL": "In my free time, **I love to go to the theater.** I also enjoy playing sports with my friends, whether it's soccer or basketball.",
        "viHL": "Nữ: Lúc rảnh, **tôi thích đến nhà hát/rạp.** Xem một buổi biểu diễn trực tiếp có gì đó thật kỳ diệu. Nó khiến tôi thấy tràn đầy sức sống và vui vẻ. Tôi cũng thích chơi thể thao với bạn bè. Chúng tôi vui lắm, dù là bóng đá hay bóng rổ. Những hoạt động này giúp tôi thư giãn và làm ngày của tôi tươi sáng hơn. (→ đến nhà hát và chơi thể thao)"
      },
      {
        "n": 8,
        "q": "Linda is talking about what she likes to eat. What does she have for lunch?",
        "opts": [
          {
            "k": "A",
            "t": "Tea"
          },
          {
            "k": "B",
            "t": "Coffee"
          },
          {
            "k": "C",
            "t": "Juice"
          }
        ],
        "narration": "Woman: When it comes to lunch, I have a simple pleasure: I really enjoy a warm cup of tea. It's my favorite drink to have while I eat. I find it calming, and it makes my meal feel special. Sometimes people ask me why I don't choose coffee or juice, but for me, tea is just perfect. It warms my heart and gives me a moment to relax.",
        "correct": "A",
        "a": "Tea",
        "trHL": "When it comes to lunch, I have a simple pleasure: **I really enjoy a warm cup of tea.** People ask why not coffee or juice, but for me, tea is perfect.",
        "viHL": "Nữ: Nói đến bữa trưa, tôi có một niềm vui giản dị: **tôi rất thích một tách trà ấm.** Đó là thức uống tôi thích nhất khi ăn. Tôi thấy nó khiến tâm trạng dịu lại và làm bữa ăn đặc biệt hơn. Đôi khi người ta hỏi sao tôi không chọn cà phê hay nước ép, nhưng với tôi trà là hoàn hảo. Nó sưởi ấm lòng tôi và cho tôi một khoảnh khắc thư giãn. (→ trà)"
      },
      {
        "n": 9,
        "q": "A woman is talking about her holiday plan. Where is she going on holidays?",
        "opts": [
          {
            "k": "A",
            "t": "the cave"
          },
          {
            "k": "B",
            "t": "the beach"
          },
          {
            "k": "C",
            "t": "the mountains"
          }
        ],
        "narration": "Woman: I'm so excited about my upcoming holiday! I've been thinking about where to go for a long time. Some of my friends suggested going to a nice beach. Others talked about exploring interesting caves. But I've made up my mind - I'm going to the mountains! The mountains are so beautiful with their green forests. I can't wait to breathe the fresh air up there. They are perfect for relaxing and enjoying nature.",
        "correct": "C",
        "a": "the mountains",
        "trHL": "Some friends suggested a beach. Others talked about caves. **But I've made up my mind - I'm going to the mountains!**",
        "viHL": "Nữ: Tôi rất háo hức về kỳ nghỉ sắp tới! Tôi đã nghĩ đi đâu suốt một thời gian dài. Vài người bạn gợi ý một bãi biển đẹp. Người khác nói về khám phá hang động thú vị. **Nhưng tôi đã quyết rồi — tôi sẽ đi núi!** Núi non thật đẹp với những cánh rừng xanh. Tôi nóng lòng hít thở không khí trong lành trên đó. Núi rất hợp để thư giãn và tận hưởng thiên nhiên. (→ núi)"
      },
      {
        "n": 10,
        "q": "A man is talking about the environment of the countryside. What is the main cause of poor air quality?",
        "opts": [
          {
            "k": "A",
            "t": "Smokes from factories"
          },
          {
            "k": "B",
            "t": "Vehicles on the roads"
          },
          {
            "k": "C",
            "t": "Fires in the countryside"
          }
        ],
        "narration": "I really like living in the countryside. There are many green fields, tall trees, and small rivers. The air usually smells fresh and clean. But sometimes, the air becomes dirty and hard to breathe. Many people think cars on the roads make the air bad. Others say the smoke from big factories is the problem. These things can make the air dirty, but in the countryside, there's a bigger issue. Farmers often start fires to clean their fields. They burn old plants and grass. These fires make a lot of smoke that goes into the air. It's sad because the smoke can hurt animals and make people sick. We need to find better ways to clean fields without using fire.",
        "correct": "C",
        "a": "Fires in the countryside",
        "trHL": "Many think cars make the air bad. Others say factory smoke. But in the countryside, there's a bigger issue: **Farmers often start fires to clean their fields... These fires make a lot of smoke.**",
        "viHL": "Tôi rất thích sống ở nông thôn. Có nhiều cánh đồng xanh, cây cao và những dòng sông nhỏ. Không khí thường trong lành, thơm mát. Nhưng đôi khi không khí trở nên ô nhiễm và khó thở. Nhiều người nghĩ xe cộ trên đường làm bẩn không khí. Người khác nói khói từ nhà máy lớn mới là vấn đề. Những thứ đó có thể làm bẩn không khí, nhưng ở nông thôn có một vấn đề lớn hơn. **Nông dân thường đốt lửa để dọn ruộng... Những đám cháy này tạo ra rất nhiều khói** bay vào không khí. Buồn là khói có thể hại động vật và làm người ta bệnh. Ta cần tìm cách dọn ruộng tốt hơn mà không dùng lửa. (→ đốt lửa ở nông thôn)"
      },
      {
        "n": 11,
        "q": "A man is calling his friend to meet for coffee. Where is the coffee shop located?",
        "opts": [
          {
            "k": "A",
            "t": "opposite the gift shop"
          },
          {
            "k": "B",
            "t": "next to the gift shop"
          },
          {
            "k": "C",
            "t": "behind the gift shop"
          }
        ],
        "narration": "Man: Hey, are you free for coffee later? I found a great new place in town. It's not hard to find at all. You know the big gift shop on Main Street? Well, the coffee shop is right across from it. Just look for the gift shop, then cross the street. You'll see the coffee shop right there, opposite the gift shop. They have amazing pastries too. Let's meet there at 3 PM, okay?",
        "correct": "A",
        "a": "opposite the gift shop",
        "trHL": "You know the big gift shop on Main Street? The coffee shop is right across from it. **You'll see the coffee shop right there, opposite the gift shop.**",
        "viHL": "Nam: Này, lát nữa cậu rảnh đi cà phê không? Tớ tìm được một quán mới hay lắm trong phố. Dễ tìm cực kỳ. Cậu biết cửa hàng quà lớn trên phố Main chứ? Quán cà phê ngay đối diện nó. Cứ nhắm cửa hàng quà, rồi băng qua đường. **Cậu sẽ thấy quán cà phê ngay đó, đối diện cửa hàng quà.** Quán còn có bánh ngọt tuyệt lắm. Mình gặp ở đó lúc 3 giờ chiều nhé? (→ đối diện cửa hàng quà)"
      },
      {
        "n": 12,
        "q": "Two colleagues talk about meeting. When do they want to meet?",
        "opts": [
          {
            "k": "A",
            "t": "On Tuesday"
          },
          {
            "k": "B",
            "t": "On Sunday"
          },
          {
            "k": "C",
            "t": "On Saturday"
          }
        ],
        "narration": "Woman: Hey there! I've been thinking we should get together soon to discuss our upcoming project. I know weekends are usually good for meetings, but this time they're a bit tricky. Saturday is out because I've got a family event all day. And Sunday? Well, I usually use that day to catch up on rest and prepare for the week ahead. So, I was wondering if we could meet on Tuesday instead, it works really well for me. What do you think about that?",
        "correct": "A",
        "a": "On Tuesday",
        "trHL": "Saturday is out because I've got a family event. Sunday I use to rest. **So, I was wondering if we could meet on Tuesday instead, it works really well for me.**",
        "viHL": "Nữ: Này cậu! Tớ nghĩ mình nên gặp nhau sớm để bàn về dự án sắp tới. Tớ biết cuối tuần thường tiện họp, nhưng lần này hơi khó. Thứ Bảy thì không được vì tớ có việc gia đình cả ngày. Còn Chủ Nhật? Ừ thì tớ hay dùng ngày đó để nghỉ ngơi và chuẩn bị cho tuần mới. **Nên tớ đang nghĩ hay mình gặp vào Thứ Ba, ngày đó rất tiện cho tớ.** Cậu thấy sao? (→ Thứ Ba)"
      },
      {
        "n": 13,
        "q": "A man is calling his teacher to meet for the assignment. When is the meeting?",
        "opts": [
          {
            "k": "A",
            "t": "On Thursday afternoon"
          },
          {
            "k": "B",
            "t": "On Tuesday morning"
          },
          {
            "k": "C",
            "t": "On Thursday morning"
          }
        ],
        "narration": "Man: Hi Professor Smith, this is John calling about our meeting for the assignment. I wanted to confirm our appointment time. I know we discussed a few options earlier. At first, I thought we agreed on Tuesday morning, but then I remembered that doesn't work with your schedule. Then I considered Thursday afternoon, but I have another class then. So, I'm pretty sure we settled on Thursday morning at 10 AM in your office. That's what I have written down. I'll bring my draft and notes for the project. If I've got the day or time wrong, or if you need me to bring anything else, please let me know. Looking forward to discussing the assignment with you. Have a great day!",
        "correct": "C",
        "a": "On Thursday morning",
        "trHL": "At first, I thought Tuesday morning, but that doesn't work for you. Then Thursday afternoon, but I have a class. **So, I'm pretty sure we settled on Thursday morning at 10 AM in your office.**",
        "viHL": "Nam: Chào Giáo sư Smith, John gọi về buổi gặp cho bài tập. Em muốn xác nhận giờ hẹn. Em biết mình đã bàn vài phương án. Ban đầu em tưởng mình chốt sáng Thứ Ba, nhưng rồi em nhớ ra ngày đó thầy bận. Rồi em tính chiều Thứ Năm, nhưng lúc đó em có lớp khác. **Nên em khá chắc mình đã chốt sáng Thứ Năm lúc 10 giờ tại văn phòng thầy.** Đó là điều em ghi lại. Em sẽ mang bản nháp và ghi chú cho dự án. Nếu em nhầm ngày hay giờ, hoặc thầy cần em mang thêm gì, xin báo em nhé. Mong được trao đổi về bài tập với thầy. Chúc thầy một ngày tốt lành! (→ sáng Thứ Năm)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Reason for shopping online)",
      "intro": "Four people are talking about why they shop online. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "products are delivered",
          "t": "You know what I love about online shopping? The fact that I don't even need to leave my house. I can be sitting in my pajamas, sipping coffee, and boom—whatever I want is on its way. It's like magic, or, well, just modern convenience. No more carrying heavy bags or struggling with parking. The delivery driver brings it right to my doorstep, and all I have to do is click a button. Sometimes, I even forget I ordered something, and it's like a little surprise when it shows up. It's almost too easy—almost.",
          "letter": "A",
          "trHL": "**The delivery driver brings it right to my doorstep, and all I have to do is click a button.** No more carrying heavy bags.",
          "viHL": "\"Bạn biết tôi thích gì ở mua sắm online không? Là tôi chẳng cần ra khỏi nhà. Tôi có thể ngồi trong bộ đồ ngủ, nhâm nhi cà phê, và bùm — thứ tôi muốn đang trên đường tới. Như phép màu, à không, chỉ là tiện nghi thời hiện đại thôi. Không phải khệ nệ túi nặng hay vật lộn tìm chỗ đậu xe. **Tài xế giao hàng mang tới tận cửa, tôi chỉ việc bấm một nút.** Đôi khi tôi còn quên mình đã đặt gì, tới lúc nó xuất hiện thì như một bất ngờ nhỏ. Dễ đến mức gần như… quá dễ.\" (→ được giao hàng)"
        },
        {
          "label": "Speaker B",
          "answer": "it is cheaper",
          "t": "What really gets me excited is how reasonable the price can be. Like, have you ever compared the prices? Online stores are practically giving stuff away compared to what you'd pay in-store. And the sales? The discount codes? Half the time, I find a deal without even trying. Plus, I can shop around different sites to get the best price without moving an inch. Add in free shipping, and it's a no-brainer. I mean, why would I go to a store and pay more when I can get it for less, right?",
          "letter": "B",
          "trHL": "**Online stores are practically giving stuff away compared to in-store.** The sales, the discount codes... Add in free shipping.",
          "viHL": "\"Điều thật sự khiến tôi phấn khích là giá cả hợp lý đến mức nào. Kiểu, bạn từng so giá chưa? **Cửa hàng online gần như cho không so với giá mua tại tiệm.** Còn khuyến mãi? Mã giảm giá? Nửa số lần tôi tìm được deal mà chẳng cần cố. Hơn nữa tôi lượn qua nhiều trang để lấy giá tốt nhất mà không phải nhúc nhích. Thêm miễn phí ship nữa thì khỏi bàn. Ý tôi là, sao phải ra cửa hàng trả nhiều hơn khi có thể mua rẻ hơn, đúng không?\" (→ rẻ hơn)"
        },
        {
          "label": "Speaker C",
          "answer": "it saves time",
          "t": "I swear, I don't know how people used to spend hours in malls. You can get lost in there, wandering around, dealing with lines. With online shopping, it's like time stretches out in your favor. I can find what I want in minutes, and then I'm done—back to whatever I was doing. No driving, no waiting for the fitting rooms, none of that hassle. Time is money, right? And online shopping just gives me so much more of it to spend on the things that actually matter to me.",
          "letter": "C",
          "trHL": "**With online shopping, I can find what I want in minutes, and then I'm done.** No driving, no waiting for fitting rooms. Time is money.",
          "viHL": "\"Thề luôn, tôi không hiểu sao ngày xưa người ta ngồi hàng giờ trong trung tâm mua sắm. Bạn có thể lạc trong đó, đi lòng vòng, chen chúc xếp hàng. **Với mua sắm online, thời gian như dài ra theo hướng có lợi cho bạn.** Tôi tìm được thứ mình muốn trong vài phút, xong là quay lại việc đang làm. Không lái xe, không chờ phòng thử đồ, không phiền phức gì. Thời gian là tiền bạc mà, đúng không? Và mua online cho tôi nhiều thời gian hơn để dành cho những thứ thật sự quan trọng.\" (→ tiết kiệm thời gian)"
        },
        {
          "label": "Speaker D",
          "answer": "it has more choices",
          "t": "The selection online? It's insane! You walk into a store and, sure, they've got a couple racks of things, but online? It's like you're stepping into the biggest mall in the world. You can find anything—stuff you didn't even know existed. And if one site doesn't have your size or style, there's a hundred more that do. No need to settle for whatever happens to be on the shelves. It's all there, just waiting for you to find it. And the niche stuff? That's where online really shines.",
          "letter": "D",
          "trHL": "**The selection online is insane!** You can find anything. If one site doesn't have your size, there's a hundred more.",
          "viHL": "\"Lựa chọn trên mạng á? Điên rồ luôn! Bạn bước vào cửa hàng thì, ừ, họ có vài giá treo đồ, nhưng online? Như thể bạn bước vào trung tâm mua sắm lớn nhất thế giới. **Bạn tìm được mọi thứ — cả những món bạn còn chẳng biết là tồn tại.** Và nếu một trang không có size hay kiểu của bạn thì có cả trăm trang khác có. Chẳng phải chấp nhận thứ tình cờ có sẵn trên kệ. Tất cả đều ở đó, chờ bạn tìm. Còn mấy món ngách hiếm? Đó mới là lúc online tỏa sáng.\" (→ nhiều lựa chọn)"
        }
      ],
      "qnum": 14,
      "pool": [
        "products are delivered",
        "it is cheaper",
        "it saves time",
        "it has more choices"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing Audition. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both. You can listen to the discussion twice.",
      "statements": [
        {
          "text": "Auditions are most important for an actor's career",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"auditions are the most important part of an actor's career\". Nữ nhấn mạnh kịch bản → chỉ Nam."
        },
        {
          "text": "Actors tend to respond best to strong and engaging scripts",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"actors respond best when they feel inspired by what's on the page\" (kịch bản mạnh). Nam thiên về audition → chỉ Nữ."
        },
        {
          "text": "Theater acting and screen acting are quite different from each other",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"huge difference between theater acting and screen acting\"; Nữ đáp \"Absolutely! They're such different worlds\" → Both."
        },
        {
          "text": "Actors should be praised and recognized as much as possible",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"actors deserve as much praise as possible\"; Nữ \"Couldn't agree more... Encouragement and praise go a long way\" → Both."
        }
      ],
      "transcript": "Statement | Answer Man: You know, I've always believed that auditions are the most important part of an actor's career. I mean, that's where the magic happens. It doesn't matter how great you are in rehearsals or even in the final performance, if you can't nail that audition, you're not getting anywhere. Woman: Yeah, but it's not just about the audition. I've seen actors who can absolutely shine when they're given the right material to work with. Strong scripts really bring out the best in them. If the writing's weak, even a talented actor might struggle to connect. I think actors respond best when they feel inspired by what's on the page. Man: That's true, but whether it's a strong script or a weak one, they still have to nail that first audition to even get the chance to perform, right? Woman: Sure, the audition is key, but once they're in, the script can make or break their performance. It's kind of a balance between both. Man: I agree with that. But I also think there's a huge difference between theater acting and screen acting. The two require completely different skill sets. In theater, you've got to project and be larger than life, whereas on screen, it's all about subtlety, keeping everything smaller and more contained. Woman: Absolutely! They're such different worlds. The way you use your body, your voice, even how you interact with your fellow actors—it's all completely different depending on whether you're on stage or in front of a camera. Man: Right, and that's why actors deserve as much praise as possible. They're constantly shifting between styles and adapting to new roles. It's tough! Woman: Couldn't agree more. I mean, whether it's theater or film, acting is such an emotional and demanding job. Encouragement and praise go a long way. They need to feel appreciated for all the work they put in.",
      "qnum": 15,
      "trHL": "Man: **Auditions are the most important part of an actor's career.** Woman: But **actors respond best when they feel inspired by what's on the page** — strong scripts bring out the best. Man: I agree. But **there's a huge difference between theater acting and screen acting.** Woman: **Absolutely! They're such different worlds.** Man: That's why **actors deserve as much praise as possible.** Woman: **Couldn't agree more... Encouragement and praise go a long way.**",
      "viHL": "Nam: Cậu biết đấy, tớ luôn tin thử vai (audition) là phần quan trọng nhất trong sự nghiệp diễn viên. Ý tớ là, đó là nơi điều kỳ diệu xảy ra. Dù bạn tuyệt đến đâu khi tập hay ở buổi diễn cuối, nếu không thắng được buổi thử vai đó, bạn chẳng đi đến đâu cả. Nữ: Ừ, nhưng không chỉ là chuyện thử vai. Tớ từng thấy những diễn viên tỏa sáng khi được giao đúng chất liệu. Kịch bản hay thật sự khơi ra những gì tốt nhất ở họ. Nếu kịch bản dở, kể cả diễn viên tài năng cũng có thể chật vật để nhập vai. Tớ nghĩ diễn viên diễn tốt nhất khi họ cảm thấy được truyền cảm hứng từ những gì trên trang giấy. Nam: Đúng vậy, nhưng dù kịch bản hay hay dở, họ vẫn phải thắng buổi thử vai đầu tiên mới có cơ hội diễn, phải không? Nữ: Ừ, thử vai là then chốt, nhưng một khi đã vào, kịch bản có thể quyết định thành bại màn diễn của họ. Kiểu như cân bằng giữa cả hai. Nam: Tớ đồng ý. Nhưng tớ cũng nghĩ có sự khác biệt lớn giữa diễn sân khấu và diễn màn ảnh. Hai thứ đòi hỏi bộ kỹ năng hoàn toàn khác nhau. Trên sân khấu, bạn phải phóng giọng và cường điệu, còn trên màn ảnh thì tất cả là sự tinh tế, giữ mọi thứ nhỏ và tiết chế hơn. Nữ: Chắc chắn rồi! Chúng là hai thế giới khác nhau. Cách dùng cơ thể, giọng nói, cả cách tương tác với bạn diễn — tất cả đều hoàn toàn khác tùy bạn ở trên sân khấu hay trước ống kính. Nam: Đúng, và đó là lý do diễn viên xứng đáng được khen ngợi nhiều nhất có thể. Họ liên tục chuyển đổi phong cách và thích nghi với vai mới. Khó lắm! Nữ: Không thể đồng ý hơn. Ý tớ là, dù sân khấu hay điện ảnh, diễn xuất là một công việc đầy cảm xúc và đòi hỏi cao. Sự động viên và lời khen có ý nghĩa lớn. Họ cần cảm thấy được trân trọng cho tất cả công sức bỏ ra."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a city planner talk at a press conference about a Regional Development Planning and answer the questions below.",
        "questions": [
          {
            "q": "What is one of the main criticisms of the Regional Development Plan?",
            "a": "It doesn't provide enough alternatives to driving",
            "opts": [
              {
                "k": "A",
                "t": "It is too expensive"
              },
              {
                "k": "B",
                "t": "It focuses too much on public transport"
              },
              {
                "k": "C",
                "t": "It doesn't provide enough alternatives to driving"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"one of the main criticisms... is that our plan doesn't provide enough alternatives to driving\".<br>• A, B sai: đó là lời đồn mà người nói BÁC BỎ (\"not accurate representations\")."
          },
          {
            "q": "What challenge is the Regional Development Plan likely to face?",
            "a": "It is likely to meet resistance from local communities",
            "opts": [
              {
                "k": "A",
                "t": "Funding shortage"
              },
              {
                "k": "B",
                "t": "It is likely to meet resistance from local communities"
              },
              {
                "k": "C",
                "t": "Lack of government approval"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"The real challenge... is the likelihood of resistance from local communities\".<br>• A, C sai: chuyện kinh phí và phê duyệt được nói là sẽ vượt qua trơn tru, không phải thách thức chính."
          }
        ],
        "t": "Ladies and gentlemen of the press, thank you for joining us today to discuss our Regional Development Plan. As we move forward with this ambitious project, I'd like to address some of the concerns that have been raised. Now, I've heard whispers about our plan being too expensive or placing excessive emphasis on public transportation. Let me assure you, these are not accurate representations of our vision. Our budget has been carefully calculated, and we believe it strikes the right balance between fiscal responsibility and necessary improvements. However, I will acknowledge that one of the main criticisms we've received is that our plan doesn't provide enough alternatives to driving. This is a valid concern, and I want to assure you that we're taking it seriously. We're actively exploring additional options to diversify our transportation network and reduce reliance on personal vehicles. Some have suggested that we might face delays due to funding issues or difficulties in gaining government approval. While we always prepare for potential hurdles, I'm confident that our thorough planning and strong relationships with various governmental bodies will help us navigate any bureaucratic challenges smoothly. The real challenge we're anticipating, and the one we're preparing for most diligently, is the likelihood of resistance from local communities. Change can be difficult, and we understand that. That's why we're committed to extensive community engagement, transparent communication, and working closely with neighborhood representatives to address concerns and incorporate local feedback. We believe this Regional Development Plan is crucial for our area's future, and we're dedicated to making it work for everyone. Thank you for your attention, and I'm now ready to take your questions.",
        "trHL": "I've heard whispers about our plan being too expensive or placing excessive emphasis on public transportation — **these are not accurate representations.** However, **one of the main criticisms we've received is that our plan doesn't provide enough alternatives to driving.** Some suggested delays from funding or approval, but I'm confident we'll navigate those. **The real challenge... is the likelihood of resistance from local communities.**",
        "viHL": "Thưa quý vị báo chí, cảm ơn quý vị đã tham dự hôm nay để thảo luận về Kế hoạch Phát triển Vùng của chúng tôi. Khi tiến tới dự án đầy tham vọng này, tôi xin giải đáp một số lo ngại đã được nêu ra. Tôi có nghe những lời xì xào rằng kế hoạch của chúng tôi quá tốn kém hoặc quá chú trọng giao thông công cộng. Xin khẳng định, đó không phải là hình dung chính xác về tầm nhìn của chúng tôi. Ngân sách đã được tính toán kỹ, và chúng tôi tin nó cân bằng hợp lý giữa trách nhiệm tài chính và những cải thiện cần thiết. Tuy nhiên, tôi thừa nhận một trong những chỉ trích chính chúng tôi nhận được là kế hoạch chưa cung cấp đủ giải pháp thay thế cho việc lái xe. Đây là lo ngại chính đáng, và tôi xin khẳng định chúng tôi đang xem xét nó nghiêm túc. Chúng tôi đang tích cực tìm thêm phương án để đa dạng hóa mạng lưới giao thông và giảm phụ thuộc vào phương tiện cá nhân. Một số người cho rằng chúng tôi có thể chậm trễ vì vấn đề kinh phí hoặc khó khăn trong việc xin phê duyệt của chính phủ. Dù luôn chuẩn bị cho những trở ngại tiềm tàng, tôi tự tin rằng việc lập kế hoạch kỹ lưỡng và mối quan hệ tốt với các cơ quan chính phủ sẽ giúp chúng tôi vượt qua mọi thách thức hành chính êm xuôi. Thách thức thực sự chúng tôi lường trước, và chuẩn bị kỹ nhất, là khả năng gặp phản đối từ cộng đồng địa phương. Thay đổi có thể khó khăn, và chúng tôi hiểu điều đó. Vì vậy chúng tôi cam kết tương tác cộng đồng sâu rộng, giao tiếp minh bạch và phối hợp chặt với đại diện khu dân cư để giải quyết lo ngại và tiếp thu phản hồi địa phương. Chúng tôi tin Kế hoạch Phát triển Vùng này thiết yếu cho tương lai của khu vực, và chúng tôi tận tâm làm cho nó hiệu quả với mọi người. Cảm ơn quý vị đã lắng nghe, và giờ tôi sẵn sàng nhận câu hỏi."
      },
      {
        "num": 17,
        "intro": "Listen to a critic talk about a New series and answer the questions below.",
        "questions": [
          {
            "q": "What is one criticism mentioned regarding the series' storytelling?",
            "a": "The dialogues seems unrealistic",
            "opts": [
              {
                "k": "A",
                "t": "The dialogues seems unrealistic"
              },
              {
                "k": "B",
                "t": "The plot is too complex"
              },
              {
                "k": "C",
                "t": "The characters are too many"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"the relationships... can feel forced due to unnatural dialogue\" → lời thoại thiếu tự nhiên.<br>• B, C sai: không chê cốt truyện phức tạp hay quá nhiều nhân vật; cốt truyện được khen \"decent\"."
          },
          {
            "q": "What issue is highlighted about the series' writing?",
            "a": "The new industry demand is negatively influencing script production",
            "opts": [
              {
                "k": "A",
                "t": "There are too many special effects"
              },
              {
                "k": "B",
                "t": "The new industry demand is negatively influencing script production"
              },
              {
                "k": "C",
                "t": "The budget was too low"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"modern production teams focus more on visuals... The pressure to create short yet captivating storylines\" → nhu cầu ngành mới ảnh hưởng xấu đến kịch bản.<br>• A, C sai: không nói quá nhiều kỹ xảo hay ngân sách thấp."
          }
        ],
        "t": "You can often judge a movie based on its script. A poorly written script feels amateurish and detracts from the overall experience. While the storyline might be decent, with elements of humor and well-developed character backgrounds, the relationships between the two main characters can feel forced due to unnatural dialogue. In the past, scriptwriting was less of an issue. Many good scripts were produced, with strong narratives and engaging content. However, modern production teams tend to focus more on visuals, innovative concepts, and world-building to impress audiences. This shift caters to a changing viewer base, which is often impatient and unwilling to stick with a series unless it becomes interesting quickly. The pressure to create short yet captivating storylines has led to many films being rejected by publishers or receiving low ratings from critics and viewers. While innovation is important, it should not come at the expense of a well-crafted script that forms the backbone of a compelling movie.",
        "trHL": "You can judge a movie by its script. While the storyline is decent, **the relationships between the two main characters can feel forced due to unnatural dialogue.** In the past, scriptwriting was less of an issue. However, **modern production teams focus more on visuals... The pressure to create short yet captivating storylines has led to many films being rejected.**",
        "viHL": "Bạn thường có thể đánh giá một bộ phim dựa vào kịch bản. Một kịch bản viết dở tạo cảm giác nghiệp dư và làm hỏng trải nghiệm chung. Dù cốt truyện có thể tạm được, với chút hài hước và tiểu sử nhân vật được xây dựng kỹ, mối quan hệ giữa hai nhân vật chính có thể cảm giác gượng ép do lời thoại thiếu tự nhiên. Trước kia, viết kịch bản không phải vấn đề lớn. Nhiều kịch bản hay ra đời, với cốt truyện mạnh và nội dung cuốn hút. Tuy nhiên, các ê-kíp sản xuất hiện đại có xu hướng tập trung nhiều hơn vào hình ảnh, ý tưởng đột phá và xây dựng thế giới để gây ấn tượng với khán giả. Sự dịch chuyển này chiều theo một lớp khán giả đang thay đổi, thường thiếu kiên nhẫn và không muốn theo một loạt phim trừ khi nó nhanh chóng trở nên hấp dẫn. Áp lực tạo ra cốt truyện ngắn nhưng cuốn hút đã khiến nhiều phim bị nhà phát hành từ chối hoặc bị giới phê bình và người xem chấm điểm thấp. Dù đổi mới quan trọng, nó không nên đánh đổi bằng một kịch bản được chăm chút — thứ vốn là xương sống của một bộ phim hấp dẫn."
      }
    ]
  },
  {
    "num": 9,
    "p1": [
      {
        "n": 1,
        "q": "The woman is walking into a local store. How much are the cleaning products?",
        "opts": [
          {
            "k": "A",
            "t": "One pound fifty"
          },
          {
            "k": "B",
            "t": "Two pounds fifty"
          },
          {
            "k": "C",
            "t": "Three pounds fifty"
          }
        ],
        "narration": "As I walk into the store, I notice that the cleaning products are on sale. They're usually a bit more expensive, but today they're only one pound fifty. I was expecting to pay three pounds fifty, so it's a nice surprise. I grab a few items since I know I'll need them later. It's a small store, but the deals are always good here. Time to check out!",
        "correct": "A",
        "a": "One pound fifty",
        "trHL": "The cleaning products are on sale. They're usually more expensive, but today **they're only one pound fifty.** I was expecting to pay three pounds fifty.",
        "viHL": "Khi bước vào cửa hàng, tôi để ý thấy các sản phẩm tẩy rửa đang giảm giá. Bình thường chúng hơi đắt, nhưng **hôm nay chỉ một bảng năm mươi (£1.50).** Tôi tưởng phải trả ba bảng rưỡi, nên đây là bất ngờ thú vị. Tôi lấy vài món vì biết sẽ cần sau này. Cửa hàng nhỏ nhưng khuyến mãi ở đây luôn tốt. Đến lúc thanh toán rồi! (→ £1.50)"
      },
      {
        "n": 2,
        "q": "Listen to the chief announce to students. When is lunch ready?",
        "opts": [
          {
            "k": "A",
            "t": "12:30 p.m"
          },
          {
            "k": "B",
            "t": "2:00 p.m"
          },
          {
            "k": "C",
            "t": "1:15 p.m"
          }
        ],
        "narration": "Good afternoon, everyone. I have an important announcement regarding lunch today. Lunch will be ready at 2:00 p.m, not at 12:30 p.m. as some may have expected. Please be patient as we prepare everything for you. If you have any questions, feel free to ask. Thank you for your understanding, and enjoy your day!",
        "correct": "B",
        "a": "2:00 p.m",
        "trHL": "Important announcement regarding lunch. **Lunch will be ready at 2:00 p.m, not at 12:30 p.m. as some may have expected.**",
        "viHL": "Chào buổi chiều cả nhà. Tôi có một thông báo quan trọng về bữa trưa hôm nay. **Bữa trưa sẽ sẵn sàng lúc 2 giờ chiều, không phải 12:30 như một số người mong đợi.** Xin kiên nhẫn trong khi chúng tôi chuẩn bị mọi thứ. Có thắc mắc gì cứ hỏi nhé. Cảm ơn sự thông cảm của mọi người, chúc một ngày vui! (→ 2 giờ chiều)"
      },
      {
        "n": 3,
        "q": "Listen to David talking about the conference. How long did he talk in the speech?",
        "opts": [
          {
            "k": "A",
            "t": "30 minutes"
          },
          {
            "k": "B",
            "t": "45 minutes"
          },
          {
            "k": "C",
            "t": "15 minutes"
          }
        ],
        "narration": "Hello everyone. Today, I want to tell you about the conference that took place last week. It was very interesting, and many people attended. I spoke about new ideas in business. My presentation wasn't very long, but I had a lot to say. The other speakers talked about technology and education. After the talks, there were some questions from the audience. My speech lasted about 15 minutes, shorter than expected. However, the audience was very attentive, and I was happy to see that.",
        "correct": "C",
        "a": "15 minutes",
        "trHL": "My presentation wasn't very long. The other speakers talked about technology. **My speech lasted about 15 minutes, shorter than expected.**",
        "viHL": "Chào mọi người. Hôm nay tôi muốn kể về hội thảo diễn ra tuần trước. Rất thú vị, và nhiều người tham dự. Tôi nói về những ý tưởng mới trong kinh doanh. Bài của tôi không dài lắm, nhưng tôi có nhiều điều để nói. Các diễn giả khác nói về công nghệ và giáo dục. Sau các bài nói có vài câu hỏi từ khán giả. **Bài phát biểu của tôi kéo dài khoảng 15 phút, ngắn hơn dự kiến.** Tuy nhiên khán giả rất chăm chú, và tôi vui khi thấy điều đó. (→ 15 phút)"
      },
      {
        "n": 4,
        "q": "Listen to the director talking about sales of his company. How many copies of Freeze Frame magazine were sold?",
        "opts": [
          {
            "k": "A",
            "t": "Over 300,000 copies"
          },
          {
            "k": "B",
            "t": "Over 3,000 copies"
          },
          {
            "k": "C",
            "t": "Over 30,000 copies"
          }
        ],
        "narration": "I am excited to share the latest sales figures for our company. This month, we had a fantastic response to our magazine, Freeze Frame. I'm proud to announce that we sold over 300,000 copies! This is a big increase from last month. Many people are buying our magazine, and we are very happy. Thank you for your support! We hope to sell even more in the future.",
        "correct": "A",
        "a": "Over 300,000 copies",
        "trHL": "Fantastic response to our magazine, Freeze Frame. **I'm proud to announce that we sold over 300,000 copies!**",
        "viHL": "Tôi rất vui được chia sẻ số liệu doanh số mới nhất của công ty. Tháng này tạp chí Freeze Frame của chúng ta nhận phản hồi tuyệt vời. **Tôi tự hào thông báo chúng ta đã bán được hơn 300.000 bản!** Đây là mức tăng lớn so với tháng trước. Rất nhiều người mua tạp chí, và chúng tôi rất vui. Cảm ơn sự ủng hộ của các bạn! Chúng tôi mong bán được nhiều hơn nữa trong tương lai. (→ hơn 300.000 bản)"
      },
      {
        "n": 5,
        "q": "Listen to the conversation between Douglas and Kay. Why does Douglas call Kay?",
        "opts": [
          {
            "k": "A",
            "t": "ask for a favor"
          },
          {
            "k": "B",
            "t": "suggest a meeting"
          },
          {
            "k": "C",
            "t": "say thank you"
          }
        ],
        "narration": "Hi, Kay! It's Douglas. I hope you are doing well. I wanted to call you today to say thank you for all your help with the project. Your advice was really valuable, and it made a big difference. I also wanted to ask for a favor. If you have some time, I would love to meet and discuss a few ideas I have. Let me know when you are free!",
        "correct": "C",
        "a": "say thank you",
        "trHL": "It's Douglas. **I wanted to call you today to say thank you for all your help with the project.** I also wanted to ask for a favor.",
        "viHL": "Chào Kay! Douglas đây. Mong cậu khỏe. **Hôm nay tớ gọi để cảm ơn cậu vì đã giúp đỡ dự án.** Lời khuyên của cậu thật sự giá trị và tạo khác biệt lớn. Tớ cũng muốn nhờ một việc. Nếu cậu rảnh, tớ rất muốn gặp và bàn vài ý tưởng của mình. Rảnh lúc nào báo tớ nhé! (→ mục đích chính: cảm ơn)"
      },
      {
        "n": 6,
        "q": "A man and woman are discussing their plans for the evening. What do the man and woman decide to do in the evening?",
        "opts": [
          {
            "k": "A",
            "t": "Make plans later"
          },
          {
            "k": "B",
            "t": "Go to the movie"
          },
          {
            "k": "C",
            "t": "Stay at home"
          }
        ],
        "narration": "I'm thinking about what to do this evening. I could go to the movies, but I'm not sure if that's the best idea. I might prefer to stay at home and relax. However, I want to discuss this with my friend first. It might be better to plan when we can decide together. I believe keeping our options open is a good idea. So for now, I'll wait and see what we want to do.",
        "correct": "A",
        "a": "Make plans later",
        "trHL": "I could go to the movies, but I'm not sure. However, **I want to discuss this with my friend first. It might be better to plan when we can decide together.**",
        "viHL": "Tôi đang nghĩ tối nay làm gì. Tôi có thể đi xem phim, nhưng chưa chắc đó là ý hay nhất. Có lẽ tôi thích ở nhà thư giãn hơn. Tuy nhiên, **tôi muốn bàn với bạn tôi trước. Có lẽ tốt hơn là lên kế hoạch khi cả hai cùng quyết định.** Tôi tin giữ các lựa chọn mở là điều hay. Nên bây giờ tôi sẽ chờ xem chúng tôi muốn làm gì. (→ lên kế hoạch sau)"
      },
      {
        "n": 7,
        "q": "Listen to Marry talking to Jane while waiting for James. What did they decide to do?",
        "opts": [
          {
            "k": "A",
            "t": "Have meeting without him"
          },
          {
            "k": "B",
            "t": "Continue to waiting for him"
          },
          {
            "k": "C",
            "t": "Cancel the meeting"
          }
        ],
        "narration": "Hi, Jane! It looks like James is running late again. I'm starting to wonder if we should wait for him. I don't want to waste too much time. I feel like we could have the meeting without him. We have a lot to discuss, and we can always update him later. I think it's better to move forward instead of just waiting. So, let's go ahead.",
        "correct": "A",
        "a": "Have meeting without him",
        "trHL": "James is running late again. **I feel like we could have the meeting without him.** We can always update him later.",
        "viHL": "Chào Jane! Có vẻ James lại đến trễ nữa. Tớ bắt đầu tự hỏi có nên đợi cậu ấy không. Tớ không muốn phí quá nhiều thời gian. **Tớ thấy mình có thể họp mà không cần cậu ấy.** Mình có nhiều thứ để bàn, và luôn có thể cập nhật cho cậu ấy sau. Tớ nghĩ tiến hành thì tốt hơn là cứ ngồi đợi. Vậy nên, mình bắt đầu thôi. (→ họp mà không có anh ấy)"
      },
      {
        "n": 8,
        "q": "A woman shares her job with her friend. Why does she want to become a writer?",
        "opts": [
          {
            "k": "A",
            "t": "to earn much money"
          },
          {
            "k": "B",
            "t": "to help people"
          },
          {
            "k": "C",
            "t": "to become famous"
          }
        ],
        "narration": "I have been thinking a lot about my job, and I really want to become a writer. It's not just about earning a lot of money or becoming famous for me. My main reason is to help people improve themselves. I believe stories can inspire and support others during hard times. I hope my writing can make a difference in their lives, and that's why I'm choosing this path.",
        "correct": "B",
        "a": "to help people",
        "trHL": "I really want to become a writer. It's not about money or fame. **My main reason is to help people improve themselves.**",
        "viHL": "Tôi đã suy nghĩ nhiều về công việc, và tôi thật sự muốn trở thành nhà văn. Với tôi, không phải vì kiếm nhiều tiền hay nổi tiếng. **Lý do chính của tôi là giúp mọi người hoàn thiện bản thân.** Tôi tin những câu chuyện có thể truyền cảm hứng và nâng đỡ người khác trong lúc khó khăn. Tôi mong việc viết của mình tạo được khác biệt trong cuộc đời họ, và đó là lý do tôi chọn con đường này. (→ để giúp người khác)"
      },
      {
        "n": 9,
        "q": "A woman tells her friend about her plans for the day. What is the woman going to do?",
        "opts": [
          {
            "k": "A",
            "t": "Have coffee"
          },
          {
            "k": "B",
            "t": "Have lunch"
          },
          {
            "k": "C",
            "t": "Drink tea"
          }
        ],
        "narration": "Hey there! I have some fun plans for today. First, I'm going to meet a friend at a cozy café. We want to sit down and enjoy a nice warm drink together. It's been a while since we caught up, so I'm really looking forward to it. I think starting the day with a good conversation over a cup will be perfect. After that, I might think about what to have for lunch, but for now, coffee is definitely on my mind!",
        "correct": "A",
        "a": "Have coffee",
        "trHL": "First, **I'm going to meet a friend at a cozy café. We want to sit down and enjoy a nice warm drink together.**",
        "viHL": "Chào bạn! Hôm nay tôi có vài kế hoạch vui. Đầu tiên, **tôi sẽ gặp một người bạn ở quán cà phê ấm cúng. Chúng tôi muốn ngồi xuống và nhâm nhi một thức uống ấm cùng nhau.** Lâu rồi chúng tôi chưa hàn huyên, nên tôi mong lắm. Tôi nghĩ bắt đầu ngày mới bằng một cuộc trò chuyện hay bên tách nước sẽ thật hoàn hảo. Sau đó tôi sẽ nghĩ ăn gì cho bữa trưa, nhưng giờ thì cà phê chắc chắn đang trong đầu tôi! (→ uống cà phê)"
      },
      {
        "n": 10,
        "q": "Listen to a woman explaining her morning routine to her friend. Why do women get up early?",
        "opts": [
          {
            "k": "A",
            "t": "have some quiet time"
          },
          {
            "k": "B",
            "t": "to go to work early"
          },
          {
            "k": "C",
            "t": "to take care of children"
          }
        ],
        "narration": "I usually wake up early each day before anyone else. Some people get up early to get to work on time or to take care of their kids, but for me, it's all about enjoying that calm before the busyness begins. I enjoy this quiet time because it helps me start my day peacefully. It's nice to have a few moments to myself, sipping coffee and planning my day ahead.",
        "correct": "A",
        "a": "have some quiet time",
        "trHL": "I usually wake up early. For me, **it's all about enjoying that calm before the busyness begins... a few moments to myself.**",
        "viHL": "Tôi thường dậy sớm mỗi ngày trước mọi người. Có người dậy sớm để kịp đi làm hay chăm con, nhưng với tôi, **là để tận hưởng sự tĩnh lặng trước khi ngày bận rộn bắt đầu.** Tôi thích khoảng lặng này vì nó giúp tôi bắt đầu ngày mới một cách bình yên. Thật dễ chịu khi có vài phút cho riêng mình, nhâm nhi cà phê và lên kế hoạch cho ngày sắp tới. (→ có thời gian yên tĩnh)"
      },
      {
        "n": 11,
        "q": "A girl is talking about a film. What did she like best about the film?",
        "opts": [
          {
            "k": "A",
            "t": "Racing scenes"
          },
          {
            "k": "B",
            "t": "Fight scenes"
          },
          {
            "k": "C",
            "t": "The mountain scenes"
          }
        ],
        "narration": "\"The Fall\" is one of my favorite films, which I saw last weekend. The film was so terrific that it kept me on the edge of my seat all the time. I usually don't like watching action movies as they all feel the same and repetitive with those dull racing car scenes and meaningless fights that go on for hours. The mountain scenes were rather unusual. The sequencing fascinating high-ups are the most captivating parts for me. The ending, however, was a bit sad. Many people wish it was a happy ending.",
        "correct": "C",
        "a": "The mountain scenes",
        "trHL": "I usually don't like action movies. **The mountain scenes were rather unusual. The sequencing fascinating high-ups are the most captivating parts for me.**",
        "viHL": "\"The Fall\" là một trong những phim tôi thích nhất, tôi xem cuối tuần trước. Phim hay đến mức khiến tôi hồi hộp suốt cả buổi. Tôi thường không thích phim hành động vì thấy chúng na ná nhau, lặp lại với những cảnh đua xe nhàm chán và những pha đánh nhau vô nghĩa kéo dài hàng giờ. **Các cảnh núi non thì khá đặc biệt. Những cảnh trên cao ngoạn mục là phần cuốn hút nhất với tôi.** Tuy nhiên cái kết hơi buồn. Nhiều người ước gì nó có kết thúc có hậu. (→ cảnh núi)"
      },
      {
        "n": 12,
        "q": "Linda is talking about her mother. What do mother and daughter have in common?",
        "opts": [
          {
            "k": "A",
            "t": "Similar appearance"
          },
          {
            "k": "B",
            "t": "Similar interests"
          },
          {
            "k": "C",
            "t": "Similar personalities"
          }
        ],
        "narration": "My mom is such an important person in my life. We both enjoy many of the same activities, like reading and gardening. It's always nice to talk about our favorite books and spend time planting flowers together. While we might have some different tastes in fashion and music, our shared hobbies really bring us closer. I love how we can bond over these interests and have fun together.",
        "correct": "B",
        "a": "Similar interests",
        "trHL": "My mom is important to me. **We both enjoy many of the same activities, like reading and gardening.** We might have different tastes in fashion.",
        "viHL": "Mẹ tôi là người rất quan trọng trong đời tôi. **Cả hai chúng tôi cùng thích nhiều hoạt động giống nhau, như đọc sách và làm vườn.** Thật dễ chịu khi cùng nói về những cuốn sách yêu thích và trồng hoa với nhau. Dù có thể khác gu thời trang và âm nhạc, những sở thích chung thật sự khiến chúng tôi gần nhau hơn. Tôi thích cách hai mẹ con gắn kết qua những sở thích này và vui vẻ bên nhau. (→ sở thích giống nhau)"
      },
      {
        "n": 13,
        "q": "Listen to a tour guide introducing the tour. Where will tea be served?",
        "opts": [
          {
            "k": "A",
            "t": "On the Mountain Boat"
          },
          {
            "k": "B",
            "t": "On the River Boat"
          },
          {
            "k": "C",
            "t": "On the beach"
          }
        ],
        "narration": "Welcome to our scenic tour! I'm excited to show you this beautiful area. We'll start with a drive along the coast to enjoy the amazing ocean views. Then, we'll go up to the mountain looking for some breathtaking views. After that, we'll head down to the harbor and take a relaxing riverboat cruise. While on the boat, you can enjoy afternoon tea and see the charming riverside scenery. After the boat trip, we'll end the day with a walk on the beach. Don't forget your camera – there will be lots of chances for great photos!",
        "correct": "B",
        "a": "On the River Boat",
        "trHL": "We'll drive along the coast, go up the mountain, then head to the harbor. **While on the boat, you can enjoy afternoon tea and see the riverside scenery.**",
        "viHL": "Chào mừng đến tour ngắm cảnh của chúng tôi! Tôi rất vui được giới thiệu vùng đất xinh đẹp này. Chúng ta bắt đầu bằng chuyến lái xe dọc bờ biển để ngắm cảnh đại dương tuyệt đẹp. Rồi ta lên núi tìm những khung cảnh ngoạn mục. Sau đó xuống bến cảng và đi du thuyền trên sông thư giãn. **Khi ở trên thuyền, quý khách có thể thưởng trà chiều và ngắm cảnh ven sông duyên dáng.** Sau chuyến thuyền, ta kết thúc ngày bằng buổi đi dạo trên bãi biển. Đừng quên máy ảnh — sẽ có nhiều dịp chụp ảnh đẹp! (→ trên thuyền)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Protecting the environment)",
      "intro": "Four people are talking about protecting the environment. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "give away used items",
          "t": "\"You know, it amazes me how much we throw away without thinking. I've started giving away my old clothes and furniture instead of dumping them. Think about it—someone else could really use what we consider junk. It's such a simple thing, but it keeps stuff out of landfills and helps people out. The more we share, the less we waste. Why let things rot in a corner when they could have a second life somewhere else? It makes me feel like I'm doing my part, even in small ways. Plus, it's a good reminder that what's old to me could be new to someone else.\"",
          "letter": "A",
          "trHL": "**I've started giving away my old clothes and furniture instead of dumping them.** Someone else could really use what we consider junk.",
          "viHL": "\"Bạn biết không, tôi kinh ngạc vì chúng ta vứt bỏ quá nhiều thứ mà chẳng nghĩ ngợi. **Tôi đã bắt đầu cho đi quần áo và đồ nội thất cũ thay vì vứt chúng.** Nghĩ mà xem — người khác có thể rất cần thứ ta coi là đồ bỏ. Đơn giản vậy thôi mà giữ đồ khỏi bãi rác và giúp được người khác. Càng chia sẻ, càng ít lãng phí. Sao để đồ mục trong xó khi chúng có thể có cuộc đời thứ hai ở nơi khác? Nó khiến tôi thấy mình đang góp phần, dù nhỏ. Với lại đó là lời nhắc: cái cũ với tôi có thể là mới với người khác.\" (→ cho đi đồ đã dùng)"
        },
        {
          "label": "Speaker B",
          "answer": "buy environmentally friendly products",
          "t": "\"I think one of the biggest ways we can protect the environment is by changing what we buy. I only purchase products that are sustainably sourced or made from recycled materials. Every dollar we spend is like casting a vote for the kind of world we want. It's crazy how much waste and pollution come from manufacturing—choosing eco-friendly products is a way to push back against that. Sure, it might cost a bit more sometimes, but isn't the planet worth it? I mean, we talk a lot about big changes, but if everyone just started small, like switching to biodegradable packaging, we'd see a massive impact.\"",
          "letter": "B",
          "trHL": "**I only purchase products that are sustainably sourced or made from recycled materials.** Every dollar is like casting a vote for the world we want.",
          "viHL": "\"Tôi nghĩ một trong những cách lớn nhất để bảo vệ môi trường là thay đổi thứ ta mua. **Tôi chỉ mua sản phẩm có nguồn gốc bền vững hoặc làm từ vật liệu tái chế.** Mỗi đồng ta chi ra như một lá phiếu cho kiểu thế giới ta muốn. Điên rồ là lượng rác và ô nhiễm từ sản xuất — chọn sản phẩm thân thiện môi trường là cách phản kháng lại điều đó. Ừ, đôi khi đắt hơn chút, nhưng hành tinh xứng đáng chứ? Ý tôi là, ta nói nhiều về thay đổi lớn, nhưng nếu ai cũng bắt đầu từ điều nhỏ, như chuyển sang bao bì phân hủy được, ta sẽ thấy tác động khổng lồ.\" (→ mua sản phẩm thân thiện môi trường)"
        },
        {
          "label": "Speaker C",
          "answer": "reuse containers for storing food",
          "t": "\"I've started reusing containers for storing food. I was tired of buying plastic wrap and bags every month, just to toss them after one use. You don't realize how much waste you produce until you try cutting it down. Now, I use glass jars and old containers to store leftovers, and it works just as well. Honestly, it makes me feel a little less guilty about all the plastic in my life. I'm not saying I'm perfect, but even this small habit makes a difference. And let's be real—who needs more clutter in the kitchen, anyway?\"",
          "letter": "C",
          "trHL": "**I've started reusing containers for storing food.** Now I use glass jars and old containers to store leftovers.",
          "viHL": "\"Tôi đã bắt đầu **tái sử dụng hộp đựng để trữ thức ăn.** Tôi chán cảnh tháng nào cũng mua màng bọc và túi ni lông chỉ để vứt sau một lần dùng. Bạn không nhận ra mình tạo ra bao nhiêu rác cho tới khi thử cắt giảm. Giờ tôi dùng lọ thủy tinh và hộp cũ để đựng đồ ăn thừa, và hiệu quả y như vậy. Thật lòng, nó khiến tôi bớt áy náy về đống nhựa trong đời mình. Tôi không nói mình hoàn hảo, nhưng ngay cả thói quen nhỏ này cũng tạo khác biệt. Mà nói thật — ai lại cần thêm đồ lỉnh kỉnh trong bếp chứ?\" (→ tái dùng hộp đựng thức ăn)"
        },
        {
          "label": "Speaker D",
          "answer": "not buy commercial cleaning products",
          "t": "\"I stopped buying commercial cleaning products altogether. Most of them are filled with harsh chemicals that are terrible for the environment—and probably for us, too. Now, I make my own cleaning solutions. Vinegar, baking soda, and a little lemon juice can handle pretty much anything around the house. It's cheaper, safer, and I don't feel like I'm dumping toxins down the drain every time I clean. People think it's hard, but honestly, once you try it, it's not that bad. We don't need a cabinet full of chemicals to keep things tidy. Nature's got it covered.\"",
          "letter": "D",
          "trHL": "**I stopped buying commercial cleaning products altogether.** Now I make my own — vinegar, baking soda, lemon juice.",
          "viHL": "\"Tôi ngừng hẳn việc mua sản phẩm tẩy rửa thương mại. **Hầu hết chứa hóa chất mạnh, rất hại cho môi trường — và chắc cả cho chúng ta nữa.** Giờ tôi tự pha dung dịch tẩy rửa. Giấm, baking soda và chút nước cốt chanh xử lý được gần như mọi thứ trong nhà. Rẻ hơn, an toàn hơn, và tôi không thấy như đang đổ độc xuống cống mỗi lần lau dọn. Người ta nghĩ khó lắm, nhưng thật ra thử rồi mới thấy chẳng tệ. Ta không cần cả tủ đầy hóa chất để giữ nhà sạch. Thiên nhiên lo được.\" (→ không mua đồ tẩy rửa thương mại)"
        }
      ],
      "qnum": 14,
      "pool": [
        "give away used items",
        "buy environmentally friendly products",
        "reuse containers for storing food",
        "not buy commercial cleaning products"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing community design. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both.",
      "statements": [
        {
          "text": "Building design can influence people's behavior.",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nữ: \"building design can shape people's behaviors\"; Nam: \"Of course, design matters\" → cả hai công nhận thiết kế ảnh hưởng hành vi."
        },
        {
          "text": "Creating a community can take time.",
          "answer": "Man",
          "ex": "<b>Nam.</b> Nam: \"Creating community takes time and consistency\". Nữ không nêu ý này."
        },
        {
          "text": "Work communities and social communities are the same.",
          "answer": "Woman",
          "ex": "<b>Nữ.</b> Nữ: \"work and social communities aren't as different as we might think\" (tức giống nhau). Nam phản đối: \"serve very different purposes\"."
        },
        {
          "text": "Technology has changed how community forms.",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nữ: \"technology has really changed how communities form\"; Nam: \"I see that…\" thừa nhận công nghệ đã thay đổi cách kết nối, dù cho rằng gặp trực tiếp vẫn không thay được → cả hai."
        }
      ],
      "transcript": "Woman: You know, I believe building design can shape people's behaviors and interactions from the start. When spaces are designed well, people feel comfortable and naturally start connecting.\nMan: Of course, design matters, but there's no shortcut to building real community connections. Creating community takes time and consistency, even in spaces that encourage interaction.\nWoman: Really? But I also feel that work communities and social communities aren't as different as we might think. Both require spaces that help people feel connected and valued.\nMan: I'm not sure I agree with that. Work communities and social communities serve very different purposes. In a social community, people gather out of personal interest and shared hobbies, but in work communities, people connect because of their job roles.\nWoman: I see your point, but even in work communities, people still find ways to connect on a personal level.\nMan: That's a good point. And with technology, people can now connect for both work and social reasons, even if they're not physically together.\nWoman: Yes, I agree. But I think technology has really changed how communities form. It makes connecting so much easier.\nMan: I see that, but I don't think online connections can fully replace in-person gatherings.",
      "qnum": 15,
      "trHL": "Woman: **building design can shape people's behaviors.** Man: Of course, design matters.\nMan: **Creating community takes time and consistency.**\nWoman: **work communities and social communities aren't as different as we might think.** Man: they serve very different purposes.\nWoman: **technology has really changed how communities form.** Man: I see that.",
      "viHL": "Nữ: **thiết kế toà nhà có thể định hình hành vi con người.** Nam: Đúng là thiết kế quan trọng.\nNam: **Xây dựng cộng đồng cần thời gian và sự bền bỉ.**\nNữ: **cộng đồng công việc và cộng đồng xã hội không khác nhau nhiều** (tức giống nhau). Nam: chúng phục vụ những mục đích rất khác nhau.\nNữ: **công nghệ đã thay đổi cách hình thành cộng đồng.** Nam: Tôi thấy vậy."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a man talk about Life after university and answer the questions below.",
        "questions": [
          {
            "q": "How does life change for graduates after university?",
            "a": "C. They are likely to be more flexible and open-minded",
            "opts": [
              {
                "k": "A",
                "t": "They become less social"
              },
              {
                "k": "B",
                "t": "They earn more money immediately"
              },
              {
                "k": "C",
                "t": "They are likely to be more flexible and open-minded"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"This has actually made me more adaptable and willing to try new things... saying 'yes' to opportunities\".<br>• A, B sai: không nói kém giao tiếp hay kiếm tiền ngay."
          },
          {
            "q": "What is a common characteristic of the job market after university?",
            "a": "B. More competitive",
            "opts": [
              {
                "k": "A",
                "t": "Very relaxed"
              },
              {
                "k": "B",
                "t": "More competitive"
              },
              {
                "k": "C",
                "t": "Easy to enter"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"I didn't realize just how fierce the competition would be... every position has dozens of applicants\".<br>• A, C sai: trái ngược — thị trường rất cạnh tranh, không dễ vào."
          }
        ],
        "t": "Life after university is quite an adventure, and I've learned a lot since graduating last year. The biggest change I've noticed is how different my daily routine is now. Unlike during my university days, I don't have a fixed schedule of classes and study sessions anymore. This has actually made me more adaptable and willing to try new things. I've found myself saying 'yes' to opportunities I might have passed up before, whether it's joining a new club or learning a new skill for work. Speaking of work, the job market was quite an eye-opener. I always heard that finding a job would be tough, but I didn't realize just how fierce the competition would be. It seems like every position has dozens, if not hundreds, of applicants. This means you really have to stand out to get noticed. On the bright side, this competitive environment has pushed me to improve my skills and broaden my network. I've attended more networking events in the past year than I ever did at university. While the job search can be stressful at times, I've found that staying positive and being open to different possibilities has helped me navigate this new chapter of my life.",
        "trHL": "Life after university is an adventure. I don't have a fixed schedule anymore. **This has made me more adaptable and willing to try new things,** saying 'yes' to opportunities. Speaking of work, **I didn't realize just how fierce the competition would be. Every position has dozens, if not hundreds, of applicants.**",
        "viHL": "Cuộc sống sau đại học quả là một cuộc phiêu lưu, và tôi đã học được nhiều điều kể từ khi tốt nghiệp năm ngoái. Thay đổi lớn nhất tôi nhận ra là nhịp sống hằng ngày giờ khác hẳn. Khác với thời đại học, tôi không còn lịch học và các buổi ôn cố định nữa. Điều này thật ra khiến tôi dễ thích nghi hơn và sẵn lòng thử điều mới. Tôi thấy mình 'gật đầu' với những cơ hội mà trước đây có lẽ đã bỏ qua, dù là tham gia một câu lạc bộ mới hay học một kỹ năng mới cho công việc. Nói đến công việc, thị trường việc làm thật sự mở mắt cho tôi. Tôi luôn nghe nói tìm việc sẽ khó, nhưng tôi không ngờ cạnh tranh lại khốc liệt đến vậy. Có vẻ mỗi vị trí đều có hàng chục, nếu không muốn nói hàng trăm ứng viên. Nghĩa là bạn thật sự phải nổi bật mới được để ý. Mặt tích cực là môi trường cạnh tranh này thúc đẩy tôi nâng cao kỹ năng và mở rộng mạng lưới quan hệ. Năm qua tôi dự nhiều sự kiện kết nối hơn cả thời đại học. Dù việc tìm việc đôi khi căng thẳng, tôi thấy giữ tinh thần tích cực và cởi mở với các khả năng khác nhau đã giúp tôi vượt qua chương mới này của cuộc đời."
      },
      {
        "num": 17,
        "intro": "Listen to a man talk about a promotion campaign for a product and answer the questions below.",
        "questions": [
          {
            "q": "What is the main issue with the product's promotion campaign?",
            "a": "B. They use exaggerated claims",
            "opts": [
              {
                "k": "A",
                "t": "The price is too high"
              },
              {
                "k": "B",
                "t": "They use exaggerated claims"
              },
              {
                "k": "C",
                "t": "It is hard to find"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"the advertisements make exaggerated claims... results are not as powerful as advertised\".<br>• A, C sai: giá và độ khó tìm được nêu ra rồi BÁC BỎ (giá tương đương đối thủ, đã có ở nhiều cửa hàng)."
          },
          {
            "q": "Why is the product struggling to stand out in the market?",
            "a": "B. It is too similar to many existing products",
            "opts": [
              {
                "k": "A",
                "t": "It is more expensive than others"
              },
              {
                "k": "B",
                "t": "It is too similar to many existing products"
              },
              {
                "k": "C",
                "t": "It is only sold online"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"PowerBoost is too similar to many existing products, making it difficult to see what makes it unique\".<br>• A, C sai: giá không phải vấn đề (tương tự đối thủ); đã bán ở nhiều cửa hàng, không chỉ online."
          }
        ],
        "t": "A company recently launched a new fitness supplement, PowerBoost, but its promotion campaign is facing some difficulties. One major issue is that the advertisements make exaggerated claims. The campaign promises that PowerBoost will dramatically increase strength and endurance in just a few days. However, many customers feel the results are not as powerful as advertised. While bold claims can attract attention, they also risk damaging trust if the product does not deliver as expected. Another challenge is that PowerBoost is struggling to stand out in the market. Some may think the issue is pricing, but it is actually similar to its competitors. Others might assume it is hard to find, but it is already available in many stores. The real issue is that PowerBoost is too similar to many existing products, making it difficult for customers to see what makes it unique. To succeed, the company needs to adjust its messaging and find a way to differentiate PowerBoost from other fitness supplements.",
        "trHL": "PowerBoost's promotion is facing difficulties. **One major issue is that the advertisements make exaggerated claims** — promising dramatic results in days, but customers feel results aren't as powerful. Another challenge: some think it's pricing (it's similar to competitors), others think it's hard to find (it's in many stores). **The real issue is that PowerBoost is too similar to many existing products.**",
        "viHL": "Một công ty vừa ra mắt thực phẩm bổ sung thể hình mới, PowerBoost, nhưng chiến dịch quảng bá của nó đang gặp vài khó khăn. Một vấn đề lớn là quảng cáo đưa ra những tuyên bố phóng đại. Chiến dịch hứa PowerBoost sẽ tăng mạnh sức mạnh và sức bền chỉ trong vài ngày. Tuy nhiên, nhiều khách hàng thấy kết quả không mạnh như quảng cáo. Dù những tuyên bố táo bạo có thể thu hút chú ý, chúng cũng có nguy cơ làm mất niềm tin nếu sản phẩm không như kỳ vọng. Thách thức khác là PowerBoost đang khó nổi bật trên thị trường. Vài người có thể nghĩ vấn đề là giá cả, nhưng thật ra giá tương đương đối thủ. Người khác có thể cho là khó tìm mua, nhưng nó đã có ở nhiều cửa hàng. Vấn đề thực sự là PowerBoost quá giống nhiều sản phẩm sẵn có, khiến khách hàng khó thấy điều gì làm nó khác biệt. Để thành công, công ty cần điều chỉnh thông điệp và tìm cách làm PowerBoost khác biệt với các thực phẩm bổ sung khác."
      }
    ]
  },
  {
    "num": 10,
    "p1": [
      {
        "n": 1,
        "q": "Listen to the speaker talking on the radio. What is she talking about?",
        "opts": [
          {
            "k": "A",
            "t": "Her favorite hobby"
          },
          {
            "k": "B",
            "t": "Her journey to work"
          },
          {
            "k": "C",
            "t": "Her weekend plans"
          }
        ],
        "narration": "Every morning, I take the same route to work. I live outside the city, so I need to take a bus first. After that, I get on the train, which is usually pretty crowded. It's a long ride, but I enjoy listening to music while traveling. When I finally reach the station, I walk for about ten minutes. It might sound tiring, but I like this routine because it gives me time to think.",
        "correct": "B",
        "a": "Her journey to work",
        "trHL": "Every morning, I take the same route to work. I live outside the city, so I need to take a bus first. **After that, I get on the train... When I finally reach the station, I walk for about ten minutes.** I like this routine because it gives me time to think.",
        "viHL": "Mỗi sáng tôi đi cùng một tuyến đường đến chỗ làm. Tôi sống ngoài thành phố, nên phải bắt xe buýt trước. **Sau đó tôi lên tàu,** thường khá đông. Chuyến đi dài, nhưng tôi thích nghe nhạc trong lúc di chuyển. **Khi cuối cùng tới ga, tôi đi bộ khoảng mười phút.** Nghe có vẻ mệt, nhưng tôi thích lịch trình này vì nó cho tôi thời gian suy nghĩ. (→ hành trình đi làm)"
      },
      {
        "n": 2,
        "q": "Listen to the conversation about the directions. Where is the library located?",
        "opts": [
          {
            "k": "A",
            "t": "On the left of the square"
          },
          {
            "k": "B",
            "t": "In front of the square"
          },
          {
            "k": "C",
            "t": "Behind the square"
          }
        ],
        "narration": "If you're standing in the square, the library is easy to find. You'll see it on the left side, just past the bakery. It's a big building, so you can't miss it. Some people think it's in front of the square, but it's not. There's a small park in front, though. So, when you get to the square, just look to your left!",
        "correct": "A",
        "a": "On the left of the square",
        "trHL": "If you're standing in the square, the library is easy to find. **You'll see it on the left side, just past the bakery.** Some people think it's in front of the square, but it's not.",
        "viHL": "Nếu bạn đứng ở quảng trường, thư viện rất dễ tìm. **Bạn sẽ thấy nó ở bên trái, ngay sau tiệm bánh.** Đó là tòa nhà lớn nên không thể lẫn được. Vài người tưởng nó ở phía trước quảng trường, nhưng không phải. Phía trước là một công viên nhỏ thôi. Vậy nên, khi tới quảng trường, cứ nhìn sang bên trái! (→ bên trái quảng trường)"
      },
      {
        "n": 3,
        "q": "Listen to the woman talking about her holiday plans. Where is she going next?",
        "opts": [
          {
            "k": "A",
            "t": "The east"
          },
          {
            "k": "B",
            "t": "The north"
          },
          {
            "k": "C",
            "t": "The south"
          }
        ],
        "narration": "I can't wait for my next holiday! This time, I'm heading to the south, where the mountains are. I've never been there before, but I've heard it's beautiful. I'm looking forward to hiking and seeing the snow-covered peaks. It's going to be a nice change from the city. Hopefully, the weather will be perfect!",
        "correct": "C",
        "a": "The south",
        "trHL": "I can't wait for my next holiday! This time, **I'm heading to the south, where the mountains are.** I'm looking forward to hiking and seeing the snow-covered peaks.",
        "viHL": "Tôi nóng lòng chờ kỳ nghỉ tới! Lần này **tôi đi về phía nam, nơi có núi.** Tôi chưa từng đến đó, nhưng nghe nói đẹp lắm. Tôi mong được leo núi và ngắm những đỉnh phủ tuyết. Sẽ là sự đổi gió dễ chịu so với thành phố. Mong là thời tiết sẽ hoàn hảo! (→ phía nam)"
      },
      {
        "n": 4,
        "q": "Listen to a writer talking about her job. What is her first job?",
        "opts": [
          {
            "k": "A",
            "t": "Teacher"
          },
          {
            "k": "B",
            "t": "Doctor"
          },
          {
            "k": "C",
            "t": "Engineer"
          }
        ],
        "narration": "When I was younger, I didn't always dream of being a writer. My first job was actually as a teacher. I taught English to small children, and I loved helping them learn to read and write. It wasn't easy, though. I spent a lot of time grading papers and preparing lessons. But that job taught me how to use words well, and now I write stories for everyone to enjoy.",
        "correct": "A",
        "a": "Teacher",
        "trHL": "When I was younger, I didn't dream of being a writer. **My first job was actually as a teacher. I taught English to small children.**",
        "viHL": "Hồi trẻ, tôi không phải lúc nào cũng mơ làm nhà văn. **Công việc đầu tiên của tôi thực ra là giáo viên. Tôi dạy tiếng Anh cho trẻ nhỏ,** và tôi thích giúp các em học đọc, học viết. Dù vậy cũng không dễ. Tôi dành nhiều thời gian chấm bài và soạn giáo án. Nhưng công việc đó dạy tôi cách dùng ngôn từ khéo léo, và giờ tôi viết truyện cho mọi người đọc. (→ nghề đầu: giáo viên)"
      },
      {
        "n": 5,
        "q": "Listen to the conversation. Who is she taking a photo of?",
        "opts": [
          {
            "k": "A",
            "t": "The boys' and the girls' team"
          },
          {
            "k": "B",
            "t": "The girls' team"
          },
          {
            "k": "C",
            "t": "Sue and"
          }
        ],
        "narration": "Lily I'm just about to take a photo of the girls' team now. They're all lined up and ready, smiling for the camera. I've already taken pictures of the boys earlier, so it's their turn. The coaches will have their photo taken after this. The girls are excited because this picture will be in the school magazine. Alright, everyone, say \"cheese\"!",
        "correct": "B",
        "a": "The girls' team",
        "trHL": "I'm just about to take a photo of the girls' team now. They're all lined up. **I've already taken pictures of the boys earlier, so it's their turn.** The coaches will have their photo taken after this.",
        "viHL": "Tôi sắp chụp ảnh đội nữ bây giờ. Các em đã xếp hàng, sẵn sàng cười trước ống kính. **Tôi chụp đội nam trước rồi, nên giờ đến lượt các em nữ.** Ảnh của huấn luyện viên sẽ chụp sau đó. Các em nữ háo hức vì bức ảnh này sẽ đăng trên tạp chí trường. Rồi, mọi người, nói \"cheese\" nào! (→ đội nữ)"
      },
      {
        "n": 6,
        "q": "Listen to the speaker talking about their weekly schedule. When is the meeting scheduled?",
        "opts": [
          {
            "k": "A",
            "t": "Monday morning"
          },
          {
            "k": "B",
            "t": "Friday evening"
          },
          {
            "k": "C",
            "t": "Wednesday afternoon"
          }
        ],
        "narration": "This week is pretty busy, but the most important thing is the meeting on Wednesday afternoon. We usually have it on Monday, but this time we had to change the day. Wednesday works better because everyone is free. I have a lot to prepare before then, so I'll spend Tuesday getting everything ready. It's a big meeting, and we need to finalize some plans. I'm just glad it's not on Friday, or I'd be too tired!",
        "correct": "C",
        "a": "Wednesday afternoon",
        "trHL": "This week is busy, but the most important thing is **the meeting on Wednesday afternoon.** We usually have it on Monday, but this time we had to change the day. Wednesday works better.",
        "viHL": "Tuần này khá bận, nhưng quan trọng nhất là **cuộc họp vào chiều Thứ Tư.** Bình thường chúng tôi họp Thứ Hai, nhưng lần này phải đổi ngày. Thứ Tư tiện hơn vì ai cũng rảnh. Tôi có nhiều thứ phải chuẩn bị trước đó, nên tôi sẽ dành Thứ Ba để lo mọi thứ. Đây là cuộc họp lớn, và chúng tôi cần chốt vài kế hoạch. Cũng mừng là không phải Thứ Sáu, không thì tôi mệt lử mất! (→ chiều Thứ Tư)"
      },
      {
        "n": 7,
        "q": "Listening to a man talking about his business trip. What does he like in Dubai?",
        "opts": [
          {
            "k": "A",
            "t": "He enjoy the food there"
          },
          {
            "k": "B",
            "t": "He enjoys his job there"
          },
          {
            "k": "C",
            "t": "He enjoys the people there"
          }
        ],
        "narration": "I've been living in Dubai for about two years now, and I really enjoy my work here. It's challenging, but that's what makes it exciting. The company I work for is great, and I get to meet people from all over the world. The food is also amazing, but the work itself is what keeps me happy. I can see myself staying here for a long time because I feel lucky to do what I love.",
        "correct": "B",
        "a": "He enjoys his job there",
        "trHL": "I've been living in Dubai for two years. **The company I work for is great... the work itself is what keeps me happy.** I can see myself staying here because I feel lucky to do what I love.",
        "viHL": "Tôi sống ở Dubai được khoảng hai năm rồi, và tôi rất thích công việc ở đây. Nó nhiều thử thách, nhưng chính điều đó khiến nó hào hứng. **Công ty tôi làm rất tuyệt,** và tôi được gặp người từ khắp nơi trên thế giới. Đồ ăn cũng tuyệt, **nhưng chính công việc mới là điều giữ tôi vui.** Tôi thấy mình sẽ ở đây lâu vì tôi may mắn được làm điều mình yêu. (→ anh ấy thích công việc)"
      },
      {
        "n": 8,
        "q": "Listening to a woman's announcement. Where will they wait for the bus?",
        "opts": [
          {
            "k": "A",
            "t": "Behind the hotel's main entrance"
          },
          {
            "k": "B",
            "t": "By the hotel's main entrance"
          },
          {
            "k": "C",
            "t": "By the hotel's side entrance"
          }
        ],
        "narration": "We'll wait for the bus by the hotel's main entrance. It's the easiest place for the driver to see us. I know some people might think it's behind the hotel, but that's not where the buses usually stop. The side entrance can be confusing, too. So, let's just stand in front and be ready when the bus arrives!",
        "correct": "B",
        "a": "By the hotel's main entrance",
        "trHL": "**We'll wait for the bus by the hotel's main entrance.** It's the easiest place for the driver to see us. Some might think it's behind the hotel, but that's not where buses stop.",
        "viHL": "**Chúng ta sẽ đợi xe buýt ở lối vào chính của khách sạn.** Đó là chỗ tài xế dễ thấy chúng ta nhất. Tôi biết vài người tưởng là phía sau khách sạn, nhưng xe buýt thường không dừng ở đó. Cửa hông cũng dễ gây nhầm lẫn. Vậy nên, mình cứ đứng phía trước và sẵn sàng khi xe tới nhé! (→ lối vào chính)"
      },
      {
        "n": 9,
        "q": "Stephanie is looking for a job taking care of children. How old is she?",
        "opts": [
          {
            "k": "A",
            "t": "21"
          },
          {
            "k": "B",
            "t": "20"
          },
          {
            "k": "C",
            "t": "22"
          }
        ],
        "narration": "Hi, I am Stephanie. I am interested in applying for a job taking care of children. I have three years of experience working with children of different ages, and I am confident in my ability to create a safe and engaging environment for them. I am fluent in both English and French, which allows me to communicate easily with families who speak either language. This year, I am 21 years old, and I am enthusiastic about bringing my skills and energy to a new position.",
        "correct": "A",
        "a": "21",
        "trHL": "I am Stephanie. I am interested in applying for a job taking care of children. I have three years of experience. **This year, I am 21 years old.**",
        "viHL": "Chào, tôi là Stephanie. Tôi muốn ứng tuyển công việc chăm sóc trẻ. Tôi có ba năm kinh nghiệm làm việc với trẻ ở nhiều độ tuổi, và tự tin tạo được môi trường an toàn, thú vị cho các bé. Tôi nói lưu loát cả tiếng Anh và tiếng Pháp, nên dễ giao tiếp với các gia đình dùng một trong hai thứ tiếng. **Năm nay tôi 21 tuổi,** và tôi hào hứng mang kỹ năng cùng năng lượng của mình vào một vị trí mới. (→ 21 tuổi)"
      },
      {
        "n": 10,
        "q": "Listen to a woman giving advice on saving money. What advice does she give to save money?",
        "opts": [
          {
            "k": "A",
            "t": "Buy in bulk"
          },
          {
            "k": "B",
            "t": "Use the public transport"
          },
          {
            "k": "C",
            "t": "Put money into the bank"
          }
        ],
        "narration": "You want to save some money, right? Well, there are a few things you can do. One idea is to buy in bulk, so you pay less for each item. But, the best tip I have is to use public transport instead of driving. It really helps to cut down on gas and parking costs. You could also put some money into the bank to save for later, but start with public transport—it's a big help!",
        "correct": "B",
        "a": "Use the public transport",
        "trHL": "There are a few things you can do to save money. One idea is to buy in bulk. **But, the best tip I have is to use public transport instead of driving.** It cuts down on gas and parking costs.",
        "viHL": "Bạn muốn tiết kiệm tiền phải không? Có vài cách bạn có thể làm. Một ý là mua số lượng lớn để trả ít hơn cho mỗi món. **Nhưng mẹo hay nhất của tôi là dùng phương tiện công cộng thay vì lái xe.** Nó thật sự giúp giảm chi phí xăng và gửi xe. Bạn cũng có thể gửi ít tiền vào ngân hàng để dành, nhưng hãy bắt đầu với phương tiện công cộng — nó giúp ích nhiều lắm! (→ dùng giao thông công cộng)"
      },
      {
        "n": 11,
        "q": "Listen to a teacher talking about meeting preparations. What is the teacher preparing for the meeting now?",
        "opts": [
          {
            "k": "A",
            "t": "Set up the chairs"
          },
          {
            "k": "B",
            "t": "Organize the documents"
          },
          {
            "k": "C",
            "t": "Order the food"
          }
        ],
        "narration": "We have a big meeting coming up next week. There are a few things I still need to do to get ready, for example, I need to set up the chairs for everyone. Then, of course, I have to order the food so we can eat during the break. I'll also organize the documents that we'll need for the discussion. But, food is the priority right now.",
        "correct": "C",
        "a": "Order the food",
        "trHL": "I need to set up the chairs. Then I have to order the food. I'll also organize the documents. **But, food is the priority right now.**",
        "viHL": "Tuần tới chúng tôi có một cuộc họp lớn. Có vài thứ tôi vẫn cần chuẩn bị, ví dụ tôi cần kê ghế cho mọi người. Rồi tất nhiên tôi phải đặt đồ ăn để mọi người ăn trong giờ giải lao. Tôi cũng sẽ sắp xếp các tài liệu cần cho buổi thảo luận. **Nhưng đặt đồ ăn là ưu tiên lúc này.** (→ đặt đồ ăn)"
      },
      {
        "n": 12,
        "q": "Listen to an actor discussing his hobbies. What does the actor like to do in his free time?",
        "opts": [
          {
            "k": "A",
            "t": "Drawing"
          },
          {
            "k": "B",
            "t": "Watching movies"
          },
          {
            "k": "C",
            "t": "Playing sports"
          }
        ],
        "narration": "I don't have much free time with my acting schedule, but when I do, I like to relax. Many people think I spend my free time watching movies, but that's not my favorite hobby. Actually, I love drawing. It helps me clear my mind and get creative. I sometimes play sports too, but drawing is what I enjoy most.",
        "correct": "A",
        "a": "Drawing",
        "trHL": "Many people think I spend my free time watching movies, but that's not my favorite hobby. **Actually, I love drawing. It helps me clear my mind.**",
        "viHL": "Với lịch diễn xuất bận rộn, tôi không có nhiều thời gian rảnh, nhưng khi có, tôi thích thư giãn. Nhiều người tưởng tôi dành thời gian rảnh để xem phim, nhưng đó không phải sở thích tôi thích nhất. **Thật ra tôi thích vẽ. Nó giúp tôi thư thái đầu óc** và khơi nguồn sáng tạo. Đôi khi tôi cũng chơi thể thao, nhưng vẽ mới là điều tôi thích nhất. (→ vẽ)"
      },
      {
        "n": 13,
        "q": "Listen to a principal talking about new school facilities. What new facility will the school have?",
        "opts": [
          {
            "k": "A",
            "t": "a new library"
          },
          {
            "k": "B",
            "t": "a sports field"
          },
          {
            "k": "C",
            "t": "the performance space"
          }
        ],
        "narration": "Our school is getting some exciting new facilities. We already have a library and a sports field, but we're adding something different now. The school will have a new performance space for plays, concerts, and other events. It's going to be a great addition for the students. We're really looking forward to seeing it finished!",
        "correct": "C",
        "a": "The performance space",
        "trHL": "We already have a library and a sports field, but we're adding something different. **The school will have a new performance space for plays, concerts, and other events.**",
        "viHL": "Trường chúng tôi sắp có một số cơ sở vật chất mới thú vị. Chúng tôi đã có thư viện và sân thể thao, nhưng giờ đang bổ sung thứ khác. **Trường sẽ có một không gian biểu diễn mới cho kịch, hòa nhạc và các sự kiện khác.** Đây sẽ là bổ sung tuyệt vời cho học sinh. Chúng tôi rất mong được thấy nó hoàn thành! (→ không gian biểu diễn)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Running)",
      "intro": "Four people are talking about Running. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "prefer running in the street",
          "t": "The city gives me new things to see every time I run. I like the busy streets and different buildings around me. Stopping at traffic lights and watching out for people helps me stay alert. Running in the street is what I love most. I also get to find new places in my city this way. The hard ground makes my legs stronger. It can be a bit dangerous with cars, but that's what makes it exciting for me.",
          "letter": "A",
          "trHL": "The city gives me new things to see every time I run. **Running in the street is what I love most.** The hard ground makes my legs stronger.",
          "viHL": "Thành phố cho tôi thấy điều mới mỗi lần tôi chạy. Tôi thích những con phố nhộn nhịp và các tòa nhà khác nhau quanh mình. Dừng ở đèn giao thông và để ý người qua lại giúp tôi luôn tỉnh táo. **Chạy trên phố là điều tôi thích nhất.** Cách này tôi cũng phát hiện được những chỗ mới trong thành phố. Mặt đường cứng làm chân tôi khỏe hơn. Có xe cộ nên hơi nguy hiểm chút, nhưng chính điều đó khiến tôi thấy phấn khích. (→ chạy trên phố)"
        },
        {
          "label": "Speaker B",
          "answer": "at the seaside",
          "t": "The clean air by the sea makes me feel good and helps clear my head. I enjoy feeling the sand under my feet, which helps make my legs stronger. The sound of the waves makes a nice beat for my run. There's nothing better than running by the seaside. Seeing the sun come up or go down while I run is really pretty. The cool wind from the sea keeps me from getting too hot. And after I'm done, I can jump in the water to cool off.",
          "letter": "B",
          "trHL": "The clean air by the sea makes me feel good. **There's nothing better than running by the seaside.** After I'm done, I can jump in the water.",
          "viHL": "Không khí trong lành bên biển khiến tôi dễ chịu và thư thái đầu óc. Tôi thích cảm giác cát dưới chân, giúp chân tôi khỏe hơn. Tiếng sóng tạo nhịp hay cho buổi chạy. **Không gì tuyệt hơn chạy bộ ở bờ biển.** Ngắm mặt trời mọc hay lặn khi đang chạy thật đẹp. Gió mát từ biển giúp tôi không bị nóng quá. Chạy xong tôi có thể nhảy xuống nước cho mát. (→ ở bờ biển)"
        },
        {
          "label": "Speaker C",
          "answer": "on the running track",
          "t": "The track lets me know exactly how far I've run and helps me set goals. The smooth surface is better for my knees and ankles. There are no bumps or things in the way, so I can focus on how I run. For me, the running track is the best place to run. I can easily see how long each lap takes me. Having other runners around makes me want to try harder. I can run on the track in almost any weather, which is great.",
          "letter": "C",
          "trHL": "The track lets me know exactly how far I've run. **For me, the running track is the best place to run.** I can run there in almost any weather.",
          "viHL": "Đường chạy cho tôi biết chính xác mình đã chạy bao xa và giúp tôi đặt mục tiêu. Bề mặt phẳng tốt hơn cho đầu gối và cổ chân. Không có mô gồ hay chướng ngại, nên tôi tập trung vào dáng chạy. **Với tôi, đường chạy (điền kinh) là nơi chạy tốt nhất.** Tôi dễ dàng thấy mỗi vòng mất bao lâu. Có những người chạy khác quanh mình khiến tôi muốn cố hơn. Tôi có thể chạy trên đường chạy trong gần như mọi thời tiết, thật tuyệt. (→ trên đường chạy)"
        },
        {
          "label": "Speaker D",
          "answer": "in the fitness center",
          "t": "Inside, I don't have to worry about it being too hot, cold, or rainy. I can use the treadmill and other machines to mix up my workout. The soft surface of the treadmill is easier on my knees than the road. I like running in the fitness center best. I can change how steep or fast the treadmill goes to make it more challenging. The machines tell me how fast my heart is beating and how well I'm doing. And when I'm done, I can take a shower and change right there.",
          "letter": "D",
          "trHL": "Inside, I don't have to worry about weather. **I like running in the fitness center best.** The machines tell me how fast my heart is beating.",
          "viHL": "Trong nhà, tôi không phải lo trời quá nóng, lạnh hay mưa. Tôi có thể dùng máy chạy bộ và các máy khác để thay đổi bài tập. Bề mặt mềm của máy chạy nhẹ nhàng hơn cho đầu gối so với mặt đường. **Tôi thích chạy trong trung tâm thể hình nhất.** Tôi có thể chỉnh độ dốc hay tốc độ máy chạy để tăng thử thách. Máy cho tôi biết nhịp tim và thành tích của mình. Xong tôi có thể tắm rửa và thay đồ ngay tại đó. (→ trong phòng tập)"
        }
      ],
      "qnum": 14,
      "pool": [
        "prefer running in the street",
        "at the seaside",
        "on the running track",
        "in the fitness center"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing changes in the workplace. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both the man and the woman.",
      "statements": [
        {
          "text": "Continuity is very important in the workplace.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"continuity is still very important... gives people a sense of security\". Nữ nhấn mạnh sự bất ổn → chỉ Nam."
        },
        {
          "text": "Job security cannot always be guaranteed.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"Job security isn't something we can rely on anymore... risk of layoffs\". Nam thiên về ổn định → chỉ Nữ."
        },
        {
          "text": "Job satisfaction is an important motivator.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"job satisfaction is a huge motivator\"; Nữ \"Absolutely!... it's about feeling fulfilled\" → Both."
        },
        {
          "text": "Technology is good for the entire economy.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"technology... has been a game-changer for the economy\". Nữ không bàn ý này → chỉ Nam."
        }
      ],
      "transcript": "Statement | Answer  Man: It seems like every workplace is going through so many changes lately. But honestly, I think continuity is still very important. When things remain steady, it gives people a sense of security. If everything changes too fast, it's hard for employees to keep up and the organization can lose its way. Continuity is important in keeping everyone focused. Woman: I get where you're coming from, but I feel like these days, nothing is certain. Job security isn't something we can rely on anymore. There's always the risk of layoffs, especially with the economy being unpredictable. People are moving from job to job more than ever before, and you can't always count on staying in one place for long. Man: That's definitely a concern. But regardless of job security or stability, one thing we both can agree on is that job satisfaction is a huge motivator. When people love what they do, they're more likely to stay, even when times get tough. It's the main reason many of us keep pushing through the challenges. Woman: Absolutely! I think when people are satisfied with their work, they're willing to go the extra mile. It's not just about the paycheck; it's about feeling fulfilled. That's what really makes the difference in the workplace. Man: You're right. And another thing that's making a difference is technology. It's been a game-changer for the economy, making things faster and more efficient. The growth we've seen in so many industries is because of how we've embraced new technologies. It's definitely helping businesses thrive.",
      "qnum": 15,
      "trHL": "Man: **I think continuity is still very important. When things remain steady, it gives people a sense of security.** Woman: But these days, nothing is certain. **Job security isn't something we can rely on anymore. There's always the risk of layoffs.** Man: But one thing we both agree on is that **job satisfaction is a huge motivator.** Woman: **Absolutely!... it's about feeling fulfilled.** Man: And another thing making a difference is **technology. It's been a game-changer for the economy.**",
      "viHL": "Nam: Có vẻ như nơi làm việc nào dạo này cũng trải qua nhiều thay đổi. Nhưng thật lòng, tớ nghĩ sự ổn định (liên tục) vẫn rất quan trọng. Khi mọi thứ vững vàng, nó cho người ta cảm giác an toàn. Nếu mọi thứ thay đổi quá nhanh, nhân viên khó theo kịp và tổ chức có thể mất phương hướng. Sự ổn định quan trọng để giữ mọi người tập trung. Nữ: Tớ hiểu ý cậu, nhưng tớ thấy dạo này chẳng có gì chắc chắn. An toàn công việc không còn là thứ ta dựa vào được nữa. Luôn có nguy cơ sa thải, nhất là khi kinh tế khó lường. Người ta nhảy việc nhiều hơn bao giờ hết, và không phải lúc nào cũng trông đợi ở lâu một chỗ được. Nam: Đó chắc chắn là mối lo. Nhưng dù là an toàn hay ổn định công việc, một điều cả hai ta đều đồng ý là sự hài lòng trong công việc là động lực rất lớn. Khi người ta yêu việc mình làm, họ dễ ở lại hơn, kể cả khi khó khăn. Đó là lý do chính nhiều người trong chúng ta vượt qua thử thách. Nữ: Chắc chắn rồi! Tớ nghĩ khi người ta hài lòng với công việc, họ sẵn sàng nỗ lực hơn. Không chỉ vì tiền lương; mà vì cảm giác được thỏa mãn. Đó mới thật sự tạo khác biệt ở nơi làm việc. Nam: Cậu nói đúng. Và một thứ nữa đang tạo khác biệt là công nghệ. Nó là bước ngoặt cho nền kinh tế, khiến mọi thứ nhanh và hiệu quả hơn. Sự tăng trưởng ta thấy ở nhiều ngành là nhờ cách ta đón nhận công nghệ mới. Nó chắc chắn giúp doanh nghiệp phát triển."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to an expert talk about how to manage personal finances and answer the questions below.",
        "questions": [
          {
            "q": "How does the speaker recommend saving money effectively?",
            "a": "B. Organizing their resources more effectively",
            "opts": [
              {
                "k": "A",
                "t": "Spending less on everything"
              },
              {
                "k": "B",
                "t": "Organizing their resources more effectively"
              },
              {
                "k": "C",
                "t": "Winning the lottery"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"set aside a fixed amount every month... automate it... making saving a priority and keeping it consistent\" → tổ chức nguồn lực hiệu quả.<br>• A sai: \"it's not just about cutting back\".<br>• C sai: không nhắc trúng số."
          },
          {
            "q": "Who does the speaker believe can save money most successfully?",
            "a": "A. Get advice from people that have experience",
            "opts": [
              {
                "k": "A",
                "t": "Get advice from people that have experience"
              },
              {
                "k": "B",
                "t": "Only use apps"
              },
              {
                "k": "C",
                "t": "Never spend money"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"get help from people who know more than you... a friend, a family member\".<br>• B sai: ứng dụng hữu ích nhưng không thay được lời khuyên cá nhân.<br>• C sai: không hề nói đừng tiêu tiền."
          }
        ],
        "t": "Good afternoon, everyone! Today, I want to share a few simple tips on how you can manage your personal finances better. Now, I know that saving money can sometimes feel challenging, but there are a few habits that can make it easier. One of the best ways to save effectively is to set aside a fixed amount every month. I recommend you make this a habit. You can even automate it by setting up a transfer from your checking account to your savings account. This way, the money is put aside before you even get a chance to spend it. If you just wait until the end of the month to save whatever is left over, there's a good chance there won't be much left—especially with all the small, unexpected expenses that pop up. So, it's all about making saving a priority and keeping it consistent. Now, when it comes to managing your finances overall, one key piece of advice is to get help from people who know more than you. That could mean speaking with a financial advisor if you're able, but it could also mean getting advice from someone in your life who's really good with money—whether that's a friend, a family member, or even an online resource. You don't have to figure everything out on your own. Learning from others can save you time and help you avoid costly mistakes, especially if you're new to budgeting or long-term planning. Remember, managing money doesn't have to be complicated. By saving regularly and learning from others, you can start to feel more confident about your finances.",
        "trHL": "One of the best ways to save effectively is to **set aside a fixed amount every month... automate it.** It's all about making saving a priority and keeping it consistent. When it comes to managing finances, **one key piece of advice is to get help from people who know more than you** — a financial advisor, a friend, or a family member. Learning from others can save you time.",
        "viHL": "Chào buổi chiều cả nhà! Hôm nay tôi muốn chia sẻ vài mẹo đơn giản giúp bạn quản lý tài chính cá nhân tốt hơn. Tôi biết tiết kiệm tiền đôi khi có vẻ khó, nhưng có vài thói quen giúp việc đó dễ hơn. Một trong những cách tiết kiệm hiệu quả nhất là để riêng một khoản cố định mỗi tháng. Tôi khuyên bạn biến việc này thành thói quen. Bạn thậm chí có thể tự động hóa bằng cách cài chuyển tiền từ tài khoản thanh toán sang tài khoản tiết kiệm. Cách này, tiền được để riêng trước cả khi bạn có dịp tiêu. Nếu chỉ đợi đến cuối tháng để tiết kiệm phần còn lại, nhiều khả năng sẽ chẳng còn bao nhiêu — nhất là với đủ khoản chi nhỏ bất ngờ phát sinh. Vậy nên, tất cả là ở việc ưu tiên tiết kiệm và giữ nó đều đặn. Còn về quản lý tài chính nói chung, một lời khuyên then chốt là nhờ giúp đỡ từ những người hiểu biết hơn bạn. Đó có thể là nói chuyện với chuyên gia tài chính nếu có điều kiện, nhưng cũng có thể là xin lời khuyên từ ai đó trong đời bạn rất giỏi về tiền bạc — dù là bạn bè, người thân, hay cả một nguồn tài nguyên online. Bạn không phải tự mình xoay xở mọi thứ. Học từ người khác có thể tiết kiệm thời gian và giúp bạn tránh những sai lầm tốn kém, nhất là khi bạn mới lập ngân sách hay lên kế hoạch dài hạn. Nhớ rằng, quản lý tiền bạc không nhất thiết phải phức tạp. Bằng cách tiết kiệm đều đặn và học từ người khác, bạn có thể bắt đầu tự tin hơn về tài chính của mình."
      },
      {
        "num": 17,
        "intro": "Listen to a woman talk about security camera and answer the questions below.",
        "questions": [
          {
            "q": "What is the speaker's opinion about security cameras at work?",
            "a": "A. People are unnecessarily worried about them",
            "opts": [
              {
                "k": "A",
                "t": "People are unnecessarily worried about them"
              },
              {
                "k": "B",
                "t": "They invade privacy"
              },
              {
                "k": "C",
                "t": "They should be removed"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"I think people worry too much about it... These cameras aren't there to spy on us\".<br>• B, C sai: người nói cho rằng camera ở khu công cộng, giúp an toàn, không nên gỡ bỏ."
          },
          {
            "q": "How does the speaker suggest people should feel about security cameras at work?",
            "a": "C. People should feel reassured about their presence",
            "opts": [
              {
                "k": "A",
                "t": "Anxious and watched"
              },
              {
                "k": "B",
                "t": "Angry at the company"
              },
              {
                "k": "C",
                "t": "People should feel reassured about their presence"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"Instead of feeling worried, we should feel glad that our company cares about our safety\".<br>• A, B sai: trái ngược — nên yên tâm chứ không lo lắng hay tức giận."
          }
        ],
        "t": "I've noticed that some of my coworkers get a bit nervous about the security cameras in our office. They often say things like, 'It feels like we're being watched all the time,' or 'I don't like feeling like I'm not trusted.' But honestly, I think people worry too much about it. These cameras aren't there to spy on us or catch us doing something wrong. They're actually there to keep us safe. I mean, think about it - if something were to happen, like a theft or an accident, wouldn't you want there to be a record of it? Plus, knowing the cameras are there can actually prevent bad things from happening in the first place. I believe that once people understand the real purpose of these cameras, they'll feel much better about them. Instead of feeling worried, we should feel glad that our company cares about our safety. It's just one more way they're looking out for us while we're at work. You know, I remember when we first got the cameras installed. Some people were really upset about it. But after a while, most of us hardly even notice them anymore. They're just part of the background now. And there have been times when they've been really helpful. Like when someone's bag went missing, the cameras helped us figure out what happened. I think it's important to remember that these cameras are in public areas, not in private spaces like bathrooms or changing rooms. They're not meant to invade our privacy, just to make sure everyone follows the rules and stays safe. In the end, I think having them makes our workplace better for everyone. It's a small thing that can make a big difference in keeping us all secure.",
        "trHL": "Some coworkers get nervous about the security cameras. **But honestly, I think people worry too much about it. These cameras aren't there to spy on us — they're there to keep us safe.** Once people understand the real purpose, **instead of feeling worried, we should feel glad that our company cares about our safety.** They're in public areas, not private spaces.",
        "viHL": "Tôi để ý vài đồng nghiệp hơi lo lắng về camera an ninh trong văn phòng. Họ hay nói kiểu 'Cảm giác như lúc nào cũng bị theo dõi', hay 'Tôi không thích cảm giác không được tin tưởng'. Nhưng thật lòng, tôi nghĩ mọi người lo lắng thái quá. Những camera này không phải để rình rập hay bắt lỗi chúng ta. Chúng thật ra ở đó để giữ chúng ta an toàn. Ý tôi là, thử nghĩ xem — nếu có chuyện xảy ra, như trộm cắp hay tai nạn, chẳng phải bạn muốn có bản ghi lại sao? Hơn nữa, biết có camera có thể ngăn điều xấu xảy ra ngay từ đầu. Tôi tin một khi mọi người hiểu mục đích thực sự của những camera này, họ sẽ thấy dễ chịu hơn nhiều. Thay vì lo lắng, ta nên mừng vì công ty quan tâm đến an toàn của mình. Đó chỉ là một cách nữa họ chăm lo cho ta khi làm việc. Bạn biết đấy, tôi nhớ hồi mới lắp camera. Vài người thật sự khó chịu về việc đó. Nhưng sau một thời gian, hầu hết chúng tôi gần như chẳng để ý nữa. Giờ chúng chỉ là một phần của khung cảnh. Và đã có những lần chúng thật sự hữu ích. Như khi túi của ai đó biến mất, camera giúp chúng tôi tìm ra chuyện gì đã xảy ra. Tôi nghĩ quan trọng là nhớ rằng những camera này ở khu vực công cộng, không phải nơi riêng tư như nhà vệ sinh hay phòng thay đồ. Chúng không nhằm xâm phạm quyền riêng tư, chỉ để đảm bảo mọi người tuân thủ quy tắc và an toàn. Rốt cuộc, tôi nghĩ có chúng khiến nơi làm việc tốt hơn cho tất cả. Một điều nhỏ nhưng có thể tạo khác biệt lớn trong việc giữ an toàn cho chúng ta."
      }
    ]
  },
  {
    "num": 11,
    "p1": [
      {
        "n": 1,
        "q": "A man is planning to buy a new house. What is his biggest problem?",
        "opts": [
          {
            "k": "A",
            "t": "Finding a good location"
          },
          {
            "k": "B",
            "t": "Persuading his family"
          },
          {
            "k": "C",
            "t": "Getting a bank loan"
          }
        ],
        "narration": "Man: I'm planning to buy a new house this year. I've already found a few places with great locations, close to the city centre and near good schools. The prices fit my budget easily, so money isn't really a worry. My biggest problem is persuading my family. My wife loves our old flat and the kids don't want to move, so I still need to convince them.",
        "correct": "B",
        "a": "Persuading his family",
        "trHL": "I've already found a few places with great locations. The prices fit my budget easily. **My biggest problem is persuading my family.**",
        "viHL": "Nam: Năm nay tôi định mua nhà mới. Tôi đã tìm được vài chỗ có vị trí rất đẹp, gần trung tâm và gần trường tốt. Giá cả nằm gọn trong ngân sách, nên tiền không phải là nỗi lo. **Vấn đề lớn nhất của tôi là thuyết phục gia đình.** Vợ tôi rất thích căn hộ cũ và bọn trẻ không muốn chuyển đi, nên tôi vẫn phải thuyết phục họ. (→ thuyết phục gia đình; vị trí và tiền đều đã ổn)"
      },
      {
        "n": 2,
        "q": "How old is the city?",
        "opts": [
          {
            "k": "A",
            "t": "500 years"
          },
          {
            "k": "B",
            "t": "1500 years"
          },
          {
            "k": "C",
            "t": "2000 years"
          }
        ],
        "narration": "Welcome to Rock City, everyone! Because the old town is so well preserved, many visitors wrongly assume that it was built only five hundred years ago. In fact, archaeological research shows that Rock City is 1500 years old. The city got its name from the huge rocks around us, and people built their houses and roads between them.",
        "correct": "B",
        "a": "1500 years",
        "trHL": "Many visitors wrongly assume that it was built only five hundred years ago. **In fact, archaeological research shows that Rock City is 1500 years old.**",
        "viHL": "Chào mừng mọi người đến Rock City! Vì khu phố cổ được giữ gìn rất tốt nên nhiều du khách lầm tưởng nó mới được xây khoảng năm trăm năm trước. **Thực ra, nghiên cứu khảo cổ cho thấy Rock City đã 1500 năm tuổi.** Thành phố được đặt tên theo những tảng đá khổng lồ quanh đây, và người xưa xây nhà, làm đường giữa các tảng đá đó. (→ 1500 năm; 500 năm là bẫy)"
      },
      {
        "n": 3,
        "q": "How much can Max pay for the computer?",
        "opts": [
          {
            "k": "A",
            "t": "200 pounds"
          },
          {
            "k": "B",
            "t": "250 pounds"
          },
          {
            "k": "C",
            "t": "300 pounds"
          }
        ],
        "narration": "Hi, it's Max. I'm calling about the computer you're selling. I really wanted one of the new generation gaming computers, but they cost over three hundred pounds, which is far too expensive for me. I checked my bank account this morning, and I can pay 250 pounds for the computer. Call me back and let me know if that's okay.",
        "correct": "B",
        "a": "250 pounds",
        "trHL": "The new generation gaming computers cost over three hundred pounds, which is far too expensive. **I checked my bank account this morning, and I can pay 250 pounds for the computer.**",
        "viHL": "Chào, Max đây. Mình gọi về cái máy tính bạn đang bán. Mình rất muốn mua một máy chơi game thế hệ mới, nhưng chúng giá hơn ba trăm bảng, quá đắt với mình. **Sáng nay mình đã kiểm tra tài khoản, mình có thể trả 250 bảng cho cái máy tính.** Gọi lại cho mình nhé, xem như vậy được không. (→ 250 bảng; 300 bảng là giá máy mới, quá đắt)"
      },
      {
        "n": 4,
        "q": "Piera and Emma are talking about the picnic. What will they bring to the picnic?",
        "opts": [
          {
            "k": "A",
            "t": "Drinks"
          },
          {
            "k": "B",
            "t": "Games"
          },
          {
            "k": "C",
            "t": "Food"
          }
        ],
        "narration": "Woman: Emma, are we all set for the picnic on Saturday?\nGirl: Almost. Tom promised he would handle all the soft drinks.\nWoman: Great. And Sarah is bringing board games, so we'll have plenty to do.\nGirl: So what should the two of us do?\nWoman: Let's bring food. I'll make sandwiches and you can bring some fruit.\nGirl: Perfect. So we will bring food to the picnic.",
        "correct": "C",
        "a": "Food",
        "trHL": "Tom promised he would handle all the soft drinks. Sarah is bringing board games. **Let's bring food.** So we will bring food to the picnic.",
        "viHL": "Piera: Emma, buổi dã ngoại thứ Bảy chuẩn bị xong chưa?\nEmma: Gần xong rồi. Tom hứa sẽ lo hết nước ngọt.\nPiera: Tuyệt. Còn Sarah mang trò chơi board game, nên sẽ có nhiều thứ để chơi.\nEmma: Vậy hai đứa mình làm gì?\nPiera: **Mình mang đồ ăn đi.** Mình làm bánh mì kẹp, còn cậu mang trái cây nhé.\nEmma: Được. Vậy bọn mình mang đồ ăn. (→ đồ ăn; đồ uống do Tom lo, trò chơi do Sarah mang)"
      },
      {
        "n": 5,
        "q": "Listen to a student talking about his study. What course is the student going to take this year?",
        "opts": [
          {
            "k": "A",
            "t": "Business"
          },
          {
            "k": "B",
            "t": "Languages"
          },
          {
            "k": "C",
            "t": "Computer"
          }
        ],
        "narration": "Hi, I'm Ben. Last year I completed a Business course, and I really enjoyed it. I also thought about taking a Languages course, because it would be useful when I travel. But in the end I decided on something different. I am going to take a Computer course this year, because I want to learn more about technology.",
        "correct": "C",
        "a": "Computer",
        "trHL": "Last year I completed a Business course. I also thought about taking a Languages course. **I am going to take a Computer course this year.**",
        "viHL": "Chào, mình là Ben. Năm ngoái mình đã học xong khóa Kinh doanh và rất thích. Mình cũng từng nghĩ đến khóa Ngoại ngữ vì nó có ích khi đi du lịch. Nhưng cuối cùng mình chọn thứ khác. **Năm nay mình sẽ học khóa Máy tính**, vì mình muốn tìm hiểu thêm về công nghệ. (→ Máy tính; Kinh doanh đã học xong, Ngoại ngữ chỉ là ý định cũ)"
      },
      {
        "n": 6,
        "q": "A girl is talking about a film. What did she like best about the film?",
        "opts": [
          {
            "k": "A",
            "t": "The music"
          },
          {
            "k": "B",
            "t": "The actors"
          },
          {
            "k": "C",
            "t": "The mountain scenes"
          }
        ],
        "narration": "I watched a great film last weekend. The soundtrack music was impressive, and all the actors played their roles very well. But what I liked best about the film were the mountain scenes. They were filmed so beautifully that I felt like I was really there.",
        "correct": "C",
        "a": "The mountain scenes",
        "trHL": "The soundtrack music was impressive, and the actors played their roles very well. **But what I liked best about the film were the mountain scenes.**",
        "viHL": "Cuối tuần trước mình xem một bộ phim rất hay. Nhạc phim ấn tượng, và các diễn viên đều đóng rất tốt. **Nhưng điều mình thích nhất ở bộ phim là những cảnh núi non.** Chúng được quay đẹp đến mức mình cảm thấy như đang thật sự ở đó. (→ cảnh núi; nhạc và diễn viên hay nhưng không phải thích nhất)"
      },
      {
        "n": 7,
        "q": "Two friends are talking about a film. What elements of the film do they agree on?",
        "opts": [
          {
            "k": "A",
            "t": "The actors"
          },
          {
            "k": "B",
            "t": "The ending"
          },
          {
            "k": "C",
            "t": "The story"
          }
        ],
        "narration": "Man: So, what did you think of the film?\nWoman: I wasn't impressed by the actors. They didn't feel natural.\nMan: Really? I thought the actors were brilliant. But the story was a bit slow for me.\nWoman: I disagree, I found the story really interesting.\nMan: Well, at least the ending was great.\nWoman: Yes, I agree. The ending was perfect.",
        "correct": "B",
        "a": "The ending",
        "trHL": "Woman: I wasn't impressed by the actors. Man: I thought the actors were brilliant. Man: **at least the ending was great.** Woman: **Yes, I agree. The ending was perfect.**",
        "viHL": "Nam: Cậu thấy bộ phim thế nào?\nNữ: Tớ không ấn tượng với diễn viên. Họ diễn không tự nhiên.\nNam: Thật à? Tớ thấy diễn viên rất xuất sắc. Nhưng cốt truyện hơi chậm với tớ.\nNữ: Tớ không đồng ý, tớ thấy cốt truyện rất hay.\nNam: Thôi, ít ra **cái kết rất tuyệt.**\nNữ: **Ừ, tớ đồng ý. Cái kết hoàn hảo.** (→ cả hai cùng thích cái kết; diễn viên và cốt truyện thì bất đồng)"
      },
      {
        "n": 8,
        "q": "Listen to a conversation between Douglas and Kay. Why does Douglas call Kay?",
        "opts": [
          {
            "k": "A",
            "t": "To ask for help"
          },
          {
            "k": "B",
            "t": "To say thank you"
          },
          {
            "k": "C",
            "t": "To invite her out"
          }
        ],
        "narration": "Hi Kay, it's Douglas. I'm calling to say thank you for giving me a ride yesterday when my car broke down. I really don't know what I would have done without you. The garage fixed the car this morning, so everything is fine now. Thanks again, and talk to you soon!",
        "correct": "B",
        "a": "To say thank you",
        "trHL": "**I'm calling to say thank you for giving me a ride yesterday.** The garage fixed the car this morning, so everything is fine now.",
        "viHL": "Chào Kay, Douglas đây. **Mình gọi để cảm ơn cậu đã cho mình đi nhờ xe hôm qua** lúc xe mình bị hỏng. Không có cậu chắc mình không biết làm sao. Sáng nay gara đã sửa xong xe rồi, mọi thứ ổn cả. Cảm ơn lần nữa nhé, nói chuyện sau! (→ cảm ơn; không nhờ giúp thêm, không mời đi chơi)"
      },
      {
        "n": 9,
        "q": "Listen to the director talking about sales of his company. How many copies of Freeze Frame magazine were sold?",
        "opts": [
          {
            "k": "A",
            "t": "Exactly 100,000 copies"
          },
          {
            "k": "B",
            "t": "Under 200,000 copies"
          },
          {
            "k": "C",
            "t": "Over 300,000 copies"
          }
        ],
        "narration": "Good morning, everyone. I'm pleased to share this year's sales figures. Our travel journal did well and sold exactly 100,000 copies. But the real success story is our film magazine. Over 300,000 copies of Freeze Frame magazine were sold, which is our best result ever.",
        "correct": "C",
        "a": "Over 300,000 copies",
        "trHL": "Our travel journal sold exactly 100,000 copies. **Over 300,000 copies of Freeze Frame magazine were sold.**",
        "viHL": "Chào buổi sáng mọi người. Tôi vui mừng chia sẻ số liệu bán hàng năm nay. Tạp chí du lịch của chúng ta bán khá tốt, đúng 100.000 bản. Nhưng thành công thật sự là tạp chí điện ảnh. **Hơn 300.000 bản tạp chí Freeze Frame đã được bán ra**, kết quả tốt nhất từ trước đến nay. (→ hơn 300.000; 100.000 là tạp chí du lịch)"
      },
      {
        "n": 10,
        "q": "What did he leave at a friend's house?",
        "opts": [
          {
            "k": "A",
            "t": "Wallet"
          },
          {
            "k": "B",
            "t": "Keys"
          },
          {
            "k": "C",
            "t": "Glasses"
          }
        ],
        "narration": "Man: What a morning! I thought I'd lost my wallet and my keys, and I searched the whole flat for them. In the end, they were inside my coat pocket all along. But I still couldn't read anything, because I left my glasses at my friend's house last night. I'll go and pick them up after work.",
        "correct": "C",
        "a": "Glasses",
        "trHL": "I thought I'd lost my wallet and my keys. They were inside my coat pocket all along. **I left my glasses at my friend's house last night.**",
        "viHL": "Nam: Sáng nay thật là! Tôi tưởng mất ví và chìa khóa, lục tung cả căn hộ. Cuối cùng chúng nằm trong túi áo khoác suốt. Nhưng tôi vẫn không đọc được gì, vì **tôi để quên kính ở nhà bạn tối qua.** Tan làm tôi sẽ qua lấy. (→ kính; ví và chìa khóa ở trong túi áo)"
      },
      {
        "n": 11,
        "q": "Who is she taking a photo of?",
        "opts": [
          {
            "k": "A",
            "t": "Her family"
          },
          {
            "k": "B",
            "t": "The girls' team"
          },
          {
            "k": "C",
            "t": "The coach"
          }
        ],
        "narration": "Woman: Okay, everyone, stand together please. Some of the parents asked me for a group picture of their families, so I'll do that after the match. The coach wants one for himself later too. But right now, I am taking a photo of the girls' team. Everybody smile!",
        "correct": "B",
        "a": "The girls' team",
        "trHL": "Some of the parents asked me for a group picture of their families. The coach wants one for himself later too. **But right now, I am taking a photo of the girls' team.**",
        "viHL": "Nữ: Được rồi, mọi người đứng sát vào nhé. Vài phụ huynh nhờ tôi chụp ảnh nhóm gia đình họ, tôi sẽ chụp sau trận đấu. Huấn luyện viên cũng muốn một tấm cho mình sau. **Nhưng ngay lúc này, tôi đang chụp ảnh đội nữ.** Mọi người cười lên nào! (→ đội nữ; gia đình và HLV là chụp sau)"
      },
      {
        "n": 12,
        "q": "Listen to David talking about the conference. How long did he talk in the speech?",
        "opts": [
          {
            "k": "A",
            "t": "5 minutes"
          },
          {
            "k": "B",
            "t": "15 minutes"
          },
          {
            "k": "C",
            "t": "30 minutes"
          }
        ],
        "narration": "Hi, it's David. The conference yesterday went really well. The main presentation in the morning was given by our director, and it lasted thirty minutes. After that, we had a 5-minute break for coffee. Then it was my turn. I was quite nervous, but I talked for 15 minutes in my speech, exactly as planned, and the audience asked lots of good questions.",
        "correct": "B",
        "a": "15 minutes",
        "trHL": "The main presentation lasted thirty minutes. We had a 5-minute break. **I talked for 15 minutes in my speech**",
        "viHL": "Chào, David đây. Hội thảo hôm qua diễn ra rất tốt. Bài thuyết trình chính buổi sáng do giám đốc trình bày, kéo dài ba mươi phút. Sau đó nghỉ giải lao 5 phút uống cà phê. Rồi đến lượt tôi. Tôi khá hồi hộp, nhưng **tôi đã nói 15 phút trong bài phát biểu của mình**, đúng như dự định, và khán giả hỏi nhiều câu hay. (→ 15 phút; 30 phút là bài thuyết trình chính, 5 phút là giờ nghỉ)"
      },
      {
        "n": 13,
        "q": "A woman is talking about her family's weekends. What does the family do most weekends?",
        "opts": [
          {
            "k": "A",
            "t": "Stay at home"
          },
          {
            "k": "B",
            "t": "Go for a walk"
          },
          {
            "k": "C",
            "t": "Visit relatives"
          }
        ],
        "narration": "Woman: Weekends are special in our house. Sometimes, when the weather is bad, we just stay at home and watch films. If we have a long break, we visit relatives in the countryside. But my family goes for a walk most weekends, usually along the river near our house.",
        "correct": "B",
        "a": "Go for a walk",
        "trHL": "Sometimes we just stay at home. If we have a long break, we visit relatives. **But my family goes for a walk most weekends.**",
        "viHL": "Nữ: Cuối tuần ở nhà tôi rất đặc biệt. Thỉnh thoảng, khi trời xấu, cả nhà chỉ ở nhà xem phim. Nếu được nghỉ dài, chúng tôi về quê thăm họ hàng. **Nhưng hầu hết các cuối tuần, gia đình tôi đi dạo**, thường là dọc bờ sông gần nhà. (→ đi dạo; ở nhà chỉ thỉnh thoảng, thăm họ hàng khi nghỉ dài)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → How they commute to work)",
      "intro": "Four people are talking about how they commute to work. Complete the sentences below. There are TWO extra options that you do not need to use.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "Travels by bus",
          "t": "I used to ride my bicycle to work, but the roads became too dangerous, so I stopped. I also considered getting a train pass, but the station is too far from my house. In the end, I decided to travel by bus. It's slow, but I can sit down and read a book on the way, which I really enjoy.",
          "letter": "A",
          "trHL": "I used to ride my bicycle. I considered getting a train pass, but the station is too far. **In the end, I decided to travel by bus.**",
          "viHL": "Trước đây tôi đạp xe đi làm, nhưng đường xá trở nên quá nguy hiểm nên tôi bỏ. Tôi cũng từng tính mua vé tháng tàu hỏa, nhưng ga quá xa nhà. **Cuối cùng tôi chọn đi xe buýt.** Chậm thật, nhưng tôi được ngồi đọc sách trên đường, tôi rất thích. (→ đi xe buýt)"
        },
        {
          "label": "Speaker B",
          "answer": "Walks with a friend",
          "t": "I gave up my personal car because of the traffic jams, they were driving me crazy. For a while I walked by myself, but honestly it was quite boring. Now I meet my neighbour at the street corner every morning and we walk to the office together. The time passes so quickly when we're chatting.",
          "letter": "B",
          "trHL": "I gave up my personal car. For a while I walked by myself, but it was boring. **Now I meet my neighbour at the street corner every morning and we walk to the office together.**",
          "viHL": "Tôi bỏ đi ô tô riêng vì tắc đường, nó làm tôi phát điên. Có một thời gian tôi đi bộ một mình, nhưng thật sự khá chán. **Giờ sáng nào tôi cũng gặp hàng xóm ở góc phố và chúng tôi cùng đi bộ đến văn phòng.** Vừa đi vừa nói chuyện nên thời gian trôi rất nhanh. (→ đi bộ cùng bạn)"
        },
        {
          "label": "Speaker C",
          "answer": "Drives to work",
          "t": "My office is much too far to walk or cycle. I tried the buses for a few months, but they were always late and crowded. So last year I bought a car, and now I drive to work every day. Parking in the city centre costs me quite a lot, but it's worth it.",
          "letter": "C",
          "trHL": "My office is too far to walk or cycle. The buses were always late and crowded. **So last year I bought a car, and now I drive to work every day.**",
          "viHL": "Văn phòng tôi quá xa để đi bộ hay đạp xe. Tôi đi xe buýt vài tháng, nhưng xe luôn trễ và đông. **Nên năm ngoái tôi mua ô tô, và giờ ngày nào tôi cũng tự lái xe đi làm.** Gửi xe ở trung tâm khá tốn tiền, nhưng đáng. (→ lái xe đi làm)"
        },
        {
          "label": "Speaker D",
          "answer": "Walks alone",
          "t": "Friends keep telling me to try cycling, but I think it's too dangerous in this city. I thought about taking the bus, but in the morning it's full of noisy students. So I just put on my headphones and walk to the office alone. It takes about thirty minutes, and it's my quiet time before work.",
          "letter": "D",
          "trHL": "Friends tell me to try cycling, but it's too dangerous. The bus is full of noisy students. **So I just put on my headphones and walk to the office alone.**",
          "viHL": "Bạn bè cứ khuyên tôi đạp xe, nhưng tôi thấy ở thành phố này quá nguy hiểm. Tôi từng tính đi xe buýt, nhưng buổi sáng xe toàn học sinh ồn ào. **Nên tôi chỉ đeo tai nghe và đi bộ một mình đến văn phòng.** Mất khoảng ba mươi phút, đó là khoảng lặng của tôi trước giờ làm. (→ đi bộ một mình)"
        }
      ],
      "qnum": 14,
      "pool": [
        "Travels by bus",
        "Takes a train",
        "Walks with a friend",
        "Drives to work",
        "Cycles to work",
        "Walks alone"
      ]
    },
    "p3": {
      "intro": "Listen to a conversation between a man and a woman discussing how communities form. Read the statements below and decide who expresses each opinion: the Man (M), the Woman (W), or Both the Man and the Woman (B).",
      "statements": [
        {
          "text": "Community design influences people's behavior",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nữ: \"building design can shape people's behaviors and interactions\"; Nam đồng ý ngay: \"Of course, design matters to a certain degree, and I see why you think so\" → cả hai."
        },
        {
          "text": "Sense of community takes time",
          "answer": "Man",
          "ex": "<b>Nam.</b> Nam: \"creating a genuine sense of community takes time and consistency... You can't rush these things\". Nữ không nói ý này."
        },
        {
          "text": "Work community and social community are the same",
          "answer": "Woman",
          "ex": "<b>Nữ.</b> Nữ: \"work communities and social communities aren't as different as we might think. They are basically the same to me\". Nam phản đối: \"I'm not sure I agree with that at all\"."
        },
        {
          "text": "Technology improves the way community forms",
          "answer": "Woman",
          "ex": "<b>Nữ.</b> Nữ: \"technology has really improved the way community forms nowadays\". Nam hoài nghi: mạng xã hội không thay được gặp mặt trực tiếp → chỉ Nữ."
        }
      ],
      "transcript": "Woman: You know, I believe building design can shape people's behaviors and interactions from the start. When spaces are designed well, people feel comfortable and naturally start connecting.\nMan: Of course, design matters to a certain degree, and I see why you think so. But there's no shortcut. Creating a genuine sense of community takes time and consistency, even in spaces that encourage interaction. You can't rush these things.\nWoman: Maybe. But I also feel that work communities and social communities aren't as different as we might think. They are basically the same to me. Both need spaces that help people feel connected and valued.\nMan: I'm not sure I agree with that at all. Work communities and social communities serve very different purposes. In a social community, people gather because of personal interests, but at work, people connect because of their job roles.\nWoman: Well, I think technology has really improved the way community forms nowadays. It makes connecting so much easier.\nMan: I'm not so sure. Social media can never replace meeting people face to face.",
      "qnum": 18,
      "trHL": "Woman: **building design can shape people's behaviors and interactions** Man: **Of course, design matters to a certain degree, and I see why you think so**\nMan: **Creating a genuine sense of community takes time and consistency**\nWoman: **They are basically the same to me** Man: **I'm not sure I agree with that at all**\nWoman: **technology has really improved the way community forms nowadays** Man: **Social media can never replace meeting people face to face**",
      "viHL": "Nữ: Tôi tin **thiết kế công trình có thể định hình hành vi và cách mọi người tương tác** ngay từ đầu. Không gian thiết kế tốt thì người ta thấy thoải mái và tự nhiên kết nối.\nNam: **Tất nhiên, thiết kế quan trọng ở một mức độ nào đó, và tôi hiểu vì sao chị nghĩ vậy.** Nhưng không có đường tắt. **Xây dựng sự gắn kết cộng đồng thật sự cần thời gian và sự bền bỉ**, kể cả ở những không gian khuyến khích giao lưu. Không thể vội được.\nNữ: Có thể. Nhưng tôi cũng thấy cộng đồng công việc và cộng đồng xã hội không khác nhau như ta nghĩ. **Với tôi chúng về cơ bản là một.** Cả hai đều cần không gian giúp mọi người thấy gắn kết và được trân trọng.\nNam: **Tôi hoàn toàn không đồng ý.** Hai loại cộng đồng phục vụ mục đích rất khác nhau. Cộng đồng xã hội tụ họp vì sở thích riêng, còn ở chỗ làm, người ta kết nối vì vai trò công việc.\nNữ: Tôi nghĩ **công nghệ đã thực sự cải thiện cách cộng đồng hình thành ngày nay.** Kết nối dễ hơn nhiều.\nNam: Tôi không chắc. **Mạng xã hội không bao giờ thay được việc gặp mặt trực tiếp.**"
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a human resources consultant talk at a conference about remote working experiences and answer the questions below.",
        "questions": [
          {
            "q": "How did the female employee feel about her experience working from home?",
            "a": "B. It wasn't as good as she had expected",
            "opts": [
              {
                "k": "A",
                "t": "She found it far more productive than being in the office"
              },
              {
                "k": "B",
                "t": "It wasn't as good as she had expected"
              },
              {
                "k": "C",
                "t": "She decided to quit her job shortly after"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"in reality, it wasn't as good as she had expected\" — cô ấy thấy cô lập và khó tách công việc khỏi việc nhà.<br>• A sai: cô ấy chỉ <i>tưởng</i> sẽ làm hiệu quả hơn (imagined she would be far more productive).<br>• C sai: cô ấy vẫn ở lại công ty (she didn't quit her job)."
          },
          {
            "q": "What conclusion does the speaker reach about remote work setups?",
            "a": "C. It depends on your situation and personality",
            "opts": [
              {
                "k": "A",
                "t": "They are only suitable for senior management roles"
              },
              {
                "k": "B",
                "t": "They will completely replace traditional offices soon"
              },
              {
                "k": "C",
                "t": "It depends on your situation and personality"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"whether remote working succeeds really depends on your situation and personality\".<br>• A, B sai: đó là ý kiến của người khác, diễn giả nói \"neither is true\"."
          }
        ],
        "t": "Consultant: Good afternoon, everyone. Today I'd like to share some real experiences of remote working. One female employee I interviewed was delighted when her company first allowed her to work from home. She imagined she would be far more productive without the noise of the office. But in reality, it wasn't as good as she had expected. She felt isolated, she missed chatting with her colleagues, and she found it hard to separate work from home life. She didn't quit her job, but she now goes back to the office two days a week. Some people say remote work will completely replace traditional offices soon, and others think it only suits senior managers. From my experience, neither is true. Whether remote working succeeds really depends on your situation and personality.",
        "trHL": "She imagined she would be far more productive. **But in reality, it wasn't as good as she had expected.** She didn't quit her job. Some people say remote work will completely replace traditional offices; others think it only suits senior managers. Neither is true. **Whether remote working succeeds really depends on your situation and personality.**",
        "viHL": "Chuyên gia: Chào buổi chiều mọi người. Hôm nay tôi muốn chia sẻ vài trải nghiệm thật về làm việc từ xa. Một nữ nhân viên tôi phỏng vấn rất vui khi công ty lần đầu cho cô làm việc ở nhà. Cô tưởng mình sẽ làm việc hiệu quả hơn nhiều khi không có tiếng ồn văn phòng. **Nhưng thực tế, nó không tốt như cô kỳ vọng.** Cô thấy cô lập, nhớ những lúc trò chuyện với đồng nghiệp và khó tách công việc khỏi cuộc sống gia đình. Cô không nghỉ việc, nhưng giờ mỗi tuần quay lại văn phòng hai ngày. Có người nói làm việc từ xa sẽ sớm thay thế hoàn toàn văn phòng truyền thống, người khác cho rằng nó chỉ hợp với quản lý cấp cao. Theo kinh nghiệm của tôi, cả hai đều không đúng. **Làm việc từ xa thành công hay không thực sự tùy vào hoàn cảnh và tính cách của bạn.**"
      },
      {
        "num": 17,
        "intro": "Listen to a sports marketing expert talk at a seminar about advertising and corporate sponsorship in sports and answer the questions below.",
        "questions": [
          {
            "q": "According to the speaker, what is a major benefit of sports sponsorship for brands?",
            "a": "B. It can help reach new important customers",
            "opts": [
              {
                "k": "A",
                "t": "It lowers the overall cost of traditional advertising"
              },
              {
                "k": "B",
                "t": "It can help reach new important customers"
              },
              {
                "k": "C",
                "t": "It guarantees immediate sales growth across all regions"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"it can help reach new important customers who might otherwise completely ignore traditional media ads\".<br>• A sai: doanh nghiệp bỏ ra hàng triệu (invest millions), không nói rẻ hơn.<br>• C sai: \"it doesn't guarantee immediate sales\"."
          },
          {
            "q": "What concern does the speaker raise regarding large corporate sponsorships?",
            "a": "A. They can generate negative publicity for the sport",
            "opts": [
              {
                "k": "A",
                "t": "They can generate negative publicity for the sport"
              },
              {
                "k": "B",
                "t": "They force professional athletes to alter their training routines"
              },
              {
                "k": "C",
                "t": "They lead to a reduction in live televised matches"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> Khi vận động viên dính scandal hoặc thương hiệu gây tranh cãi mua tên sân, \"it can generate negative publicity for the sport\".<br>• B, C: lịch tập và số trận phát sóng không được nhắc đến."
          }
        ],
        "t": "Expert: I've worked in sports marketing for over fifteen years. Companies invest millions in sponsoring teams and events, so it's certainly not a cheap alternative to traditional advertising. But the biggest advantage is that it can help reach new important customers who might otherwise completely ignore traditional media ads. A fan who skips every TV commercial will still see the logo on their favourite team's shirt every weekend. Of course, sponsorship doesn't guarantee immediate sales; building a brand takes time. There is also a downside. When a sponsored athlete is involved in a scandal, or a controversial brand buys the name of a famous stadium, it can generate negative publicity for the sport, and the fans are often the ones who are upset.",
        "trHL": "Companies invest millions, so it's certainly not a cheap alternative. **But the biggest advantage is that it can help reach new important customers who might otherwise completely ignore traditional media ads.** Sponsorship doesn't guarantee immediate sales. **When a sponsored athlete is involved in a scandal, or a controversial brand buys the name of a famous stadium, it can generate negative publicity for the sport**",
        "viHL": "Chuyên gia: Tôi làm marketing thể thao hơn mười lăm năm. Các công ty bỏ ra hàng triệu để tài trợ đội bóng và sự kiện, nên đây chắc chắn không phải lựa chọn rẻ hơn quảng cáo truyền thống. **Nhưng lợi thế lớn nhất là nó giúp tiếp cận những khách hàng mới quan trọng, những người có thể hoàn toàn phớt lờ quảng cáo trên truyền thông truyền thống.** Một người hâm mộ bỏ qua mọi quảng cáo TV vẫn sẽ thấy logo trên áo đội bóng yêu thích mỗi cuối tuần. Tất nhiên, tài trợ không đảm bảo doanh số tăng ngay; xây dựng thương hiệu cần thời gian. Cũng có mặt trái. **Khi vận động viên được tài trợ dính scandal, hoặc một thương hiệu gây tranh cãi mua tên một sân vận động nổi tiếng, nó có thể tạo ra tin tức tiêu cực cho môn thể thao**, và người hâm mộ thường là người bực bội."
      }
    ]
  },
  {
    "num": 12,
    "p1": [
      {
        "n": 1,
        "q": "A girl is calling her mother. Which dress does she want?",
        "opts": [
          {
            "k": "A",
            "t": "Short and green"
          },
          {
            "k": "B",
            "t": "Long and red"
          },
          {
            "k": "C",
            "t": "Short and red"
          }
        ],
        "narration": "Girl: Hi Mum, I'm at the shop now. I tried on the short green dress, but it felt a bit tight. There's also a short red one, but it's too informal for tonight's gala. So I've decided. The long and red dress is the one I want. Can you lend me a little money for it?",
        "correct": "B",
        "a": "Long and red",
        "trHL": "The short green dress felt a bit tight. The short red one is too informal for tonight's gala. **The long and red dress is the one I want.**",
        "viHL": "Con gái: Mẹ ơi, con đang ở cửa hàng. Con mặc thử chiếc váy ngắn màu xanh lá nhưng hơi chật. Còn một chiếc ngắn màu đỏ, nhưng quá giản dị cho buổi dạ tiệc tối nay. Nên con quyết rồi. **Chiếc váy dài màu đỏ là cái con muốn.** Mẹ cho con mượn ít tiền nhé? (→ dài và đỏ)"
      },
      {
        "n": 2,
        "q": "A woman is talking about her weekends. What did she do last week?",
        "opts": [
          {
            "k": "A",
            "t": "Went to the beach"
          },
          {
            "k": "B",
            "t": "Visited friends"
          },
          {
            "k": "C",
            "t": "Stayed at home"
          }
        ],
        "narration": "Woman: I usually love going out at the weekend. A couple of weeks back, we drove down to the coast and spent the whole day on the sand. Last weekend, I had fully intended to visit my friends in the city, but I caught the flu. So I stayed at home the whole time to rest.",
        "correct": "C",
        "a": "Stayed at home",
        "trHL": "A couple of weeks back, we drove down to the coast. Last weekend, I had fully intended to visit my friends, but I caught the flu. **So I stayed at home the whole time to rest.**",
        "viHL": "Nữ: Tôi thường rất thích ra ngoài vào cuối tuần. Vài tuần trước, chúng tôi lái xe ra bờ biển và ở trên bãi cát cả ngày. Cuối tuần trước, tôi đã định đi thăm bạn bè trong thành phố, nhưng tôi bị cúm. **Nên tôi ở nhà suốt để nghỉ ngơi.** (→ ở nhà; biển là vài tuần trước, thăm bạn chỉ là dự định)"
      },
      {
        "n": 3,
        "q": "Listen to a saleswoman talking about a property. Which room is the largest?",
        "opts": [
          {
            "k": "A",
            "t": "Living room"
          },
          {
            "k": "B",
            "t": "Kitchen"
          },
          {
            "k": "C",
            "t": "Bedroom"
          }
        ],
        "narration": "Woman: Welcome to the house. As you can see, the living room has plenty of space for a big family, and the main bedroom is a decent size too. But the best part is at the back. The previous owners built an extension, so the kitchen is now officially the largest room in the house.",
        "correct": "B",
        "a": "Kitchen",
        "trHL": "The living room has plenty of space, and the main bedroom is a decent size too. **The previous owners built an extension, so the kitchen is now officially the largest room in the house.**",
        "viHL": "Nữ: Chào mừng đến với ngôi nhà. Như anh chị thấy, phòng khách đủ rộng cho cả gia đình lớn, và phòng ngủ chính cũng khá rộng. Nhưng phần tuyệt nhất ở phía sau. **Chủ cũ đã xây thêm phần mở rộng, nên giờ bếp chính thức là phòng rộng nhất nhà.** (→ bếp)"
      },
      {
        "n": 4,
        "q": "Two friends are talking about their trip. What will the weather be like?",
        "opts": [
          {
            "k": "A",
            "t": "Hot and sunny"
          },
          {
            "k": "B",
            "t": "Cold and wet"
          },
          {
            "k": "C",
            "t": "Warm and windy"
          }
        ],
        "narration": "Man: Have you checked the weather for our trip?\nWoman: Yes, and it's not great news. I was certainly hoping for hot and sunny days at the lake.\nMan: So what does the forecast say?\nWoman: Cold air is coming down from the north, so it will be cold and wet all weekend. We'd better pack our raincoats.",
        "correct": "B",
        "a": "Cold and wet",
        "trHL": "I was certainly hoping for hot and sunny days. **Cold air is coming down from the north, so it will be cold and wet all weekend.**",
        "viHL": "Nam: Cậu xem thời tiết cho chuyến đi chưa?\nNữ: Rồi, tin không vui lắm. Tớ đã rất mong có những ngày nắng nóng ở hồ.\nNam: Thế dự báo nói gì?\nNữ: **Không khí lạnh tràn xuống từ phía bắc, nên cả cuối tuần sẽ lạnh và ẩm ướt.** Mình nên mang áo mưa. (→ lạnh và ướt; nắng nóng chỉ là mong muốn)"
      },
      {
        "n": 5,
        "q": "A customer is calling a department store. Which number to press in order to buy a computer?",
        "opts": [
          {
            "k": "A",
            "t": "One"
          },
          {
            "k": "B",
            "t": "Two"
          },
          {
            "k": "C",
            "t": "Three"
          }
        ],
        "narration": "Thank you for calling City Department Store. For clothing and fashion, press one. For home appliances, such as fridges and washing machines, press two. To purchase laptops, desktops and other electronic devices, press three. To speak to a member of staff, please stay on the line.",
        "correct": "C",
        "a": "Three",
        "trHL": "For clothing and fashion, press one. For home appliances, press two. **To purchase laptops, desktops and other electronic devices, press three.**",
        "viHL": "Cảm ơn quý khách đã gọi đến Cửa hàng bách hóa City. Quần áo và thời trang, bấm phím một. Đồ gia dụng như tủ lạnh, máy giặt, bấm phím hai. **Để mua máy tính xách tay, máy tính để bàn và thiết bị điện tử khác, bấm phím ba.** Để gặp nhân viên, vui lòng giữ máy. (→ phím ba)"
      },
      {
        "n": 6,
        "q": "A girl is talking about her journey to school. How does she go to school?",
        "opts": [
          {
            "k": "A",
            "t": "By bus"
          },
          {
            "k": "B",
            "t": "On foot"
          },
          {
            "k": "C",
            "t": "By bicycle"
          }
        ],
        "narration": "Girl: Last semester I used to cycle to school, but my bike broke down and it's too expensive to fix. My classmates suggested taking the bus, but it's always overcrowded in the morning. So I walk to school every day now. It only takes twenty minutes.",
        "correct": "B",
        "a": "On foot",
        "trHL": "I used to cycle to school, but my bike broke down. My classmates suggested taking the bus, but it's always overcrowded. **So I walk to school every day now.**",
        "viHL": "Cô gái: Học kỳ trước mình đạp xe đi học, nhưng xe bị hỏng và sửa thì quá đắt. Các bạn cùng lớp gợi ý đi xe buýt, nhưng buổi sáng xe luôn quá đông. **Nên giờ ngày nào mình cũng đi bộ đến trường.** Chỉ mất hai mươi phút. (→ đi bộ)"
      },
      {
        "n": 7,
        "q": "Jana is talking to her friend. What does Jana's sister look like?",
        "opts": [
          {
            "k": "A",
            "t": "Tall"
          },
          {
            "k": "B",
            "t": "Slim"
          },
          {
            "k": "C",
            "t": "Short"
          }
        ],
        "narration": "Woman: You'll meet Jana's sister at the party tonight. People often assume she looks just like Jana, tall and slim, but actually they're very different. Jana's sister is quite short, with curly brown hair, and she'll probably be wearing glasses.",
        "correct": "C",
        "a": "Short",
        "trHL": "People often assume she looks just like Jana, tall and slim. **Jana's sister is quite short**",
        "viHL": "Nữ: Tối nay cậu sẽ gặp chị gái của Jana ở bữa tiệc. Người ta hay nghĩ cô ấy giống Jana, cao và mảnh khảnh, nhưng thật ra hai người rất khác nhau. **Chị của Jana khá thấp**, tóc nâu xoăn, và có lẽ sẽ đeo kính. (→ thấp; cao và mảnh là suy đoán sai)"
      },
      {
        "n": 8,
        "q": "Linda is talking about her sister. What does she have for lunch?",
        "opts": [
          {
            "k": "A",
            "t": "Coffee"
          },
          {
            "k": "B",
            "t": "Juice"
          },
          {
            "k": "C",
            "t": "Tea"
          }
        ],
        "narration": "Woman: My sister and I had lunch with some friends yesterday. Most of my friends opted for iced coffee or juice, because it was such a hot day. But not my sister. She drinks tea with every lunch. It's her go-to beverage, whatever the weather.",
        "correct": "C",
        "a": "Tea",
        "trHL": "Most of my friends opted for iced coffee or juice. **She drinks tea with every lunch. It's her go-to beverage**",
        "viHL": "Nữ: Hôm qua em gái tôi và tôi ăn trưa với vài người bạn. Hầu hết bạn tôi chọn cà phê đá hoặc nước ép vì trời quá nóng. Nhưng em gái tôi thì không. **Bữa trưa nào em ấy cũng uống trà. Đó là đồ uống quen thuộc của em ấy**, dù thời tiết thế nào. (→ trà)"
      },
      {
        "n": 9,
        "q": "A professor is talking to his student. What does the professor ask his student to do?",
        "opts": [
          {
            "k": "A",
            "t": "Submit the essay early"
          },
          {
            "k": "B",
            "t": "Speak at the conference"
          },
          {
            "k": "C",
            "t": "Join a new research club"
          }
        ],
        "narration": "Man: Anna, I've read your essay on climate change, and it's excellent. Rather than just submitting it for a grade, I think more people should hear your ideas. So I'd like you to speak at the annual conference next month. Would you be interested?",
        "correct": "B",
        "a": "Speak at the conference",
        "trHL": "Rather than just submitting it for a grade, I think more people should hear your ideas. **So I'd like you to speak at the annual conference next month.**",
        "viHL": "Nam: Anna, thầy đã đọc bài luận về biến đổi khí hậu của em, rất xuất sắc. Thay vì chỉ nộp để lấy điểm, thầy nghĩ nên có nhiều người nghe ý tưởng của em hơn. **Nên thầy muốn em phát biểu tại hội nghị thường niên tháng sau.** Em có muốn không? (→ phát biểu ở hội nghị)"
      },
      {
        "n": 10,
        "q": "A man and a woman are talking about their old school days. What was the man's favorite thing about school?",
        "opts": [
          {
            "k": "A",
            "t": "Sports activities"
          },
          {
            "k": "B",
            "t": "History classes"
          },
          {
            "k": "C",
            "t": "Art lessons"
          }
        ],
        "narration": "Woman: Do you miss school?\nMan: Sometimes. Most of my peers were obsessed with sports activities, but I was never very good at football. I also spent considerable time in the art workshops, which were fun. But history classes were definitely my favorite. I loved learning about the past.",
        "correct": "B",
        "a": "History classes",
        "trHL": "Most of my peers were obsessed with sports activities. I also spent considerable time in the art workshops. **But history classes were definitely my favorite.**",
        "viHL": "Nữ: Cậu có nhớ thời đi học không?\nNam: Thỉnh thoảng. Hầu hết bạn bè tớ mê các hoạt động thể thao, nhưng tớ chẳng giỏi bóng đá. Tớ cũng dành khá nhiều thời gian ở các buổi học vẽ, cũng vui. **Nhưng tớ thích nhất chắc chắn là giờ lịch sử.** Tớ rất thích tìm hiểu về quá khứ. (→ giờ lịch sử)"
      },
      {
        "n": 11,
        "q": "Listen to a radio man talking about a new popular song. Which is the most attractive part of the song?",
        "opts": [
          {
            "k": "A",
            "t": "The melody"
          },
          {
            "k": "B",
            "t": "The rhythm"
          },
          {
            "k": "C",
            "t": "The words"
          }
        ],
        "narration": "Man: This week's number one is a new song from a young band. Listeners immediately praise its catchy melody, and the upbeat drum rhythm makes you want to dance. But in my opinion, the most attractive part of the song are the words. They tell a beautiful story about growing up.",
        "correct": "C",
        "a": "The words",
        "trHL": "Listeners immediately praise its catchy melody, and the upbeat drum rhythm makes you want to dance. **But in my opinion, the most attractive part of the song are the words.**",
        "viHL": "Nam: Bài số một tuần này là ca khúc mới của một ban nhạc trẻ. Người nghe khen ngay giai điệu bắt tai, và nhịp trống sôi động khiến bạn muốn nhảy. **Nhưng theo tôi, phần hấp dẫn nhất của bài hát là lời.** Lời kể một câu chuyện đẹp về tuổi trưởng thành. (→ lời bài hát)"
      },
      {
        "n": 12,
        "q": "A man is talking about the environment of the countryside. What is the main cause of poor air quality?",
        "opts": [
          {
            "k": "A",
            "t": "Industrial factories"
          },
          {
            "k": "B",
            "t": "Vehicle emissions"
          },
          {
            "k": "C",
            "t": "Fires from the countryside"
          }
        ],
        "narration": "Man: People often think the countryside always has clean air, unlike cities full of vehicle emissions and industrial factories. But that's not always true here. In the dry season, farmers burn their fields after the harvest, and the main cause of poor air quality in our area comes from fires from the countryside.",
        "correct": "C",
        "a": "Fires from the countryside",
        "trHL": "Unlike cities full of vehicle emissions and industrial factories. **the main cause of poor air quality in our area comes from fires from the countryside.**",
        "viHL": "Nam: Người ta hay nghĩ nông thôn lúc nào cũng có không khí sạch, không như thành phố đầy khí thải xe cộ và nhà máy. Nhưng ở đây không hẳn vậy. Mùa khô, nông dân đốt đồng sau thu hoạch, và **nguyên nhân chính khiến không khí ô nhiễm ở vùng chúng tôi là lửa đốt ở nông thôn.** (→ lửa ở nông thôn)"
      },
      {
        "n": 13,
        "q": "A person calls a friend about his new car. What is the price of the small car?",
        "opts": [
          {
            "k": "A",
            "t": "2,500 pounds"
          },
          {
            "k": "B",
            "t": "3,250 pounds"
          },
          {
            "k": "C",
            "t": "4,000 pounds"
          }
        ],
        "narration": "Man: Hi Tom, I've been to the car dealer today. I really liked a luxurious sports sedan, but it costs 4,000 pounds, which is way over my budget. Then the dealer showed me a compact city model. It's perfect for me, and the price of the small car is 3,250 pounds. I think I'll buy it this weekend.",
        "correct": "B",
        "a": "3,250 pounds",
        "trHL": "A luxurious sports sedan costs 4,000 pounds, which is way over my budget. **the price of the small car is 3,250 pounds.**",
        "viHL": "Nam: Chào Tom, hôm nay tớ đến đại lý ô tô. Tớ rất thích một chiếc sedan thể thao sang trọng, nhưng giá 4.000 bảng, vượt xa ngân sách. Rồi người bán cho tớ xem một mẫu xe nhỏ đi phố. Rất hợp với tớ, và **giá chiếc xe nhỏ là 3.250 bảng.** Chắc cuối tuần này tớ mua. (→ 3.250 bảng; 4.000 là xe thể thao)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Experience at a restaurant)",
      "intro": "Four people are talking about their recent experience at a restaurant. Complete the sentences below. There are TWO extra options that you do not need to use.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "was hungry after dinner",
          "t": "I went to that new Italian place downtown last Friday night with my family. The menu looked amazing, though the prices were definitely higher than what I usually pay. The waiter was nice enough to offer us a free slice of cake at the end, but the main courses were ridiculously small. We spent a lot of money, but the portions just weren't enough. In the end, she was hungry after dinner, and we actually had to buy some sandwiches on the way home.",
          "letter": "A",
          "trHL": "The prices were definitely higher than what I usually pay. The waiter was nice enough to offer us a free slice of cake. **the main courses were ridiculously small.** **In the end, she was hungry after dinner**",
          "viHL": "Tối thứ Sáu tuần trước tôi cùng gia đình đến quán Ý mới ở trung tâm. Thực đơn trông rất hấp dẫn, dù giá chắc chắn cao hơn mức tôi thường trả. Người phục vụ tử tế mời chúng tôi một miếng bánh miễn phí lúc cuối, nhưng **các món chính nhỏ đến mức buồn cười.** Chúng tôi tốn nhiều tiền mà khẩu phần không đủ. **Cuối cùng, ăn xong vẫn đói**, và chúng tôi còn phải mua bánh mì kẹp trên đường về. (→ đói sau bữa tối; giá cao và bánh tặng là bẫy)"
        },
        {
          "label": "Speaker B",
          "answer": "ordered the wrong food",
          "t": "I booked a table at a seafood restaurant to celebrate my promotion. The lighting was terrible, and I accidentally pointed to the wrong line on the menu because it was in French, so she ordered the wrong food by mistake. I ended up with a plate of raw oysters instead of the grilled fish I wanted. The waiter offered to replace it or give me a free dessert, but I was too embarrassed to say anything and just ate it anyway.",
          "letter": "B",
          "trHL": "**I accidentally pointed to the wrong line on the menu because it was in French, so she ordered the wrong food by mistake.** I ended up with a plate of raw oysters instead of the grilled fish. The waiter offered to replace it or give me a free dessert",
          "viHL": "Tôi đặt bàn ở một nhà hàng hải sản để mừng được thăng chức. Ánh sáng rất tệ, và **tôi lỡ chỉ vào nhầm dòng trên thực đơn vì nó viết bằng tiếng Pháp, nên gọi nhầm món.** Tôi nhận một đĩa hàu sống thay vì món cá nướng mình muốn. Người phục vụ đề nghị đổi món hoặc tặng món tráng miệng miễn phí, nhưng tôi ngại quá nên không nói gì và cứ thế ăn. (→ gọi nhầm món; món tráng miệng miễn phí chỉ là lời đề nghị, bị từ chối)"
        },
        {
          "label": "Speaker C",
          "answer": "watched a nice performance",
          "t": "My husband took me to an upscale bistro near the bay for our anniversary. The meal was quite expensive, and we waited over 40 minutes for our steaks to arrive. However, just as we were getting a bit impatient, a local acoustic band took the stage near our table. They played classic jazz tunes for an hour, and she watched a nice performance that completely made up for the slow service and turned the whole evening into a wonderful memory.",
          "letter": "C",
          "trHL": "The meal was quite expensive, and we waited over 40 minutes. **a local acoustic band took the stage near our table. They played classic jazz tunes for an hour**",
          "viHL": "Chồng tôi đưa tôi đến một quán bistro sang trọng gần vịnh nhân kỷ niệm ngày cưới. Bữa ăn khá đắt, và chúng tôi chờ hơn 40 phút mới có món bít tết. Tuy nhiên, đúng lúc chúng tôi bắt đầu sốt ruột, **một ban nhạc acoustic địa phương lên sân khấu gần bàn chúng tôi. Họ chơi nhạc jazz cổ điển suốt một tiếng**, màn biểu diễn hay bù lại hoàn toàn cho việc phục vụ chậm và biến cả buổi tối thành kỷ niệm tuyệt vời. (→ xem biểu diễn hay; giá đắt và chờ lâu là bẫy)"
        },
        {
          "label": "Speaker D",
          "answer": "met successful staff",
          "t": "I decided to try a trendy sushi bar that everyone has been talking about on social media. I was worried the staff might be arrogant or inexperienced because the place was so crowded. To my surprise, the young waiter who served us was incredible. He had won several international hospitality awards and had recently opened his own chain. It was inspiring to chat with him, because she met successful staff who really knew how to run a top-class business.",
          "letter": "D",
          "trHL": "I was worried the staff might be arrogant or inexperienced. **the young waiter who served us was incredible. He had won several international hospitality awards and had recently opened his own chain.**",
          "viHL": "Tôi quyết định thử một quán sushi đang hot mà ai cũng bàn tán trên mạng xã hội. Tôi lo nhân viên sẽ kiêu ngạo hoặc thiếu kinh nghiệm vì quán quá đông. Bất ngờ là **anh phục vụ trẻ phục vụ chúng tôi rất xuất sắc. Anh từng đoạt nhiều giải thưởng quốc tế về ngành dịch vụ khách sạn - nhà hàng và vừa mở chuỗi nhà hàng riêng.** Trò chuyện với anh rất truyền cảm hứng vì được gặp một người thành đạt thật sự biết cách điều hành một doanh nghiệp đẳng cấp. (→ gặp nhân viên thành đạt)"
        }
      ],
      "qnum": 14,
      "pool": [
        "met successful staff",
        "watched a nice performance",
        "ordered the wrong food",
        "complained about the high prices",
        "received a free dessert",
        "was hungry after dinner"
      ]
    },
    "p3": {
      "intro": "Listen to a conversation between a man and a woman discussing local cultural events. Read the statements below and decide who expresses each opinion: the Man (M), the Woman (W), or Both the Man and the Woman (B).",
      "statements": [
        {
          "text": "Exhibitions should be different and diverse",
          "answer": "Man",
          "ex": "<b>Nam.</b> Nam: \"exhibitions should be different and diverse... showcase novel ideas\". Nữ không hoàn toàn đồng ý: \"they don't have to be so new\"."
        },
        {
          "text": "Traditional customs are gradually losing their significance",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nữ: \"traditions are gradually losing their significance\"; Nam: \"I couldn't agree more on that point\"."
        },
        {
          "text": "Local festivals will disappear soon in the near future",
          "answer": "Woman",
          "ex": "<b>Nữ.</b> Nữ: \"local festivals will disappear soon in the near future\". Nam phản bác và đề xuất cải tiến lễ hội."
        },
        {
          "text": "Schools are important to shaping future generations",
          "answer": "Woman",
          "ex": "<b>Nữ.</b> Nữ: \"schools are important to shaping future generations\". Nam cho rằng trách nhiệm chính thuộc về cha mẹ và gia đình."
        }
      ],
      "transcript": "Man: I went to the new exhibition at the town hall last weekend. Honestly, I think exhibitions should be different and diverse. They need to showcase novel ideas, or people just won't come.\nWoman: I don't completely agree. A good exhibition doesn't have to be so new. Sometimes people enjoy seeing familiar things presented well. What worries me more is that traditions are gradually losing their significance in our town.\nMan: I couldn't agree more on that point. Traditions are indeed losing their touch, especially with young people.\nWoman: Exactly. I'm afraid local festivals will disappear soon in the near future. Fewer people come every year.\nMan: I don't think so. If we improve the festivals, add music and activities for families, people will come back.\nWoman: Maybe. But I believe schools are important to shaping future generations. They should teach children about local culture and identity.\nMan: I see it differently. That responsibility mainly lies with parents and families, not schools.",
      "qnum": 18,
      "trHL": "Man: **exhibitions should be different and diverse** Woman: **A good exhibition doesn't have to be so new**\nWoman: **traditions are gradually losing their significance** Man: **I couldn't agree more on that point**\nWoman: **I'm afraid local festivals will disappear soon in the near future** Man: **I don't think so**\nWoman: **schools are important to shaping future generations** Man: **That responsibility mainly lies with parents and families**",
      "viHL": "Nam: Cuối tuần trước tôi đi xem triển lãm mới ở tòa thị chính. Thật lòng, tôi nghĩ **triển lãm nên khác biệt và đa dạng.** Phải giới thiệu ý tưởng mới, không thì chẳng ai đến.\nNữ: Tôi không hoàn toàn đồng ý. **Một triển lãm hay không nhất thiết phải quá mới.** Đôi khi người ta thích xem những thứ quen thuộc được trình bày đẹp. Điều tôi lo hơn là **các truyền thống đang dần mất đi ý nghĩa** ở thị trấn mình.\nNam: **Tôi hoàn toàn đồng ý điểm này.** Truyền thống đúng là đang phai nhạt, nhất là với giới trẻ.\nNữ: Đúng vậy. **Tôi sợ các lễ hội địa phương sẽ sớm biến mất trong tương lai gần.** Năm nào người đến cũng ít hơn.\nNam: **Tôi không nghĩ vậy.** Nếu cải tiến lễ hội, thêm âm nhạc và hoạt động cho gia đình, người ta sẽ quay lại.\nNữ: Có thể. Nhưng tôi tin **trường học quan trọng trong việc định hình thế hệ tương lai.** Trường nên dạy trẻ về văn hóa và bản sắc địa phương.\nNam: Tôi nghĩ khác. **Trách nhiệm đó chủ yếu thuộc về cha mẹ và gia đình**, không phải trường học."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a productivity expert talk at a seminar about workplace productivity and answer the questions below.",
        "questions": [
          {
            "q": "What does the speaker conclude about effective time management?",
            "a": "B. It is the best way to maximize productivity",
            "opts": [
              {
                "k": "A",
                "t": "It comes naturally to most successful business leaders"
              },
              {
                "k": "B",
                "t": "It is the best way to maximize productivity"
              },
              {
                "k": "C",
                "t": "It matters less than working longer hours"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"effective time management is the best way to maximize productivity\".<br>• A sai: diễn giả nói nó <i>không</i> tự nhiên mà có, kể cả với lãnh đạo thành công.<br>• C sai: làm thêm giờ không phải là cách. <i>(Trên web, đáp án B và C bị lỗi chữ; đáp án đúng giữ nguyên là B.)</i>"
          },
          {
            "q": "What is highlighted regarding the implementation of modern time-saving techniques?",
            "a": "A. Using them effectively requires effort",
            "opts": [
              {
                "k": "A",
                "t": "Using them effectively requires effort"
              },
              {
                "k": "B",
                "t": "They rely heavily on sophisticated digital applications"
              },
              {
                "k": "C",
                "t": "They guarantee immediate stress reduction in the office"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"using them effectively requires effort and self-discipline\".<br>• B sai: nhiều người tải ứng dụng nhưng vô ích nếu thiếu nỗ lực.<br>• C sai: \"there is no guarantee of immediate stress reduction\"."
          }
        ],
        "t": "Expert: Many people believe that good time management comes naturally to successful business leaders. It doesn't. They learn it, just like everyone else. And working longer hours is not the answer either. After years of research, my conclusion is simple: effective time management is the best way to maximize productivity. However, putting modern time-saving techniques into practice is not easy. Using them effectively requires effort and self-discipline. Many people download digital apps, but without real effort, the apps make no difference. And there is no guarantee of immediate stress reduction in the office; the benefits come slowly.",
        "trHL": "Good time management comes naturally to successful business leaders. It doesn't. **effective time management is the best way to maximize productivity.** **Using them effectively requires effort and self-discipline.** Many people download digital apps, but without real effort, the apps make no difference. There is no guarantee of immediate stress reduction.",
        "viHL": "Chuyên gia: Nhiều người tin rằng quản lý thời gian tốt là điều tự nhiên có ở các lãnh đạo doanh nghiệp thành công. Không phải vậy. Họ học nó, như mọi người khác. Và làm việc nhiều giờ hơn cũng không phải là giải pháp. Sau nhiều năm nghiên cứu, kết luận của tôi rất đơn giản: **quản lý thời gian hiệu quả là cách tốt nhất để tối đa năng suất.** Tuy nhiên, áp dụng các kỹ thuật tiết kiệm thời gian hiện đại không dễ. **Dùng chúng hiệu quả đòi hỏi nỗ lực và kỷ luật bản thân.** Nhiều người tải ứng dụng, nhưng thiếu nỗ lực thật sự thì ứng dụng chẳng tạo ra khác biệt. Và không có gì đảm bảo giảm căng thẳng ngay ở văn phòng; lợi ích đến từ từ."
      },
      {
        "num": 17,
        "intro": "Listen to an art critic talk at a museum lecture about the recent exhibition by James Panos and answer the questions below.",
        "questions": [
          {
            "q": "How does the speaker describe the overall mood of James Panos's artwork?",
            "a": "A. James Panos's paintings would be characterized by sadness",
            "opts": [
              {
                "k": "A",
                "t": "James Panos's paintings would be characterized by sadness"
              },
              {
                "k": "B",
                "t": "They reflect vibrant energy and optimism"
              },
              {
                "k": "C",
                "t": "They focus on abstract political satire"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"his paintings would be characterized by sadness\", thể hiện qua tông xám và xanh thẫm.<br>• B sai: tươi sáng, lạc quan là tranh của các họa sĩ cùng thời (contemporaries).<br>• C: châm biếm chính trị không được nhắc đến."
          },
          {
            "q": "What impression did the overall exhibition leave on the speaker?",
            "a": "B. It was a window into the past",
            "opts": [
              {
                "k": "A",
                "t": "It failed to attract younger museum visitors"
              },
              {
                "k": "B",
                "t": "It was a window into the past"
              },
              {
                "k": "C",
                "t": "It was heavily influenced by French Impressionism"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> Triển lãm xếp theo thứ tự thời gian, như bước ngược về lịch sử: \"it was a window into the past\".<br>• A, C: không nhắc đến khách trẻ hay trường phái Ấn tượng Pháp."
          }
        ],
        "t": "Critic: Good evening. Tonight I'd like to talk about the recent exhibition of James Panos. While many of his contemporaries painted with vibrant energy and optimism, Panos chose a very different path. If I had to sum him up in one sentence, I'd say his paintings would be characterized by sadness. You can see it in his heavy greys and deep blues. The museum arranged the works in chronological order, so walking through the rooms felt like stepping back in history. For me, it was a window into the past.",
        "trHL": "While many of his contemporaries painted with vibrant energy and optimism. **his paintings would be characterized by sadness.** You can see it in his heavy greys and deep blues. The museum arranged the works in chronological order. **For me, it was a window into the past.**",
        "viHL": "Nhà phê bình: Chào buổi tối. Tối nay tôi muốn nói về triển lãm gần đây của James Panos. Trong khi nhiều họa sĩ cùng thời vẽ với năng lượng tươi sáng và lạc quan, Panos chọn một con đường rất khác. Nếu phải tóm gọn ông trong một câu, tôi sẽ nói **tranh của ông mang đặc trưng là nỗi buồn**, thể hiện qua những mảng xám nặng nề và xanh thẫm. Bảo tàng xếp tác phẩm theo thứ tự thời gian, nên đi qua các phòng như bước ngược về lịch sử. **Với tôi, đó là một ô cửa sổ nhìn về quá khứ.**"
      }
    ]
  },
  {
    "num": 13,
    "p1": [
      {
        "n": 1,
        "q": "Max is calling his friend. How much can Max pay for the computer?",
        "opts": [
          {
            "k": "A",
            "t": "250 pounds"
          },
          {
            "k": "B",
            "t": "150 pounds"
          },
          {
            "k": "C",
            "t": "350 pounds"
          }
        ],
        "narration": "Hi, it's me Max. I'm calling about the computer that you are selling. You see. My computer is old and slow. I can't play any games on it any more and would like to replace it with a new one. How much do you offer? I can pay 250 pounds. This afternoon I am busy but we can discuss this tomorrow morning. Is that okay? Call me back soon.",
        "correct": "A",
        "a": "250 pounds",
        "trHL": "Hi, it's me Max. I'm calling about the computer you're selling. My computer is old and slow. **How much do you offer? I can pay 250 pounds.**",
        "viHL": "Chào, Max đây. Tớ gọi về cái máy tính cậu đang bán. Máy của tớ cũ và chậm rồi. Tớ không chơi game được nữa và muốn thay máy mới. **Cậu bán bao nhiêu? Tớ trả được 250 bảng.** Chiều nay tớ bận nhưng sáng mai mình bàn tiếp được. Ổn chứ? Gọi lại cho tớ sớm nhé. (→ 250 bảng)"
      },
      {
        "n": 2,
        "q": "A man is talking to the shopping assistant. What color top does he buy?",
        "opts": [
          {
            "k": "A",
            "t": "black"
          },
          {
            "k": "B",
            "t": "green"
          },
          {
            "k": "C",
            "t": "blue"
          }
        ],
        "narration": "Man: Hello, I would like to buy a top, please. Woman: Sure, do you have anything particular in mind? Man: I like the design of that green one over there. Do you have it in blue? Woman: Maybe. What size are you? Man: I am wearing large. Woman: Let me see. Ohh. We have that one in blue but small. The red and black ones, however, are available in large. Man: Red is not my cup of tea. Well, I will go with the other option then.",
        "correct": "A",
        "a": "black",
        "trHL": "We have that one in blue but small. The red and black ones are available in large. **Man: Red is not my cup of tea. I will go with the other option then.**",
        "viHL": "Nam: Chào, tôi muốn mua một chiếc áo. Nữ: Vâng, anh có kiểu nào cụ thể không? Nam: Tôi thích thiết kế của cái áo xanh lá đằng kia. Có màu xanh dương không? Nữ: Có thể. Anh mặc cỡ nào? Nam: Tôi mặc cỡ lớn. Nữ: Để tôi xem. Ồ, cái đó có xanh dương nhưng cỡ nhỏ. Còn đỏ và đen thì có cỡ lớn. **Nam: Đỏ không hợp gu tôi. Vậy tôi lấy lựa chọn còn lại.** (→ đen)"
      },
      {
        "n": 3,
        "q": "Two people are talking about meeting for dinner. What time does Ahmed meet Rose?",
        "opts": [
          {
            "k": "A",
            "t": "half past seven"
          },
          {
            "k": "B",
            "t": "quarter to eight"
          },
          {
            "k": "C",
            "t": "quarter past seven"
          }
        ],
        "narration": "Man: Hi Rose. It's Ahmed. What time should we meet for dinner tonight? How about we meet at quarter past seven instead? Oh wait, I just remembered—I have a meeting ending at a half past seven. Let's make it quarter to eight instead so we could have 15 minutes to travel. Does that work for you?",
        "correct": "B",
        "a": "quarter to eight",
        "trHL": "How about quarter past seven? Oh wait, I have a meeting ending at half past seven. **Let's make it quarter to eight instead.**",
        "viHL": "Nam: Chào Rose. Ahmed đây. Tối nay mình gặp nhau ăn tối lúc mấy giờ? Hay gặp lúc 7 giờ 15 nhé? Ồ khoan, tớ vừa nhớ ra — tớ có cuộc họp kết thúc lúc 7 giờ 30. **Vậy đổi thành 8 giờ kém 15 (7:45) đi** để mình có 15 phút di chuyển. Thế được không? (→ 7:45)"
      },
      {
        "n": 4,
        "q": "A woman is talking about her vacation. What is the relationship between the speaker and Lisa?",
        "opts": [
          {
            "k": "A",
            "t": "Teacher and student"
          },
          {
            "k": "B",
            "t": "Mother and daughter"
          },
          {
            "k": "C",
            "t": "Best friends"
          }
        ],
        "narration": "Woman: I just got back from an amazing vacation with Lisa! We've been friends for years, and this trip really brought us closer. I can't imagine going with anyone else. Some people think we look like mother and daughter because we care for each other so much, but it's really just best friends hanging out!",
        "correct": "C",
        "a": "Best friends",
        "trHL": "I got back from a vacation with Lisa! We've been friends for years. Some think we look like mother and daughter, **but it's really just best friends hanging out!**",
        "viHL": "Nữ: Tớ vừa đi nghỉ với Lisa về, tuyệt lắm! Bọn tớ là bạn nhiều năm rồi, và chuyến đi này khiến bọn tớ thân nhau hơn. Tớ không tưởng tượng nổi đi với ai khác. Vài người tưởng tụi tớ là mẹ con vì quan tâm nhau quá, **nhưng thật ra chỉ là bạn thân đi chơi thôi!** (→ bạn thân)"
      },
      {
        "n": 5,
        "q": "A man is talking about the city concert. How will the concert end?",
        "opts": [
          {
            "k": "A",
            "t": "A surprise performance"
          },
          {
            "k": "B",
            "t": "Special offers"
          },
          {
            "k": "C",
            "t": "City's favorite group"
          }
        ],
        "narration": "Man: I can't wait for the concert this weekend! It's going to be such an exciting event. The highlight ending will be the city's favorite group performing on stage. I've heard they have some amazing songs planned. There will also be a fireworks performance to celebrate before that, and I'm sure the orchestra will do some singing as well. It's going to be a night to remember!",
        "correct": "C",
        "a": "City's favorite group",
        "trHL": "**The highlight ending will be the city's favorite group performing on stage.** There will be fireworks before that.",
        "viHL": "Nam: Tớ nóng lòng chờ buổi hòa nhạc cuối tuần này! Sẽ là một sự kiện cực kỳ hào hứng. **Phần kết đỉnh nhất là nhóm nhạc yêu thích của thành phố biểu diễn trên sân khấu.** Tớ nghe nói họ đã chuẩn bị vài bài rất hay. Trước đó còn có màn pháo hoa để chào mừng, và chắc chắn dàn nhạc cũng sẽ hát vài bài. Sẽ là một đêm đáng nhớ! (→ nhóm nhạc yêu thích của thành phố)"
      },
      {
        "n": 6,
        "q": "Aman is ordering a drink. What does he want?",
        "opts": [
          {
            "k": "A",
            "t": "Beer"
          },
          {
            "k": "B",
            "t": "Water"
          },
          {
            "k": "C",
            "t": "Iced tea"
          }
        ],
        "narration": "Man: Hi there! I'm really thirsty. Can I have a drink, please? I was thinking about getting a beer, but it's a bit too early for that. Water sounds good, but I'm in the mood for something cooler. I'll go with an iced tea, please. That sounds perfect for this weather!",
        "correct": "C",
        "a": "Iced tea",
        "trHL": "I was thinking about a beer, but it's too early. Water sounds good, but I'm in the mood for something cooler. **I'll go with an iced tea, please.**",
        "viHL": "Nam: Chào! Tôi khát quá. Cho tôi một ly nước nhé? Tôi đã định uống bia, nhưng còn hơi sớm để uống bia. Nước lọc cũng được, nhưng tôi muốn thứ gì đó mát hơn. **Cho tôi một ly trà đá (iced tea) nhé.** Nghe rất hợp với thời tiết này! (→ trà đá)"
      },
      {
        "n": 7,
        "q": "A man is talking about his trip. What did he enjoy last year?",
        "opts": [
          {
            "k": "A",
            "t": "Go cycling"
          },
          {
            "k": "B",
            "t": "Go for a walk"
          },
          {
            "k": "C",
            "t": "Go picnic"
          }
        ],
        "narration": "Man: Last year, I had an amazing trip! One of the best things I enjoyed was going cycling in the countryside. The views were stunning, and it felt great to be outdoors. I also went for a walk a few times, but cycling really allowed me to explore more areas. We even had a picnic one day, which was lovely too!",
        "correct": "A",
        "a": "Go cycling",
        "trHL": "One of the best things I enjoyed was **going cycling in the countryside.** Cycling really allowed me to explore more areas.",
        "viHL": "Nam: Năm ngoái tớ có một chuyến đi tuyệt vời! Một trong những điều tớ thích nhất là **đạp xe ở vùng quê.** Cảnh đẹp mê hồn, và cảm giác ở ngoài trời thật tuyệt. Tớ cũng đi bộ vài lần, nhưng đạp xe mới cho tớ khám phá được nhiều nơi hơn. Có một hôm bọn tớ còn đi picnic nữa, cũng thích lắm! (→ đạp xe)"
      },
      {
        "n": 8,
        "q": "Vincent is calling James. Why does Vincent call James?",
        "opts": [
          {
            "k": "A",
            "t": "To arrange meeting"
          },
          {
            "k": "B",
            "t": "To say hello"
          },
          {
            "k": "C",
            "t": "To suggest a drink"
          }
        ],
        "narration": "Man: Hi James, it's Vincent. I just wanted to check in and see how you're doing. It's been a while since we last caught up! How about we grab a drink later? I know a great new place that has very nice tea. You should definitely try it next time you visit me. Text me back!",
        "correct": "C",
        "a": "To suggest a drink",
        "trHL": "Hi James, it's Vincent. **How about we grab a drink later?** I know a great new place that has very nice tea.",
        "viHL": "Nam: Chào James, Vincent đây. Tớ chỉ muốn hỏi thăm xem cậu dạo này thế nào. Lâu rồi mình chưa gặp nhau! **Hay lát nữa mình đi làm ly nước nhé?** Tớ biết một quán mới rất hay có trà ngon lắm. Lần sau ghé tớ nhất định phải thử. Nhắn lại cho tớ nhé! (→ rủ đi uống nước)"
      },
      {
        "n": 9,
        "q": "Jana is talking to her friend. What does Jana's sister look like?",
        "opts": [
          {
            "k": "A",
            "t": "Short"
          },
          {
            "k": "B",
            "t": "Tall"
          },
          {
            "k": "C",
            "t": "Curly hair"
          }
        ],
        "narration": "Woman: Hey, could you do me a favor? My sister is waiting outside, and I need you to give her my book. She's the one who is short and has straight hair, so you can't miss her. I also think she's wearing a blue jacket today. If you see her, just hand it to her, and I'll be so grateful. Thanks for helping me out!",
        "correct": "A",
        "a": "Short",
        "trHL": "My sister is waiting outside. **She's the one who is short and has straight hair, so you can't miss her.**",
        "viHL": "Nghệ sĩ: Này, giúp tớ một việc nhé? Em gái tớ đang đợi ngoài kia, tớ cần cậu đưa cho nó cuốn sách của tớ. **Nó là đứa thấp và tóc thẳng, nên không lẫn được đâu.** Tớ nghĩ hôm nay nó còn mặc áo khoác xanh dương nữa. Thấy nó thì đưa giúp nhé, tớ biết ơn lắm. Cảm ơn cậu! (→ thấp)"
      },
      {
        "n": 10,
        "q": "Mary is talking to her friend about her new home. What does she ask her friend about?",
        "opts": [
          {
            "k": "A",
            "t": "Where to buy a new table"
          },
          {
            "k": "B",
            "t": "The furniture"
          },
          {
            "k": "C",
            "t": "Mirror"
          }
        ],
        "narration": "Woman: Hi Ivan. It's Mary. I just moved into my new house. I want something nice for the dining area. I also saw a cute coffee shop nearby, and I'm thinking about getting a mirror for the living room. I need to get some furniture, especially a coffee table. Do you know where to buy one?",
        "correct": "A",
        "a": "Where to buy a new table",
        "trHL": "Mary: I just moved into my new house. I need to get some furniture, especially a coffee table. **Do you know where to buy one?**",
        "viHL": "Mary: Chào Ivan. Mary đây. Tớ vừa chuyển tới nhà mới. Tớ muốn kiếm gì đó đẹp cho khu vực ăn uống. Tớ cũng thấy một quán cà phê xinh gần đó, và đang tính mua một cái gương cho phòng khách. Tớ cần mua ít đồ nội thất, nhất là một chiếc bàn cà phê. **Cậu biết chỗ nào bán không?** (→ hỏi mua bàn ở đâu)"
      },
      {
        "n": 11,
        "q": "A woman is talking about her job. What encouraged her to become a scientist?",
        "opts": [
          {
            "k": "A",
            "t": "The computer"
          },
          {
            "k": "B",
            "t": "Her mother"
          },
          {
            "k": "C",
            "t": "A large stone"
          }
        ],
        "narration": "Woman: I've always loved science, but there was a moment that really encouraged me to become a scientist. I remember when I was a child, I found a large stone during a school trip. It sparked my curiosity about geology. My mother also inspired me to explore my interests in science. Of course, I use the computer a lot now for my research, but that stone was the beginning.",
        "correct": "C",
        "a": "A large stone",
        "trHL": "There was a moment that encouraged me to become a scientist. **I found a large stone during a school trip. It sparked my curiosity about geology.**",
        "viHL": "Nữ: Tôi luôn yêu khoa học, nhưng có một khoảnh khắc thật sự thôi thúc tôi trở thành nhà khoa học. Tôi nhớ hồi nhỏ, **tôi tìm thấy một hòn đá lớn trong chuyến dã ngoại của trường. Nó khơi dậy sự tò mò của tôi về địa chất.** Mẹ tôi cũng truyền cảm hứng cho tôi theo đuổi khoa học. Tất nhiên giờ tôi dùng máy tính nhiều cho nghiên cứu, nhưng hòn đá ấy mới là khởi đầu. (→ hòn đá lớn)"
      },
      {
        "n": 12,
        "q": "Anna is calling her brother Max. What does Anna do later in the afternoon?",
        "opts": [
          {
            "k": "A",
            "t": "Hang out with friends"
          },
          {
            "k": "B",
            "t": "Stay late at the office"
          },
          {
            "k": "C",
            "t": "Pick up her kids"
          }
        ],
        "narration": "Woman: Hey Max, it's Anna. I wanted to ask you for a favor this afternoon. I have to stay late at the office to finish some work. Could you please pick up my kids from school? After that, I know you'll want to hang out with your friends, so feel free to take them along. I really appreciate your help!",
        "correct": "B",
        "a": "Stay late at the office",
        "trHL": "Anna: **I have to stay late at the office to finish some work.** Could you pick up my kids from school?",
        "viHL": "Anna: Này Max, Anna đây. Chiều nay chị muốn nhờ em một việc. **Chị phải ở lại văn phòng làm nốt việc.** Em đón giúp bọn nhỏ ở trường được không? Sau đó, chị biết em sẽ muốn đi chơi với bạn, nên cứ dẫn tụi nhỏ theo cũng được. Cảm ơn em nhiều nhé! (→ ở lại văn phòng)"
      },
      {
        "n": 13,
        "q": "A man calls the teleshop. What is the teleshop number?",
        "opts": [
          {
            "k": "A",
            "t": "102030"
          },
          {
            "k": "B",
            "t": "201030"
          },
          {
            "k": "C",
            "t": "301020"
          }
        ],
        "narration": "Hello, I need to call the teleshop for some information. My phone is not working. Can you remind me of the number? I think it starts with 20 or 10 or 30 something. Is it 102030 or 301020? No, wait! I remember now—it's 201030! I really need to order that new gadget. Thanks for your help!",
        "correct": "B",
        "a": "201030",
        "trHL": "Is it 102030 or 301020? **No, wait! I remember now—it's 201030!**",
        "viHL": "Xin chào, tôi cần gọi cho cửa hàng bán qua truyền hình để hỏi thông tin. Điện thoại tôi hỏng rồi. Bạn nhắc giúp tôi số nhé? Tôi nghĩ nó bắt đầu bằng 20 hoặc 10 hoặc 30 gì đó. Là 102030 hay 301020 nhỉ? **À khoan, tôi nhớ ra rồi — là 201030!** Tôi thật sự cần đặt món đồ công nghệ mới đó. Cảm ơn bạn nhé!"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → When they like listening to music)",
      "intro": "Listen to the opinions of 4 people talking about when they like listening to music. Choose the correct answers.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "To relax",
          "t": "Person A: I've always found music to be the best way to unwind after a long day. I like to listen to music when I want to relax. It helps me switch off from everything, whether I'm lying on the couch or taking a walk in the park. I usually go for something soft and calming, like acoustic or classical music. It's my way of de-stressing and escaping from all the noise of everyday life. I just close my eyes, and the music takes me away.",
          "letter": "A",
          "trHL": "**I like to listen to music when I want to relax.** I usually go for something soft and calming. It's my way of de-stressing.",
          "viHL": "Người A: Tôi luôn thấy âm nhạc là cách tốt nhất để xả hơi sau một ngày dài. **Tôi thích nghe nhạc khi muốn thư giãn.** Nó giúp tôi tạm gác mọi thứ, dù đang nằm trên ghế sofa hay đi dạo công viên. Tôi thường chọn nhạc nhẹ, êm dịu như acoustic hoặc cổ điển. Đó là cách tôi giải tỏa căng thẳng và thoát khỏi ồn ào thường ngày. Tôi chỉ cần nhắm mắt lại, và âm nhạc đưa tôi đi. (→ để thư giãn)"
        },
        {
          "label": "Speaker B",
          "answer": "While studying",
          "t": "Person B: For me, music is a must when I'm studying. I know some people find it distracting, but I actually concentrate better when there's music playing in the background. I usually pick something without lyrics, like instrumental or electronic music, so it doesn't interrupt my thinking. It keeps me focused and helps me stay motivated when I'm working on long assignments or preparing for exams. It's become part of my study routine now.",
          "letter": "B",
          "trHL": "**Music is a must when I'm studying.** I pick something without lyrics so it doesn't interrupt my thinking.",
          "viHL": "Người B: Với tôi, nhạc là thứ không thể thiếu khi học. **Tôi biết vài người thấy nó gây phân tâm, nhưng tôi lại tập trung tốt hơn khi có nhạc nền.** Tôi thường chọn thứ không lời, như nhạc không lời hoặc electronic, để không làm gián đoạn suy nghĩ. Nó giữ tôi tập trung và có động lực khi làm bài dài hoặc ôn thi. Giờ nó đã thành một phần thói quen học của tôi. (→ khi học)"
        },
        {
          "label": "Speaker C",
          "answer": "While singing",
          "t": "Person C: I've always loved singing, so I listen to music whenever I feel like practicing my vocals. It's not just about listening for fun; I like to sing along and try to improve my voice. Whether it's pop songs or karaoke tracks, I find it really enjoyable and a great way to express myself. Sometimes I even record myself to see how I'm doing. It's a fun hobby, and I love exploring new songs and melodies.",
          "letter": "C",
          "trHL": "**I listen to music whenever I feel like practicing my vocals.** I like to sing along and try to improve my voice.",
          "viHL": "Người C: Tôi luôn mê hát, nên **tôi nghe nhạc mỗi khi muốn luyện thanh.** Không chỉ nghe cho vui; tôi thích hát theo và cố cải thiện giọng. Dù là nhạc pop hay bản karaoke, tôi thấy rất thú vị và là cách hay để thể hiện bản thân. Đôi khi tôi còn tự thu âm để xem mình hát thế nào. Đó là sở thích vui, và tôi thích khám phá những bài hát và giai điệu mới. (→ khi hát)"
        },
        {
          "label": "Speaker D",
          "answer": "After waking up",
          "t": "Person D: I like to start my day with music as soon as I wake up. It helps me feel energized and ready for whatever lies ahead. As soon as I get out of bed, I turn on my favorite playlist, which is usually full of upbeat, happy songs. It's like my morning ritual, setting the mood for the day and getting me in a good headspace. Music really helps kick-start my mornings on a positive note!",
          "letter": "D",
          "trHL": "**I like to start my day with music as soon as I wake up.** It's like my morning ritual.",
          "viHL": "Người D: **Tôi thích bắt đầu ngày mới bằng âm nhạc ngay khi thức dậy.** Nó giúp tôi thấy tràn năng lượng và sẵn sàng cho mọi thứ phía trước. Vừa ra khỏi giường là tôi bật playlist yêu thích, thường đầy những bài vui tươi, sôi động. Như một nghi thức buổi sáng, tạo tâm trạng cho cả ngày và đưa tôi vào trạng thái tinh thần tốt. Âm nhạc thật sự giúp khởi động buổi sáng của tôi một cách tích cực! (→ sau khi thức dậy)"
        }
      ],
      "qnum": 14,
      "pool": [
        "To relax",
        "While studying",
        "While singing",
        "After waking up"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing changes in the workplace. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both the man and the woman.",
      "statements": [
        {
          "text": "Continuity is important.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"Continuity is still very important... gives people a sense of security\". Nữ nói về sự bất ổn → chỉ Nam."
        },
        {
          "text": "Job security cant be guaranteed.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"Job security isn't something we can rely on anymore... risk of layoffs\". Nam thiên về ổn định → chỉ Nữ."
        },
        {
          "text": "Technology is good for the economy.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"technology... has been a game-changer for the economy\". Nữ không bàn ý này → chỉ Nam."
        },
        {
          "text": "Job satisfaction is important motivator.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"job satisfaction is a huge motivator\"; Nữ \"Absolutely!... it's about feeling fulfilled\" → Both."
        }
      ],
      "transcript": "Statement | Answer  Man: It seems like every workplace is going through so many changes lately. But honestly, I think Continuity is still very important. When things remain steady, it gives people a sense of security. If everything changes too fast, it's hard for employees to keep up and the organization can lose its way. Continuity is important in keeping everyone focused. Woman: I get where you're coming from, but I feel like these days, nothing is certain. Job security isn't something we can rely on anymore. There's always the risk of layoffs, especially with the economy being unpredictable. People are moving from job to job more than ever before, and you can't always count on staying in one place for long. Man: That's definitely a concern. But regardless of job security or stability, one thing we both can agree on is that job satisfaction is a huge motivator. When people love what they do, they're more likely to stay, even when times get tough. It's the main reason many of us keep pushing through the challenges. Woman: Absolutely! I think when people are satisfied with their work, they're willing to go the extra mile. It's not just about the paycheck; it's about feeling fulfilled. That's what really makes the difference in the workplace. Man: You're right. And another thing that's making a difference is technology. It's been a game-changer for the economy, making things faster and more efficient. The growth we've seen in so many industries is because of how we've embraced new technologies. It's definitely helping businesses thrive.",
      "qnum": 15,
      "trHL": "Man: **I think Continuity is still very important. When things remain steady, it gives people a sense of security.** Woman: These days, nothing is certain. **Job security isn't something we can rely on anymore. There's always the risk of layoffs.** Man: One thing we both agree on is that **job satisfaction is a huge motivator.** Woman: **Absolutely!... it's about feeling fulfilled.** Man: And another thing making a difference is **technology. It's been a game-changer for the economy.**",
      "viHL": "Nam: Có vẻ như nơi làm việc nào dạo này cũng trải qua nhiều thay đổi. Nhưng thật lòng, tớ nghĩ sự ổn định (liên tục) vẫn rất quan trọng. Khi mọi thứ vững vàng, nó cho người ta cảm giác an toàn. Nếu mọi thứ thay đổi quá nhanh, nhân viên khó theo kịp và tổ chức có thể mất phương hướng. Sự ổn định quan trọng để giữ mọi người tập trung. Nữ: Tớ hiểu ý cậu, nhưng tớ thấy dạo này chẳng có gì chắc chắn. An toàn công việc không còn là thứ ta dựa vào được nữa. Luôn có nguy cơ sa thải, nhất là khi kinh tế khó lường. Người ta nhảy việc nhiều hơn bao giờ hết, và không phải lúc nào cũng trông đợi ở lâu một chỗ được. Nam: Đó chắc chắn là mối lo. Nhưng dù là an toàn hay ổn định công việc, một điều cả hai ta đều đồng ý là sự hài lòng trong công việc là động lực rất lớn. Khi người ta yêu việc mình làm, họ dễ ở lại hơn, kể cả khi khó khăn. Đó là lý do chính nhiều người trong chúng ta vượt qua thử thách. Nữ: Chắc chắn rồi! Tớ nghĩ khi người ta hài lòng với công việc, họ sẵn sàng nỗ lực hơn. Không chỉ vì tiền lương; mà vì cảm giác được thỏa mãn. Đó mới thật sự tạo khác biệt ở nơi làm việc. Nam: Cậu nói đúng. Và một thứ nữa đang tạo khác biệt là công nghệ. Nó là bước ngoặt cho nền kinh tế, khiến mọi thứ nhanh và hiệu quả hơn. Sự tăng trưởng ta thấy ở nhiều ngành là nhờ cách ta đón nhận công nghệ mới. Nó chắc chắn giúp doanh nghiệp phát triển."
    },
    "p4": [
      {
        "num": 16,
        "intro": "A Radio MC is talking about research on happiness. Choose the correct answer.",
        "questions": [
          {
            "q": "What does the radio MC say about how the research on happiness has been covered by the media?",
            "a": "B. It has not been accurately reported by the media",
            "opts": [
              {
                "k": "A",
                "t": "It was clearly explained"
              },
              {
                "k": "B",
                "t": "It has not been accurately reported by the media"
              },
              {
                "k": "C",
                "t": "Nobody covered it"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"the media has focused more on sensational headlines rather than accurately reporting the core findings\".<br>• A sai: trái ngược — bị đưa tin sai lệch.<br>• C sai: truyền thông CÓ đưa tin, chỉ là giật tít."
          },
          {
            "q": "According to the radio MC, what is unlikely regarding the research on happiness?",
            "a": "B. To find a conclusive answer",
            "opts": [
              {
                "k": "A",
                "t": "That people will be happier"
              },
              {
                "k": "B",
                "t": "To find a conclusive answer"
              },
              {
                "k": "C",
                "t": "That research will stop"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"there may never be a conclusive answer. Happiness is complex and personal\" → khó có câu trả lời dứt khoát.<br>• A, C sai: không nói người ta sẽ hạnh phúc hơn hay nghiên cứu dừng lại."
          }
        ],
        "t": "Radio MC: Good morning, listeners! Today, we're diving into a recent research study on happiness that has sparked quite a bit of discussion. Unfortunately, it seems that the media has focused more on sensational headlines rather than accurately reporting the core findings of the research. As a result, many people are left with a distorted understanding of what truly contributes to happiness. While numerous studies have attempted to uncover the secrets to a happy life, it's important to recognize that there may never be a conclusive answer. Happiness is a complex and personal experience, influenced by a variety of factors unique to each individual. Instead of seeking a one-size-fits-all solution, we should focus on understanding our own needs and values. Remember, happiness is not a destination but a journey, and it's crucial to approach it with an open mind. Stay tuned for more insights and discussions on this fascinating topic!",
        "trHL": "A recent research study on happiness. **Unfortunately, the media has focused more on sensational headlines rather than accurately reporting the core findings.** While numerous studies attempt to uncover the secrets to a happy life, **it's important to recognize that there may never be a conclusive answer.** Happiness is complex and personal.",
        "viHL": "MC radio: Chào buổi sáng, quý thính giả! Hôm nay chúng ta cùng tìm hiểu một nghiên cứu gần đây về hạnh phúc đã gây khá nhiều tranh luận. Đáng tiếc, có vẻ truyền thông tập trung vào những tiêu đề giật gân hơn là đưa tin chính xác về những phát hiện cốt lõi của nghiên cứu. Kết quả là nhiều người bị hiểu lệch lạc về điều gì thật sự tạo nên hạnh phúc. Dù vô số nghiên cứu đã cố tìm ra bí quyết cho một cuộc sống hạnh phúc, cần nhận ra rằng có thể sẽ không bao giờ có câu trả lời dứt khoát. Hạnh phúc là một trải nghiệm phức tạp và mang tính cá nhân, chịu ảnh hưởng bởi nhiều yếu tố riêng của mỗi người. Thay vì tìm một giải pháp chung cho tất cả, ta nên tập trung vào việc hiểu nhu cầu và giá trị của chính mình. Hãy nhớ, hạnh phúc không phải điểm đến mà là một hành trình, và điều quan trọng là tiếp cận nó bằng tâm thế cởi mở. Hãy đón nghe thêm những góc nhìn và thảo luận về chủ đề thú vị này!"
      },
      {
        "num": 17,
        "intro": "An expert talking about Professionalism. Choose the correct answers.",
        "questions": [
          {
            "q": "What does the expert say what being professional is all about?",
            "a": "A. To maintain positive attitude",
            "opts": [
              {
                "k": "A",
                "t": "To maintain positive attitude"
              },
              {
                "k": "B",
                "t": "To dress formally"
              },
              {
                "k": "C",
                "t": "To follow strict rules"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"be friendly, open-minded, and willing to help... An optimistic attitude makes a good impression\".<br>• B, C sai: là quan niệm CŨ (\"in the past... dressing well and following strict rules\")."
          },
          {
            "q": "What does the expert say about the definition of professionalism?",
            "a": "B. Our definition of it is changing",
            "opts": [
              {
                "k": "A",
                "t": "It stays the same"
              },
              {
                "k": "B",
                "t": "Our definition of it is changing"
              },
              {
                "k": "C",
                "t": "It only means dressing well"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"our definition of professionalism is no longer the same as it was 40 years ago\".<br>• A sai: trái ngược.<br>• C sai: \"ăn mặc đẹp\" là cách hiểu cũ."
          }
        ],
        "t": "Good morning, everyone! Today, I want to talk about professionalism and how it has changed over the years. To be seen as a professional, it's essential to be friendly, open-minded, and willing to help others. An optimistic attitude not only makes a good impression but also creates a better work environment. Additionally, with the rapid changes in technology and globalization, our definition of professionalism is no longer the same as it was 40 years ago. In the past, being professional often meant simply dressing well and following strict rules. Now, it includes being adaptable, understanding different cultures, and using technology effectively. As we continue to evolve in our careers, we must embrace these changes and redefine what it means to be a professional. By doing so, we can better meet the needs of our diverse workplaces and succeed in today's fast-paced world. Thank you!",
        "trHL": "To be seen as a professional, **it's essential to be friendly, open-minded, and willing to help others. An optimistic attitude makes a good impression.** With rapid changes in technology, **our definition of professionalism is no longer the same as it was 40 years ago.** In the past it meant dressing well and following strict rules.",
        "viHL": "Chào buổi sáng cả nhà! Hôm nay tôi muốn nói về sự chuyên nghiệp và cách nó thay đổi qua năm tháng. Để được xem là chuyên nghiệp, điều thiết yếu là thân thiện, cởi mở và sẵn lòng giúp đỡ người khác. Thái độ lạc quan không chỉ tạo ấn tượng tốt mà còn tạo môi trường làm việc tốt hơn. Thêm nữa, với những thay đổi nhanh chóng về công nghệ và toàn cầu hóa, định nghĩa về sự chuyên nghiệp của chúng ta không còn như 40 năm trước. Xưa kia, chuyên nghiệp thường chỉ đơn giản là ăn mặc đẹp và tuân theo quy tắc nghiêm ngặt. Giờ đây, nó còn bao gồm khả năng thích nghi, hiểu các nền văn hóa khác nhau và sử dụng công nghệ hiệu quả. Khi tiếp tục phát triển trong sự nghiệp, chúng ta phải đón nhận những thay đổi này và định nghĩa lại thế nào là chuyên nghiệp. Nhờ đó, ta đáp ứng tốt hơn nhu cầu của môi trường làm việc đa dạng và thành công trong thế giới hối hả ngày nay. Cảm ơn!"
      }
    ]
  },
  {
    "num": 14,
    "p1": [
      {
        "n": 1,
        "q": "A man is talking to a waiter. What drink does the man choose?",
        "opts": [
          {
            "k": "A",
            "t": "Milk tea"
          },
          {
            "k": "B",
            "t": "Hot tea"
          },
          {
            "k": "C",
            "t": "Iced tea"
          }
        ],
        "narration": "Man: So, what do you recommend? I usually go for hot tea, especially when it's chilly, but it's so warm today. I'm in the mood for something refreshing. Maybe milk tea? Actually, I think I'll just get iced tea instead. That sounds perfect for this kind of weather!",
        "correct": "C",
        "a": "Iced tea",
        "trHL": "I usually go for hot tea, but it's warm today. Maybe milk tea? **Actually, I think I'll just get iced tea instead. That sounds perfect for this weather!**",
        "viHL": "Nam: Vậy anh gợi ý gì? Tôi thường uống trà nóng, nhất là khi trời se lạnh, nhưng hôm nay ấm quá. Tôi muốn thứ gì đó mát mẻ. Hay trà sữa nhỉ? **Thật ra tôi sẽ chọn trà đá. Nghe hợp với kiểu thời tiết này!** (→ trà đá)"
      },
      {
        "n": 2,
        "q": "A man is reading the news about a housing development plan. How many new houses are going to be built?",
        "opts": [
          {
            "k": "A",
            "t": "2500"
          },
          {
            "k": "B",
            "t": "1500"
          },
          {
            "k": "C",
            "t": "2000"
          }
        ],
        "narration": "Man: I just heard the news that the local authority is planning to build 2000 new houses! I remember they were initially saying it would only be 1500. But then I heard someone mention 2500! That's quite a jump. I wonder how this will affect the neighborhood. Will it bring in more families or just more traffic? It'll be interesting to see how it all unfolds.",
        "correct": "C",
        "a": "2000",
        "trHL": "The local authority is planning to build 2000 new houses! **I remember they were initially saying it would only be 1500. But then I heard someone mention 2500!**",
        "viHL": "Nam: Tớ vừa nghe tin chính quyền địa phương định xây 2000 căn nhà mới! **Tớ nhớ ban đầu họ nói chỉ 1500 thôi. Nhưng rồi tớ lại nghe ai đó nhắc 2500!** Nhảy vọt ghê. Không biết việc này ảnh hưởng khu phố thế nào. Sẽ đưa về nhiều gia đình hơn hay chỉ thêm kẹt xe? Sẽ thú vị khi xem mọi thứ diễn ra sao. (→ 2000)"
      },
      {
        "n": 3,
        "q": "Two friends are talking with each other. What did they both buy?",
        "opts": [
          {
            "k": "A",
            "t": "Clothes"
          },
          {
            "k": "B",
            "t": "Tea"
          },
          {
            "k": "C",
            "t": "Cakes"
          }
        ],
        "narration": "Man: I just got back from shopping. I found a great jacket and also picked up some tea. Woman: Nice! What kind of jacket did you get? Man: It's a stylish leather jacket. I think it'll be perfect for the fall. What about you? Woman: I bought a cozy sweater and also grabbed a delicious cake. Man: Sounds great! Those are perfect for this weather. Woman: Thanks! I'm excited to try the cake later. Looks like we both made good choices today! Man: Absolutely! New clothes and tasty treats for the chilly days ahead!",
        "correct": "A",
        "a": "Clothes",
        "trHL": "Man: I found a great jacket and picked up some tea. Woman: I bought a cozy sweater and a cake. **Man: New clothes and tasty treats for the chilly days ahead!**",
        "viHL": "Nam: Tớ vừa đi mua sắm về. Tớ tìm được cái áo khoác đẹp và mua ít trà nữa. Nữ: Hay đấy! Cậu mua áo khoác kiểu gì? Nam: Áo khoác da khá phong cách. Tớ nghĩ hợp mùa thu lắm. Còn cậu? Nữ: Tớ mua một cái áo len ấm cúng và một cái bánh ngon. Nam: Tuyệt! Mấy thứ đó hợp thời tiết này. Nữ: Cảm ơn! Tớ háo hức thử cái bánh lắm. Xem ra hôm nay cả hai đều chọn khéo! **Nam: Chuẩn! Quần áo mới và món ngon cho những ngày se lạnh sắp tới!** (→ quần áo)"
      },
      {
        "n": 4,
        "q": "Louis is calling his friend Standar. Where will Luis meet Standar?",
        "opts": [
          {
            "k": "A",
            "t": "Outside the station"
          },
          {
            "k": "B",
            "t": "At the cafe"
          },
          {
            "k": "C",
            "t": "Near the ticket counter"
          }
        ],
        "narration": "Man: Hi Standar! I just got to the train station. Should we meet at the café inside? No, wait, that might be crowded. How about the benches near the ticket counter? No, that could be noisy. Let's keep it simple and just meet outside the station. It will be much easier to find each other there!",
        "correct": "A",
        "a": "Outside the station",
        "trHL": "Should we meet at the café inside? That might be crowded. The benches? That could be noisy. **Let's keep it simple and just meet outside the station.**",
        "viHL": "Nam: Chào Standar! Tớ vừa tới nhà ga. Mình gặp ở quán cà phê bên trong nhé? Ồ khoan, chỗ đó có thể đông. Hay mấy cái ghế băng gần quầy vé? Không, chỗ đó có thể ồn. **Cứ đơn giản, mình gặp ngoài nhà ga đi.** Ở đó dễ tìm nhau hơn nhiều! (→ ngoài ga)"
      },
      {
        "n": 5,
        "q": "Tom is calling his mom. Who is visiting Tom this weekend?",
        "opts": [
          {
            "k": "A",
            "t": "His mother and uncle"
          },
          {
            "k": "B",
            "t": "His sister and children"
          },
          {
            "k": "C",
            "t": "His mother and sister"
          }
        ],
        "narration": "Man: Hey, mom! Are you coming over this weekend? I'd really love to see you! What? You're busy? That's too bad. But at least my sister is visiting with her kids. I'm excited about that! Is uncle coming with her too? Oh, he's not? That's a shame. Hopefully, you can all get together next time!",
        "correct": "B",
        "a": "His sister and children",
        "trHL": "Are you coming over? You're busy? That's too bad. **But at least my sister is visiting with her kids. I'm excited about that!** Is uncle coming? Oh, he's not.",
        "viHL": "Nam: Này mẹ! Cuối tuần này mẹ sang chơi không? Con rất muốn gặp mẹ! Sao ạ? Mẹ bận à? Tiếc thật. **Nhưng ít ra chị/em gái con sang cùng các cháu. Con háo hức lắm!** Cậu có đến cùng không ạ? Ồ, không à? Tiếc quá. Hy vọng lần sau cả nhà tụ họp được! (→ chị gái và các cháu)"
      },
      {
        "n": 6,
        "q": "A woman is talking about her plan for the holiday. What will she do during the holiday?",
        "opts": [
          {
            "k": "A",
            "t": "Go for a bike ride"
          },
          {
            "k": "B",
            "t": "Go for a run"
          },
          {
            "k": "C",
            "t": "Go for a walk"
          }
        ],
        "narration": "Woman: I'm really excited about the holiday! I think I'll go for a walk every day to enjoy the fresh air. I also considered going for a run, but walking sounds more relaxing. Maybe I'll even try to go for a bike ride later. It'll be nice to spend some time outdoors!",
        "correct": "C",
        "a": "Go for a walk",
        "trHL": "**I think I'll go for a walk every day to enjoy the fresh air.** I considered going for a run, but walking sounds more relaxing.",
        "viHL": "Nữ: Tôi rất háo hức về kỳ nghỉ! **Tôi nghĩ tôi sẽ đi bộ mỗi ngày để tận hưởng không khí trong lành.** Tôi cũng cân nhắc chạy bộ, nhưng đi bộ nghe thư giãn hơn. Có thể lát nữa tôi sẽ thử đạp xe. Dành chút thời gian ngoài trời chắc dễ chịu lắm! (→ đi bộ)"
      },
      {
        "n": 7,
        "q": "A woman is discussing with her team. How many chairs does she need?",
        "opts": [
          {
            "k": "A",
            "t": "12"
          },
          {
            "k": "B",
            "t": "15"
          },
          {
            "k": "C",
            "t": "20"
          }
        ],
        "narration": "Woman: Hi everyone! As we get ready for the meeting, I need to confirm how many seats we need. I've counted 12 people on the list, so I was thinking of setting up 15 chairs. Oh, wait! I just remembered there might be a few guests joining us. Let's go ahead and set up 20 chairs to be safe. Does that work for everyone?",
        "correct": "C",
        "a": "20",
        "trHL": "I've counted 12 people, so I was thinking of 15 chairs. Oh wait, there might be a few guests. **Let's go ahead and set up 20 chairs to be safe.**",
        "viHL": "Nữ: Chào cả nhà! Khi chuẩn bị cho cuộc họp, tôi cần xác nhận cần bao nhiêu chỗ ngồi. Tôi đếm được 12 người trong danh sách, nên định kê 15 ghế. Ồ khoan! Tôi vừa nhớ ra có thể có vài khách tham gia. **Cứ kê 20 ghế cho chắc nhé.** Mọi người thấy ổn không? (→ 20)"
      },
      {
        "n": 8,
        "q": "Jane is calling her friend Martha. What time are they going to meet?",
        "opts": [
          {
            "k": "A",
            "t": "4.00"
          },
          {
            "k": "B",
            "t": "5.30"
          },
          {
            "k": "C",
            "t": "6.00"
          }
        ],
        "narration": "Woman: Hi Martha! I wanted to confirm our meeting time. We originally planned to meet at 4:00, but I got busy and needed to push it back. How about 5:30? I think 6:00 is a bit too late for me. Let me know if 5:30 works for you. I'm looking forward to catching up and having some fun together!",
        "correct": "B",
        "a": "5.30",
        "trHL": "We planned to meet at 4:00, but I got busy. **How about 5:30? I think 6:00 is a bit too late for me.**",
        "viHL": "Nữ: Chào Martha! Tớ muốn xác nhận giờ gặp. Ban đầu mình định gặp lúc 4:00, nhưng tớ bận nên phải dời lại. **Hay 5:30 nhé? Tớ thấy 6:00 hơi muộn với tớ.** Được thì báo tớ nhé. Tớ mong được hàn huyên và vui vẻ cùng cậu! (→ 5:30)"
      },
      {
        "n": 9,
        "q": "A woman is going home after shopping. What did she buy?",
        "opts": [
          {
            "k": "A",
            "t": "A dress"
          },
          {
            "k": "B",
            "t": "A blouse"
          },
          {
            "k": "C",
            "t": "A hat"
          }
        ],
        "narration": "Woman: I just went shopping because I'm getting ready for a trip. At first, I wanted to buy a hat, but then I realized I could borrow one from a friend. I was really torn between a dress and a blouse. I love the style of the blouse, but in the end, I chose the dress because it fits me better. I can't wait to wear it on my trip!",
        "correct": "A",
        "a": "A dress",
        "trHL": "At first I wanted a hat, but I could borrow one. I was torn between a dress and a blouse. **In the end, I chose the dress because it fits me better.**",
        "viHL": "Nữ: Tôi vừa đi mua sắm vì đang chuẩn bị cho một chuyến đi. Ban đầu tôi muốn mua một cái mũ, nhưng rồi nhận ra có thể mượn của bạn. Tôi phân vân giữa một chiếc váy và một cái áo blouse. Tôi thích kiểu áo blouse, **nhưng cuối cùng tôi chọn chiếc váy vì nó vừa với tôi hơn.** Tôi nóng lòng mặc nó trong chuyến đi! (→ váy)"
      },
      {
        "n": 10,
        "q": "A woman is talking about her babysitter. How old is the babysitter?",
        "opts": [
          {
            "k": "A",
            "t": "20"
          },
          {
            "k": "B",
            "t": "21"
          },
          {
            "k": "C",
            "t": "22"
          }
        ],
        "narration": "Woman: Whenever my husband and I want to go out, we always leave our child with the babysitter. She is 21 years old and a responsible college student. I feel very comfortable knowing she takes great care of our child. She plays with them, helps with homework, and makes sure they are safe. It really gives us peace of mind to enjoy our time together.",
        "correct": "B",
        "a": "21",
        "trHL": "We always leave our child with the babysitter. **She is 21 years old and a responsible college student.**",
        "viHL": "Nữ: Mỗi khi vợ chồng tôi muốn ra ngoài, chúng tôi luôn gửi con cho người trông trẻ. **Cô ấy 21 tuổi và là một sinh viên đại học có trách nhiệm.** Tôi rất yên tâm khi biết cô ấy chăm sóc con tôi rất tốt. Cô ấy chơi với bé, giúp làm bài tập và đảm bảo bé an toàn. Điều đó cho vợ chồng tôi cảm giác an tâm để tận hưởng thời gian bên nhau. (→ 21 tuổi)"
      },
      {
        "n": 11,
        "q": "A woman is calling her son. What time will the mother meet the son?",
        "opts": [
          {
            "k": "A",
            "t": "3 o'clock"
          },
          {
            "k": "B",
            "t": "4 o'clock"
          },
          {
            "k": "C",
            "t": "5 o'clock"
          }
        ],
        "narration": "Woman: Hi, sweetheart! I just wanted to tell you that we'll meet at 3 o'clock when you finish school. After that, I can take you to your soccer club at 4 o'clock. If you need anything, just let me know, and I can pick it up for you. Then, we can head out to dinner at 5 o'clock. Looking forward to seeing you!",
        "correct": "A",
        "a": "3 o'clock",
        "trHL": "**We'll meet at 3 o'clock when you finish school.** After that, I can take you to your soccer club at 4 o'clock.",
        "viHL": "Nữ: Chào con yêu! Mẹ muốn báo là **mình sẽ gặp nhau lúc 3 giờ khi con tan học.** Sau đó mẹ chở con tới câu lạc bộ bóng đá lúc 4 giờ. Con cần gì thì báo mẹ, mẹ mua giúp cho. Rồi mình đi ăn tối lúc 5 giờ nhé. Mẹ mong gặp con! (→ 3 giờ)"
      },
      {
        "n": 12,
        "q": "A man is talking about his job. Where is he working now?",
        "opts": [
          {
            "k": "A",
            "t": "At a university"
          },
          {
            "k": "B",
            "t": "In a big company"
          },
          {
            "k": "C",
            "t": "In a bank"
          }
        ],
        "narration": "Man: After leaving university, I started working in a bank. It's a busy place where I often deal with clients from big companies. The job is well-paid, which is great, but it can also be quite stressful. I have to manage a lot of responsibilities and meet tight deadlines. Still, I'm learning a lot and gaining valuable experience in the finance industry.",
        "correct": "C",
        "a": "In a bank",
        "trHL": "After leaving university, **I started working in a bank. It's a busy place where I often deal with clients from big companies.**",
        "viHL": "Nam: Sau khi rời đại học, **tôi bắt đầu làm ở một ngân hàng. Đó là nơi bận rộn, tôi thường tiếp khách từ các công ty lớn.** Công việc lương cao, rất tốt, nhưng cũng khá căng thẳng. Tôi phải quản lý nhiều trách nhiệm và đáp ứng deadline gấp. Dù vậy, tôi học được nhiều và tích lũy kinh nghiệm quý trong ngành tài chính. (→ trong ngân hàng)"
      },
      {
        "n": 13,
        "q": "The man is talking about his key. Where did he find the key?",
        "opts": [
          {
            "k": "A",
            "t": "In his car"
          },
          {
            "k": "B",
            "t": "In the front door"
          },
          {
            "k": "C",
            "t": "In the bedroom"
          }
        ],
        "narration": "Man: The other day, I went out and, when I returned, I couldn't find my house key. I searched my car but didn't see it anywhere. I thought I had left it in the bedroom. After standing outside for an hour, I suddenly spotted it under the mat at the front door. What a relief that was!",
        "correct": "B",
        "a": "In the front door",
        "trHL": "I couldn't find my house key. I searched my car. I thought I left it in the bedroom. **I suddenly spotted it under the mat at the front door.**",
        "viHL": "Nam: Hôm nọ tôi ra ngoài, khi về nhà thì không tìm thấy chìa khóa. Tôi lục cả xe nhưng chẳng thấy đâu. Tôi tưởng để quên trong phòng ngủ. Sau khi đứng ngoài cả tiếng đồng hồ, **bỗng tôi phát hiện nó nằm dưới tấm thảm ở cửa trước.** Nhẹ cả người! (→ ở cửa trước)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Purposes of using the Internet)",
      "intro": "Listen to the opinions of 4 people talking about the purposes of using the Internet. Choose the correct answer.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "watch film",
          "t": "Person A: I spend quite a bit of my free time online, mostly because I love watching movies. The Internet makes it so easy to find a wide variety of films, from the latest releases to old classics. I can stream them directly on my laptop or TV without needing to go out and buy DVDs or rent movies. I just pick a film and relax. It's the best way to unwind after a long day, and I can watch whatever I want, whenever I want.",
          "letter": "A",
          "trHL": "Person A: I love watching movies. **The Internet makes it so easy to find a wide variety of films.** I just pick a film and relax.",
          "viHL": "Người A: Tôi dành khá nhiều thời gian rảnh online, chủ yếu vì **tôi thích xem phim.** Internet giúp tìm nhiều loại phim rất dễ, từ phim mới nhất đến phim kinh điển. Tôi xem trực tiếp trên laptop hoặc TV mà không cần ra ngoài mua DVD hay thuê phim. Tôi chỉ việc chọn phim và thư giãn. Đó là cách hay nhất để xả hơi sau ngày dài, và tôi xem gì tùy thích, lúc nào tùy ý. (→ xem phim)"
        },
        {
          "label": "Speaker B",
          "answer": "communicate with friends",
          "t": "Person B: The main reason I use the Internet is to stay in touch with my friends. It's great because I can talk to people who live far away without any issues. Whether it's through social media, video calls, or messaging apps, the Internet allows me to communicate easily and quickly. My best friend loves using the Internet for studying online courses, but that's not really for me. I prefer just chatting and staying connected through messages and calls.",
          "letter": "B",
          "trHL": "Person B: The main reason I use the Internet is **to stay in touch with my friends** — social media, video calls, messaging.",
          "viHL": "Người B: Lý do chính tôi dùng Internet là **để giữ liên lạc với bạn bè.** Tuyệt vì tôi có thể trò chuyện với người ở xa mà không gặp trở ngại gì. Dù qua mạng xã hội, gọi video hay ứng dụng nhắn tin, Internet cho tôi giao tiếp dễ dàng và nhanh chóng. Bạn thân tôi thích dùng Internet để học các khóa trực tuyến, nhưng cái đó không hợp tôi. Tôi thích trò chuyện và giữ kết nối qua tin nhắn và cuộc gọi hơn. (→ liên lạc với bạn)"
        },
        {
          "label": "Speaker C",
          "answer": "complete school assignments",
          "t": "Person C: For me, the Internet is an essential tool for completing my school assignments. I use it to research information, find articles, and access educational websites that help me understand my subjects better. It's so convenient because I can find everything I need online without having to spend hours in the library. I also use it to download notes and submit my homework. It has really made studying more efficient, and I can work from anywhere, whether it's at home or on the go.",
          "letter": "C",
          "trHL": "Person C: The Internet is an essential tool for **completing my school assignments** — research, articles, educational websites.",
          "viHL": "Người C: Với tôi, Internet là công cụ thiết yếu để **hoàn thành bài tập ở trường.** Tôi dùng nó để tra cứu thông tin, tìm bài viết và truy cập các trang giáo dục giúp tôi hiểu bài hơn. Rất tiện vì tôi tìm được mọi thứ cần online mà không phải ngồi hàng giờ trong thư viện. Tôi cũng dùng nó để tải ghi chú và nộp bài. Nó thật sự khiến việc học hiệu quả hơn, và tôi làm được ở bất cứ đâu, dù ở nhà hay đang di chuyển. (→ làm bài tập)"
        },
        {
          "label": "Speaker D",
          "answer": "find transport information",
          "t": "Person D: Whenever I need to plan a trip or get somewhere, I always use the Internet to find transportation details. I can check train schedules, bus routes, and even look up flights. It helps me figure out the best way to travel, and I can even buy tickets online. I like how I can get real-time updates about delays or changes. It makes traveling much easier and saves me the hassle of standing in line at stations or airports.",
          "letter": "D",
          "trHL": "Person D: Whenever I need to plan a trip, I use the Internet **to find transportation details** — train schedules, bus routes, flights.",
          "viHL": "Người D: Mỗi khi cần lên kế hoạch chuyến đi hay tới đâu đó, tôi luôn dùng Internet để **tìm thông tin phương tiện.** Tôi xem được lịch tàu, tuyến buýt, cả tra chuyến bay. Nó giúp tôi tìm cách di chuyển tốt nhất, và tôi còn mua vé online được. Tôi thích cách nó cập nhật thời gian thực về việc trễ hay thay đổi. Nó khiến việc đi lại dễ hơn nhiều và giúp tôi khỏi phải xếp hàng ở nhà ga hay sân bay. (→ tìm thông tin di chuyển)"
        }
      ],
      "qnum": 14,
      "pool": [
        "watch film",
        "communicate with friends",
        "complete school assignments",
        "find transport information"
      ]
    },
    "p3": {
      "intro": "A man and a woman are discussing beauty. Which opinion is expressed by who?",
      "statements": [
        {
          "text": "People share similar ideas about beauty.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"so many people share similar ideas about it, especially with social media\". Nữ chuyển sang ý beauty thay đổi → chỉ Nam."
        },
        {
          "text": "Ideas about beauty change over time.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"ideas about beauty change over time... fashion and beauty standards have shifted\". Nam không nêu ý này → chỉ Nữ."
        },
        {
          "text": "Beauty can be found in unlikely places.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"beauty can be found in unexpected places\" (hoàng hôn, nhạc công); Nữ đáp \"Those little things can be incredibly beautiful\" → Both."
        },
        {
          "text": "Traditional ideas about beauty are going to change.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"traditional ideas of beauty are going to change even more... value authenticity\". Nam không nói về tương lai chuẩn mực → chỉ Nữ."
        }
      ],
      "transcript": "Statement | Answer  Woman: Hi David. You look so serious reading while watching that beauty show. What happened? Man: You know, I've been thinking a lot about beauty lately. It seems like so many people share similar ideas about it, especially with social media showing the same types of looks and trends everywhere. It's almost like there's a formula for what's considered beautiful. Woman: That's a good point. However, I believe that ideas about beauty change over time. What we find beautiful today might not be the same in a few years. Just look at how fashion and beauty standards have shifted over the decades! Remember how popular certain hairstyles or clothing styles were? Man: It's fascinating to see how those perceptions evolve. And I think beauty can be found in unexpected places too. For instance, when I walk through my neighborhood, I notice beauty not only in nature, like the way the sun sets or flowers bloom, but also in everyday moments—like a street musician playing a beautiful tune or people sharing a laugh. Woman: Those little things can be incredibly beautiful. And I think traditional ideas of beauty are going to change even more. People are starting to value authenticity and unique qualities rather than just sticking to old standards.",
      "qnum": 15,
      "trHL": "Man: **so many people share similar ideas about it, especially with social media showing the same types of looks.** Woman: However, **I believe that ideas about beauty change over time... fashion and beauty standards have shifted.** Man: **And I think beauty can be found in unexpected places too** — sunset, a street musician. **Woman: Those little things can be incredibly beautiful.** And **I think traditional ideas of beauty are going to change even more. People are starting to value authenticity.**",
      "viHL": "Nữ: Chào David, trông cậu nghiêm túc ghê vừa đọc vừa xem chương trình TV đó. Có chuyện gì vậy? Nam: Không, dạo này tớ nghĩ nhiều về cái đẹp. Có vẻ như rất nhiều người có ý niệm giống nhau về nó, nhất là khi mạng xã hội phô bày cùng những kiểu ngoại hình và xu hướng ở khắp nơi. Gần như có một công thức cho cái được coi là đẹp. Nữ: Ý hay đấy. Tuy nhiên tớ tin quan niệm về cái đẹp thay đổi theo thời gian. Điều ta thấy đẹp hôm nay có thể khác đi sau vài năm. Cứ nhìn cách thời trang và chuẩn mực cái đẹp đổi thay qua các thập niên. Nhớ mấy kiểu tóc hay kiểu quần áo từng thịnh hành chứ? Thật thú vị khi thấy những quan niệm đó tiến hóa. Nam: Và tớ nghĩ cái đẹp cũng có thể tìm thấy ở những nơi bất ngờ. Ví dụ, khi tớ đi dạo quanh khu phố, tớ thấy cái đẹp không chỉ ở thiên nhiên, như cách mặt trời lặn hay hoa nở, mà còn ở những khoảnh khắc đời thường, như một nghệ sĩ đường phố chơi một giai điệu hay hoặc người ta cùng nhau cười đùa. Những điều nhỏ đó có thể đẹp vô cùng. Nữ: Tớ đồng ý. Và tớ nghĩ những quan niệm truyền thống về cái đẹp sẽ còn thay đổi nhiều hơn. Người ta đang bắt đầu trân trọng sự chân thật và những nét độc đáo thay vì chỉ tuân theo chuẩn mực cũ."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a man discussing goal setting. Choose the correct answers.",
        "questions": [
          {
            "q": "What does the speaker say about short-term goals?",
            "a": "A. It allows you to be more flexible",
            "opts": [
              {
                "k": "A",
                "t": "It allows you to be more flexible"
              },
              {
                "k": "B",
                "t": "It creates pressure"
              },
              {
                "k": "C",
                "t": "It limits creativity"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"short-term goals can actually be very flexible. They allow you to adjust your plans as life changes\".<br>• B, C sai: đó là quan niệm sai mà người nói bác bỏ (\"this view is quite misleading\")."
          },
          {
            "q": "What is the speaker's opinion about goal setting?",
            "a": "C. It requires to set certain limits",
            "opts": [
              {
                "k": "A",
                "t": "Goals are useless"
              },
              {
                "k": "B",
                "t": "You should have no goals"
              },
              {
                "k": "C",
                "t": "It requires to set certain limits"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"it's important to strike a balance to avoid feeling overwhelmed\" → cần đặt giới hạn/cân bằng.<br>• A, B sai: người nói cho rằng mục tiêu hữu ích, cần có mục tiêu rõ ràng."
          }
        ],
        "t": "Man: When discussing short-term goals, many people mistakenly think they only apply to specific situations or certain types of people. Some believe these goals create pressure and limit creativity, making it seem like they're not worth the effort. However, this view is quite misleading. In reality, short-term goals can actually be very flexible. They allow you to adjust your plans as life changes. For example, if you set a goal to read a few books this month, you might think that's too rigid, but you can easily change that goal if unexpected things come up, like work commitments or social events. Now, when we consider setting goals overall, there's a common belief that having too many goals leads to confusion and distraction. Some argue that this approach complicates things and makes it difficult to focus on what really matters. However, this perspective fails to recognize that clear goals actually help prevent mistakes. They provide a sense of direction, guiding our choices. But the irony is that without flexibility, we might miss opportunities for creativity. So, while both short-term and long-term goals can be useful, it's important to strike a balance to avoid feeling overwhelmed.",
        "trHL": "Some believe short-term goals create pressure and limit creativity — this view is misleading. In reality, **short-term goals can actually be very flexible. They allow you to adjust your plans as life changes.** There's a belief that too many goals lead to confusion, but clear goals help prevent mistakes. **It's important to strike a balance to avoid feeling overwhelmed.**",
        "viHL": "Nam: Khi bàn về mục tiêu ngắn hạn, nhiều người lầm tưởng rằng chúng chỉ áp dụng cho những tình huống cụ thể hoặc một số kiểu người nhất định. Vài người tin những mục tiêu này tạo áp lực và giới hạn sáng tạo, khiến chúng có vẻ không đáng công sức. Tuy nhiên, quan điểm này khá sai lệch. Thực tế, mục tiêu ngắn hạn có thể rất linh hoạt. Chúng cho bạn điều chỉnh kế hoạch khi cuộc sống thay đổi. Ví dụ, nếu bạn đặt mục tiêu đọc vài cuốn sách trong tháng này, bạn có thể nghĩ điều đó quá cứng nhắc, nhưng bạn dễ dàng thay đổi mục tiêu đó nếu có việc bất ngờ, như công việc hay sự kiện xã hội. Còn khi xét việc đặt mục tiêu nói chung, có một quan niệm phổ biến rằng có quá nhiều mục tiêu dẫn đến rối rắm và mất tập trung. Vài người cho rằng cách này làm mọi thứ phức tạp và khó tập trung vào điều thật sự quan trọng. Tuy nhiên, quan điểm này không nhận ra rằng mục tiêu rõ ràng thật ra giúp ngăn ngừa sai lầm. Chúng cho ta cảm giác về phương hướng, dẫn dắt lựa chọn của ta. Nhưng trớ trêu là nếu thiếu linh hoạt, ta có thể bỏ lỡ cơ hội sáng tạo. Vậy nên, dù cả mục tiêu ngắn hạn lẫn dài hạn đều hữu ích, điều quan trọng là cân bằng để tránh cảm giác quá tải."
      },
      {
        "num": 17,
        "intro": "Listen to a TV producer sharing his thoughts on the latest scripts for a new show. Choose the correct answers.",
        "questions": [
          {
            "q": "What does the producer think about the dialogues in the new show?",
            "a": "B. They seem unrealistic",
            "opts": [
              {
                "k": "A",
                "t": "They are natural"
              },
              {
                "k": "B",
                "t": "They seem unrealistic"
              },
              {
                "k": "C",
                "t": "They are too short"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"the dialogues feel a bit off... too polished, almost like the characters are reading from a script\" → thiếu tự nhiên.<br>• A sai: trái ngược.<br>• C sai: không chê ngắn."
          },
          {
            "q": "How is the current industry demand affecting the quality of script production?",
            "a": "C. It is negatively influencing script production",
            "opts": [
              {
                "k": "A",
                "t": "It improves quality"
              },
              {
                "k": "B",
                "t": "It has no effect"
              },
              {
                "k": "C",
                "t": "It is negatively influencing script production"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"this rush can hurt the quality of our scripts... we might lose the essence of good storytelling\".<br>• A, B sai: trái ngược — ảnh hưởng xấu, không phải cải thiện hay vô hại."
          }
        ],
        "t": "TV producer: Recently, I've been reviewing the scripts for our new show, and I can't help but notice that the dialogues feel a bit off. They come across as too polished, almost like the characters are reading from a script rather than having real conversations. I wonder if viewers will notice this lack of authenticity. Some might think it adds a nice touch, but I believe people connect better with genuine interactions. Then there's the issue of industry demand. While it's great that there's a push for more content, I feel like this rush can hurt the quality of our scripts. We're moving so fast that it's easy to overlook important details. Some might argue that the pressure leads to innovation, but I worry that we might lose the essence of good storytelling in the process. Balancing speed and quality is becoming increasingly difficult, and I hope we can maintain our standards.",
        "trHL": "Reviewing scripts for our new show, **the dialogues feel a bit off. They come across as too polished, almost like the characters are reading from a script** rather than having real conversations. Then there's industry demand — **this rush can hurt the quality of our scripts... we might lose the essence of good storytelling.**",
        "viHL": "Nhà sản xuất TV: Gần đây tôi xem lại kịch bản cho chương trình mới của chúng tôi, và tôi không khỏi nhận ra lời thoại nghe hơi lạ. Chúng có vẻ quá trau chuốt, gần như thể các nhân vật đang đọc kịch bản chứ không phải trò chuyện thật. Tôi tự hỏi liệu khán giả có nhận ra sự thiếu chân thực này không. Vài người có thể nghĩ nó thêm nét hay, nhưng tôi tin người ta kết nối tốt hơn với những tương tác chân thật. Rồi còn chuyện nhu cầu của ngành. Dù việc có sức ép tạo thêm nội dung là điều tốt, tôi thấy sự gấp gáp này có thể làm hại chất lượng kịch bản. Ta đi nhanh đến mức dễ bỏ qua những chi tiết quan trọng. Vài người có thể lập luận rằng áp lực dẫn đến đổi mới, nhưng tôi lo trong quá trình đó ta có thể đánh mất cái cốt lõi của việc kể chuyện hay. Cân bằng giữa tốc độ và chất lượng ngày càng khó, và tôi mong chúng ta giữ được tiêu chuẩn của mình."
      }
    ]
  },
  {
    "num": 15,
    "p1": [
      {
        "n": 1,
        "q": "A man is calling his mother. How long will he be late?",
        "opts": [
          {
            "k": "A",
            "t": "10 minutes"
          },
          {
            "k": "B",
            "t": "15 minutes"
          },
          {
            "k": "C",
            "t": "20 minutes"
          }
        ],
        "narration": "Man: Hi Mom, it's me. I'm stuck in traffic right now, so I'll be late. The train takes about 20 minutes, but I'll arrive 10 minutes late. Don't worry, though! We still have 15 minutes until our appointment with Mr. Smith. I'll hurry as much as I can. I just wanted to let you know, so you're not waiting too long!",
        "correct": "A",
        "a": "10 minutes",
        "trHL": "I'm stuck in traffic, so I'll be late. The train takes about 20 minutes, but **I'll arrive 10 minutes late.** We still have 15 minutes until our appointment.",
        "viHL": "Nam: Chào mẹ, con đây. Con đang kẹt xe nên sẽ trễ. Tàu mất khoảng 20 phút, **nhưng con sẽ tới trễ 10 phút.** Nhưng mẹ đừng lo! Mình vẫn còn 15 phút nữa mới tới giờ hẹn với ông Smith. Con sẽ cố nhanh nhất có thể. Con chỉ muốn báo để mẹ không phải đợi lâu! (→ trễ 10 phút)"
      },
      {
        "n": 2,
        "q": "A woman is going to the cinema with her husband. What time does the movie begin?",
        "opts": [
          {
            "k": "A",
            "t": "6:40"
          },
          {
            "k": "B",
            "t": "7:00"
          },
          {
            "k": "C",
            "t": "9:20"
          }
        ],
        "narration": "Woman: I just checked the movie schedule, and the film actually begins at 6:40, not at 7:00 like I thought. After the movie, we'll finish around 9:20. Do you want to grab something to eat afterward? We can go to that new restaurant nearby and relax after the movie. It'll be nice to talk about the film while enjoying a meal together!",
        "correct": "A",
        "a": "6:40",
        "trHL": "I just checked the movie schedule, and **the film actually begins at 6:40, not at 7:00 like I thought.**",
        "viHL": "Nữ: Tớ vừa xem lịch chiếu phim, và **phim thật ra bắt đầu lúc 6:40, không phải 7:00 như tớ tưởng.** Xem xong mình kết thúc khoảng 9:20. Cậu muốn đi ăn gì sau đó không? Mình có thể tới nhà hàng mới gần đây thư giãn sau khi xem phim. Vừa ăn vừa bàn về phim thì dễ chịu lắm! (→ 6:40)"
      },
      {
        "n": 3,
        "q": "A man is calling his friend. Where will they meet?",
        "opts": [
          {
            "k": "A",
            "t": "At school"
          },
          {
            "k": "B",
            "t": "By the park"
          },
          {
            "k": "C",
            "t": "In the cafe"
          }
        ],
        "narration": "Man: After finishing my classes at school, I wanted to ask if you'd like to meet up. How about we go to a café? It's a nice spot, but to be honest, we often end up there. I thought it might be refreshing to change things up a bit. How about we meet by the park instead? We can enjoy the fresh air and maybe take a walk. What do you think?",
        "correct": "B",
        "a": "By the park",
        "trHL": "How about we go to a café? We often end up there. I thought it might be refreshing to change. **How about we meet by the park instead?**",
        "viHL": "Nam: Sau khi tan học, tớ muốn hỏi cậu có muốn gặp nhau không. Hay mình tới quán cà phê nhé? Chỗ đó dễ chịu, nhưng thật ra mình hay tới đó rồi. Tớ nghĩ đổi chỗ chút cho mới mẻ. **Hay mình gặp ở công viên nhé?** Mình có thể hít thở không khí trong lành và đi dạo. Cậu thấy sao? (→ ở công viên)"
      },
      {
        "n": 4,
        "q": "Dan is going to university. Where should Dan turn right?",
        "opts": [
          {
            "k": "A",
            "t": "At the Main Street"
          },
          {
            "k": "B",
            "t": "At the hospital"
          },
          {
            "k": "C",
            "t": "At the traffic lights"
          }
        ],
        "narration": "Man: Hey! Today is my first day at university, and I want to make sure I'm on the right route. First, I'll go straight to Main Street. After that, I need to turn left at the hospital. I've heard that the university is not far from there. Once I reach the traffic lights, I'll turn right, and I should be able to see the campus soon. Is that the correct way?",
        "correct": "C",
        "a": "At the traffic lights",
        "trHL": "First, I'll go straight to Main Street, turn left at the hospital. **Once I reach the traffic lights, I'll turn right, and I should see the campus.**",
        "viHL": "Nam: Này! Hôm nay là ngày đầu tôi tới trường đại học, tôi muốn chắc là mình đi đúng đường. Đầu tiên tôi đi thẳng tới phố Main. Sau đó tôi rẽ trái ở bệnh viện. Nghe nói trường không xa chỗ đó. **Khi tới đèn giao thông, tôi rẽ phải, và sẽ thấy khuôn viên trường ngay.** Đúng đường chưa nhỉ? (→ ở đèn giao thông)"
      },
      {
        "n": 5,
        "q": "A saleswoman is talking to her customer. How much is the cheapest computer in the shop?",
        "opts": [
          {
            "k": "A",
            "t": "135 pounds"
          },
          {
            "k": "B",
            "t": "145 pounds"
          },
          {
            "k": "C",
            "t": "155 pounds"
          }
        ],
        "narration": "Woman: So, we have several options for your computer. The one priced at £145 is great for light gaming and everyday use. If you need something more powerful for complex tasks, I recommend the £155 model, which offers better performance. However, if you're looking for something basic for simple tasks, the cheapest option at £135 would be perfect.",
        "correct": "A",
        "a": "135 pounds",
        "trHL": "The £145 one is great for light gaming. The £155 model offers better performance. **If you're looking for something basic, the cheapest option at £135 would be perfect.**",
        "viHL": "Nữ: Vậy chúng tôi có vài lựa chọn máy tính cho anh. Cái giá £145 hợp chơi game nhẹ và dùng hằng ngày. Nếu anh cần thứ mạnh hơn cho tác vụ phức tạp, tôi gợi ý mẫu £155, hiệu năng tốt hơn. **Tuy nhiên, nếu anh tìm thứ cơ bản cho các việc đơn giản, lựa chọn rẻ nhất £135 sẽ hoàn hảo.** (câu hỏi hỏi máy cơ bản → £135)"
      },
      {
        "n": 6,
        "q": "A tour guide is introducing a famous building. What is this building currently used for?",
        "opts": [
          {
            "k": "A",
            "t": "A museum"
          },
          {
            "k": "B",
            "t": "A department store"
          },
          {
            "k": "C",
            "t": "A cinema"
          }
        ],
        "narration": "Man: Welcome, everyone! Today, I'd like to introduce you to this iconic building. Originally built in the 1920s, it served as a museum until 1940. After World War II, it was transformed into a cinema, showcasing films for the public. Today, this beautiful structure is now a bustling department store, offering a wide range of products.",
        "correct": "B",
        "a": "A department store",
        "trHL": "Originally built in the 1920s, it served as a museum until 1940. After the war, it became a cinema. **Today, this beautiful structure is now a bustling department store.**",
        "viHL": "Nam: Chào cả nhà! Hôm nay tôi muốn giới thiệu tòa nhà biểu tượng này. Xây từ thập niên 1920, ban đầu nó là bảo tàng cho tới năm 1940. Sau Thế chiến thứ hai, nó được chuyển thành rạp chiếu phim phục vụ công chúng. **Ngày nay, công trình đẹp này giờ là một trung tâm thương mại nhộn nhịp,** bày bán đủ loại sản phẩm. (câu hỏi: HIỆN NAY → trung tâm thương mại)"
      },
      {
        "n": 7,
        "q": "David is in an interview. What was his last job?",
        "opts": [
          {
            "k": "A",
            "t": "An engineer"
          },
          {
            "k": "B",
            "t": "A teacher"
          },
          {
            "k": "C",
            "t": "An electrician"
          }
        ],
        "narration": "Man: I studied engineering in school, but after graduation, I decided to pursue a different path. I found a teaching position that was very rewarding, as I enjoyed sharing knowledge with students. However, I eventually transitioned to working as an electrician, which has allowed me to apply my technical skills in a hands-on way. This job has been a great fit for me.",
        "correct": "C",
        "a": "An electrician",
        "trHL": "I studied engineering. I found a teaching position that was rewarding. **However, I eventually transitioned to working as an electrician.**",
        "viHL": "Nam: Tôi học kỹ thuật ở trường, nhưng sau khi tốt nghiệp, tôi quyết định theo con đường khác. Tôi từng làm giáo viên, công việc rất đáng giá vì tôi thích chia sẻ kiến thức với học trò. **Tuy nhiên, cuối cùng tôi chuyển sang làm thợ điện,** công việc cho phép tôi vận dụng kỹ năng kỹ thuật một cách thực hành. Nghề này rất hợp với tôi. (câu hỏi: nghề HIỆN TẠI → thợ điện)"
      },
      {
        "n": 8,
        "q": "A man is talking to his friend. Why does he choose to be a doctor?",
        "opts": [
          {
            "k": "A",
            "t": "To help people"
          },
          {
            "k": "B",
            "t": "To make his family proud"
          },
          {
            "k": "C",
            "t": "To make a lot of money"
          }
        ],
        "narration": "Man: I've always wanted to be a doctor. It's fulfilling to know that I can make a difference in someone's life. My family is also proud of this career choice, and they have encouraged me along the way. Some friends say doctors earn a lot of money, which is a nice bonus, but my main goal remains to save lives and provide care to those who need it most.",
        "correct": "A",
        "a": "To help people",
        "trHL": "I've always wanted to be a doctor. Some say doctors earn a lot, which is nice, **but my main goal remains to save lives and provide care to those who need it most.**",
        "viHL": "Nam: Tôi luôn muốn làm bác sĩ. Thật mãn nguyện khi biết mình có thể tạo khác biệt trong đời một ai đó. Gia đình tôi cũng tự hào về lựa chọn nghề này và luôn động viên tôi. Vài người bạn nói bác sĩ kiếm nhiều tiền, đó là một điểm cộng, **nhưng mục tiêu chính của tôi vẫn là cứu người và chăm sóc những ai cần nhất.** (→ giúp người)"
      },
      {
        "n": 9,
        "q": "A woman is talking to the police. What did she lose?",
        "opts": [
          {
            "k": "A",
            "t": "A necklace"
          },
          {
            "k": "B",
            "t": "A bag"
          },
          {
            "k": "C",
            "t": "A wallet"
          }
        ],
        "narration": "Woman: I need to report a loss. I went shopping for jewelry to buy a necklace for my friend's wedding. Afterward, I took the 7.30pm train home and realized I left my bag on the seat. Thankfully, I was holding my wallet, so I still have that. The bag had some important items in it, and I really hope to find it.",
        "correct": "B",
        "a": "A bag",
        "trHL": "I went shopping for jewelry. Afterward, I took the train home and **realized I left my bag on the seat.** Thankfully, I was holding my wallet.",
        "viHL": "Nữ: Tôi cần báo mất đồ. Tôi đi mua trang sức để mua một chiếc vòng cổ cho đám cưới bạn. Sau đó tôi lên chuyến tàu 7 giờ 30 tối về nhà và **nhận ra tôi để quên túi xách trên ghế.** May là tôi vẫn cầm ví nên còn giữ được. Trong túi có vài món quan trọng, tôi rất mong tìm lại được. (→ túi xách)"
      },
      {
        "n": 10,
        "q": "Tom is talking with his friend about his teachers. What is his favourite teacher?",
        "opts": [
          {
            "k": "A",
            "t": "Miss Taylor"
          },
          {
            "k": "B",
            "t": "Mr. Styles"
          },
          {
            "k": "C",
            "t": "Miss Brown"
          }
        ],
        "narration": "Man: This semester, I'm in Miss Taylor's class. She's a new teacher, so I'm still getting to know her style. I've heard great things, but I really miss Miss Brown. She was my favorite teacher! Miss Brown was so engaging and made learning fun. Unlike Mr. Styles, who is quite strict, Miss Brown always encouraged us to ask questions and express ourselves. I hope Miss Taylor will be just as inspiring!",
        "correct": "C",
        "a": "Miss Brown",
        "trHL": "This semester I'm in Miss Taylor's class. **But I really miss Miss Brown. She was my favorite teacher!** Unlike Mr. Styles, who is strict, Miss Brown encouraged us.",
        "viHL": "Nam: Học kỳ này tôi học lớp cô Taylor. Cô là giáo viên mới nên tôi vẫn đang làm quen với phong cách của cô. Tôi nghe nhiều lời khen, **nhưng tôi rất nhớ cô Brown. Cô ấy là giáo viên tôi thích nhất!** Cô Brown rất cuốn hút và khiến việc học trở nên vui. Khác với thầy Styles khá nghiêm khắc, cô Brown luôn khuyến khích chúng tôi đặt câu hỏi và bày tỏ bản thân. Mong cô Taylor cũng truyền cảm hứng như vậy! (→ cô Brown)"
      },
      {
        "n": 11,
        "q": "A woman is talking to a shop assistant. Why does the woman return the dress?",
        "opts": [
          {
            "k": "A",
            "t": "Because of its size"
          },
          {
            "k": "B",
            "t": "Because of its color"
          },
          {
            "k": "C",
            "t": "Because of its pattern"
          }
        ],
        "narration": "Woman: I'd like to return this dress, please. The pattern is really beautiful, and I love it! The color is a bit unusual for me, but it looks nice when I wear it. The main issue is the size; it's too small. I hoped to lose weight, but I don't think I can do it in time. I just bought it yesterday, so I hope the return process is easy.",
        "correct": "A",
        "a": "Because of its size",
        "trHL": "I'd like to return this dress. The pattern is beautiful. The color is a bit unusual but nice. **The main issue is the size; it's too small.**",
        "viHL": "Nữ: Tôi muốn trả lại chiếc váy này. Họa tiết rất đẹp, tôi thích lắm! Màu hơi lạ so với tôi, nhưng mặc lên trông cũng đẹp. **Vấn đề chính là kích cỡ; nó quá nhỏ.** Tôi đã mong giảm cân, nhưng chắc không kịp. Tôi vừa mua hôm qua, nên mong quy trình trả lại dễ dàng. (→ do kích cỡ)"
      },
      {
        "n": 12,
        "q": "Louis is having dinner in a new restaurant. What is his opinion about that restaurant?",
        "opts": [
          {
            "k": "A",
            "t": "The price is cheap"
          },
          {
            "k": "B",
            "t": "The food is delicious"
          },
          {
            "k": "C",
            "t": "The service is slow"
          }
        ],
        "narration": "Man: I'm not impressed with this new restaurant. Honestly, we shouldn't have chosen to eat here. The prices are high, and I'm not even sure if the food is good or not. But what really bothers me is the slow service. It's taking forever to get our orders. It's been 25 minutes and I'm so hungry!",
        "correct": "C",
        "a": "The service is slow",
        "trHL": "I'm not impressed with this restaurant. The prices are high. **But what really bothers me is the slow service. It's been 25 minutes and I'm so hungry!**",
        "viHL": "Nam: Tôi không ấn tượng với nhà hàng mới này. Thật lòng, đáng ra mình không nên chọn ăn ở đây. Giá cao, mà tôi còn chẳng chắc đồ ăn có ngon không. **Nhưng điều thực sự làm tôi khó chịu là phục vụ chậm.** Chờ mãi mới có món. Đã 25 phút rồi mà tôi đói quá! (→ phục vụ chậm)"
      },
      {
        "n": 13,
        "q": "A teacher is talking to her students. Where are the students now?",
        "opts": [
          {
            "k": "A",
            "t": "At school"
          },
          {
            "k": "B",
            "t": "In a townhouse"
          },
          {
            "k": "C",
            "t": "In a museum"
          }
        ],
        "narration": "Woman: I'm so glad we decided to take this field trip. It's a great way to learn about history in a more interactive way. I know some of you were hoping we could visit the museum instead, but I think this townhouse trip is a more unique experience. It is also near our school, which is more convenient for you. I hope you're all enjoying yourselves and learning a lot today!",
        "correct": "B",
        "a": "In a townhouse",
        "trHL": "I know some of you wanted to visit the museum, **but I think this townhouse trip is a more unique experience. It is also near our school.**",
        "viHL": "Nữ: Tôi rất mừng vì mình quyết định đi chuyến dã ngoại này. Đây là cách hay để tìm hiểu lịch sử một cách sinh động hơn. Tôi biết vài bạn muốn thăm bảo tàng thay vì thế, **nhưng tôi nghĩ chuyến đi nhà phố (townhouse) này là một trải nghiệm độc đáo hơn. Nó cũng gần trường mình,** nên tiện hơn cho các bạn. Mong các bạn đều vui và học được nhiều điều hôm nay! (→ trong một nhà phố)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → When they like listening to music)",
      "intro": "Listen to opinions of 4 people A, B, C, D about when they like listening to music. Choose the correct answer.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "To relax",
          "t": "I've always found music to be the best way to unwind after a long day. I like to listen to music when I want to relax. It helps me switch off from everything, whether I'm lying on the couch or taking a walk in the park. I usually go for something soft and calming, like acoustic or classical music. It's my way of de-stressing and escaping from all the noise of everyday life. I just close my eyes, and the music takes me away.",
          "letter": "A",
          "trHL": "**I like to listen to music when I want to relax.** I usually go for something soft and calming.",
          "viHL": "Người A: Tôi luôn thấy âm nhạc là cách tốt nhất để xả hơi sau một ngày dài. **Tôi thích nghe nhạc khi muốn thư giãn.** Nó giúp tôi tạm gác mọi thứ, dù đang nằm trên ghế sofa hay đi dạo công viên. Tôi thường chọn nhạc nhẹ, êm dịu như acoustic hoặc cổ điển. Đó là cách tôi giải tỏa căng thẳng và thoát khỏi ồn ào thường ngày. Tôi chỉ cần nhắm mắt lại, và âm nhạc đưa tôi đi. (→ để thư giãn)"
        },
        {
          "label": "Speaker B",
          "answer": "While studying",
          "t": "Person B: For me, music is a must when I'm studying. I know some people find it distracting, but I actually concentrate better when there's music playing in the background. I usually pick something without lyrics, like instrumental or electronic music, so it doesn't interrupt my thinking. It keeps me focused and helps me stay motivated when I'm working on long assignments or preparing for exams. It's become part of my study routine now.",
          "letter": "B",
          "trHL": "**Music is a must when I'm studying.** I pick something without lyrics.",
          "viHL": "Người B: Với tôi, nhạc là thứ không thể thiếu khi học. **Tôi biết vài người thấy nó gây phân tâm, nhưng tôi lại tập trung tốt hơn khi có nhạc nền.** Tôi thường chọn thứ không lời, như nhạc không lời hoặc electronic, để không làm gián đoạn suy nghĩ. Nó giữ tôi tập trung và có động lực khi làm bài dài hoặc ôn thi. Giờ nó đã thành một phần thói quen học của tôi. (→ khi học)"
        },
        {
          "label": "Speaker C",
          "answer": "While singing",
          "t": "Person C: I've always loved singing, so I listen to music whenever I feel like practicing my vocals. It's not just about listening for fun; I like to sing along and try to improve my voice. Whether it's pop songs or karaoke tracks, I find it really enjoyable and a great way to express myself. Sometimes I even record myself to see how I'm doing. It's a fun hobby, and I love exploring new songs and melodies.",
          "letter": "C",
          "trHL": "**I listen to music whenever I feel like practicing my vocals.** I like to sing along.",
          "viHL": "Người C: Tôi luôn mê hát, nên **tôi nghe nhạc mỗi khi muốn luyện thanh.** Không chỉ nghe cho vui; tôi thích hát theo và cố cải thiện giọng. Dù là nhạc pop hay bản karaoke, tôi thấy rất thú vị và là cách hay để thể hiện bản thân. Đôi khi tôi còn tự thu âm để xem mình hát thế nào. Đó là sở thích vui, và tôi thích khám phá những bài hát và giai điệu mới. (→ khi hát)"
        },
        {
          "label": "Speaker D",
          "answer": "After waking up",
          "t": "Person D: I like to start my day with music as soon as I wake up. It helps me feel energized and ready for whatever lies ahead. As soon as I get out of bed, I turn on my favorite playlist, which is usually full of upbeat, happy songs. It's like my morning ritual, setting the mood for the day and getting me in a good headspace. Music really helps kick-start my mornings on a positive note!",
          "letter": "D",
          "trHL": "**I like to start my day with music as soon as I wake up.** It's like my morning ritual.",
          "viHL": "Người D: **Tôi thích bắt đầu ngày mới bằng âm nhạc ngay khi thức dậy.** Nó giúp tôi thấy tràn năng lượng và sẵn sàng cho mọi thứ phía trước. Vừa ra khỏi giường là tôi bật playlist yêu thích, thường đầy những bài vui tươi, sôi động. Như một nghi thức buổi sáng, tạo tâm trạng cho cả ngày và đưa tôi vào trạng thái tinh thần tốt. Âm nhạc thật sự giúp khởi động buổi sáng của tôi một cách tích cực! (→ sau khi thức dậy)"
        }
      ],
      "qnum": 14,
      "pool": [
        "To relax",
        "While studying",
        "While singing",
        "After waking up"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing singers and music. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both the man and the woman.",
      "statements": [
        {
          "text": "Singer can be good models for the young.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"singers can be good role models for young people\". Nam hoài nghi → chỉ Nữ."
        },
        {
          "text": "Taste in music is a highly personal thing.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"taste in music... is such a highly personal thing\"; Nữ \"Absolutely! Everyone has their own preferences\" → Both."
        },
        {
          "text": "Music is a universal language.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"music... is a universal language\". Nữ phản đối (\"I don't fully agree\") → chỉ Nam."
        },
        {
          "text": "Music can be used to manipulate people's feelings.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"music can be used to manipulate people's feelings\"; Nữ \"Definitely!... Music has that incredible power\" → Both."
        }
      ],
      "transcript": "Statement | Answer  Woman: You know, I really believe that singers can be good role models for young people. Their influence can inspire kids to pursue their dreams and express themselves. Just think about how many young artists start singing because they look up to someone famous. Man: I'm not so sure about that. While some singers may have positive messages, others don't always set the best example. Sometimes their lifestyles can be quite the opposite of what we'd want kids to emulate. Woman: Fair point, but I think many young fans look up to their favorite artists and adopt their values. Artists like Taylor Swift or Ed Sheeran often promote kindness and hard work. Man: I get that. But when it comes to taste in music, it's such a highly personal thing. What resonates with one person might not resonate with another. I mean, I might love rock while my friend prefers classical! Woman: Absolutely! Everyone has their own preferences, and that's what makes music so interesting. It's like a reflection of our individual personalities. Man: Exactly! And speaking of music, I believe it's a universal language that connects people from different cultures. You can go anywhere in the world and find someone who enjoys music. Woman: I don't fully agree with that. While music can connect people, its meanings can vary greatly between cultures. A song that makes one group happy might not even be understood by another. Man: True, but one thing we can both agree on is that music can be used to manipulate people's feelings, whether in advertising or emotional moments in movies. Woman: Definitely! It's amazing how a song can evoke such strong emotions in us. Just think about those movie soundtracks that give you chills or make you cry. Music has that incredible power. Man: Right? It's fascinating how a simple melody can tap into our emotions so deeply.",
      "qnum": 15,
      "trHL": "Woman: **I really believe that singers can be good role models for young people.** Man: I'm not so sure. Man: When it comes to **taste in music, it's such a highly personal thing.** Woman: **Absolutely! Everyone has their own preferences.** Man: **Music is a universal language that connects people.** Woman: **I don't fully agree with that.** Man: One thing we both agree on is that **music can be used to manipulate people's feelings.** Woman: **Definitely!... Music has that incredible power.**",
      "viHL": "Nữ: Cậu biết đấy, tớ thật sự tin ca sĩ có thể là hình mẫu tốt cho giới trẻ. Ảnh hưởng của họ có thể truyền cảm hứng cho trẻ theo đuổi ước mơ và thể hiện bản thân. Cứ nghĩ xem bao nhiêu nghệ sĩ trẻ bắt đầu ca hát vì họ ngưỡng mộ một người nổi tiếng. Nam: Tớ không chắc lắm về điều đó. Dù vài ca sĩ có thông điệp tích cực, nhiều người khác không phải lúc nào cũng nêu gương tốt nhất. Đôi khi lối sống của họ trái ngược với những gì ta muốn trẻ noi theo. Nữ: Ý hay, nhưng tớ nghĩ nhiều fan trẻ ngưỡng mộ nghệ sĩ yêu thích và tiếp nhận giá trị của họ. Những nghệ sĩ như Taylor Swift hay Ed Sheeran thường lan tỏa lòng tử tế và sự chăm chỉ. Nam: Tớ hiểu. Nhưng nói đến gu âm nhạc, đó là chuyện rất cá nhân. Điều đồng điệu với người này có thể không đồng điệu với người khác. Ý tớ là, tớ có thể mê rock trong khi bạn tớ thích cổ điển! Nữ: Chắc chắn rồi! Ai cũng có sở thích riêng, và đó là điều khiến âm nhạc thú vị. Nó như phản chiếu cá tính riêng của mỗi người. Nam: Chính xác! Và nói về âm nhạc, tớ tin nó là ngôn ngữ chung kết nối con người từ các nền văn hóa khác nhau. Bạn đi bất cứ đâu trên thế giới cũng tìm được người thích âm nhạc. Nữ: Tớ không hoàn toàn đồng ý. Dù âm nhạc có thể kết nối con người, ý nghĩa của nó có thể khác nhau nhiều giữa các nền văn hóa. Một bài khiến nhóm này vui có thể nhóm khác còn chẳng hiểu. Nam: Đúng, nhưng một điều cả hai ta đều đồng ý là âm nhạc có thể được dùng để tác động cảm xúc của người ta, dù trong quảng cáo hay những khoảnh khắc xúc động trong phim. Nữ: Chắc chắn! Thật kỳ diệu khi một bài hát khơi dậy trong ta cảm xúc mạnh đến vậy. Cứ nghĩ đến những bản nhạc phim khiến bạn nổi da gà hay bật khóc. Âm nhạc có sức mạnh phi thường đó. Nam: Đúng nhỉ? Thật thú vị khi một giai điệu đơn giản lại chạm sâu đến cảm xúc của ta."
    },
    "p4": [
      {
        "num": 16,
        "intro": "A man is sharing a new guidebook. Choose the correct answer.",
        "questions": [
          {
            "q": "What does this guidebook offer to its audience?",
            "a": "B. It creates an adventure",
            "opts": [
              {
                "k": "A",
                "t": "A list of famous landmarks"
              },
              {
                "k": "B",
                "t": "It creates an adventure"
              },
              {
                "k": "C",
                "t": "Cheap hotel deals"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"it makes each journey feel like an adventure... unforgettable memories\".<br>• A sai: trái ngược — \"Instead of simply listing famous landmarks\".<br>• C sai: không nhắc khách sạn giá rẻ."
          },
          {
            "q": "What is the speaker's opinion about this guidebook?",
            "a": "C. It is suitable for particular generations",
            "opts": [
              {
                "k": "A",
                "t": "It suits everyone"
              },
              {
                "k": "B",
                "t": "It is outdated"
              },
              {
                "k": "C",
                "t": "It is suitable for particular generations"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"This guidebook resonates well with younger travelers today\" → hợp với thế hệ nhất định.<br>• A sai: không hợp mọi người (người khác thấy khó/lạc hậu).<br>• B sai: người nói bác bỏ ý lạc hậu."
          }
        ],
        "t": "This guidebook is designed to inspire exploration and curiosity. Instead of simply listing famous landmarks, it encourages readers to step off the beaten path and discover hidden gems. For example, it includes local stories, unique activities, and tips for immersing oneself in the culture of the places they visit. Some might think it is a little bit difficult to navigate, but in reality, it makes each journey feel like an adventure, allowing travelers to create unforgettable memories and experiences that go beyond the typical sightseeing. This guidebook resonates well with younger travelers today. Some say it's only for seasoned explorers because it focuses on local cultures, which beginners might find confusing. Others think it's outdated for those who prefer modern apps. However, it encourages real connections and unique experiences, helping travelers engage with locals.",
        "trHL": "This guidebook is designed to inspire exploration. Instead of simply listing famous landmarks, **it makes each journey feel like an adventure, allowing travelers to create unforgettable memories.** **This guidebook resonates well with younger travelers today.** Some say it's only for seasoned explorers, others think it's outdated — however, it encourages real connections.",
        "viHL": "Cuốn cẩm nang du lịch này được thiết kế để khơi dậy sự khám phá và tò mò. Thay vì chỉ liệt kê những địa danh nổi tiếng, nó khuyến khích độc giả rời khỏi lối mòn và tìm ra những viên ngọc ẩn giấu. Ví dụ, nó gồm những câu chuyện địa phương, hoạt động độc đáo và mẹo để hòa mình vào văn hóa nơi họ ghé thăm. Vài người có thể nghĩ nó hơi khó dùng, nhưng thật ra nó khiến mỗi chuyến đi như một cuộc phiêu lưu, cho du khách tạo nên những kỷ niệm và trải nghiệm khó quên vượt ra ngoài kiểu tham quan thông thường. Cuốn cẩm nang này rất hợp với du khách trẻ ngày nay. Vài người nói nó chỉ dành cho những nhà thám hiểm dày dạn vì nó tập trung vào văn hóa địa phương, điều mà người mới có thể thấy khó hiểu. Người khác cho rằng nó lỗi thời với những ai thích các ứng dụng hiện đại. Tuy nhiên, nó khuyến khích những kết nối thật và trải nghiệm độc đáo, giúp du khách gắn kết với người dân địa phương."
      },
      {
        "num": 17,
        "intro": "A reviewer discussing a book about the life of a scientist. Choose the correct answer.",
        "questions": [
          {
            "q": "What does the speaker say about the way of writing?",
            "a": "B. It is exciting to read",
            "opts": [
              {
                "k": "A",
                "t": "It is boring"
              },
              {
                "k": "B",
                "t": "It is exciting to read"
              },
              {
                "k": "C",
                "t": "It is too technical"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"the way of writing is exciting for readers... bringing complex concepts to life\".<br>• A sai: trái ngược.<br>• C sai: \"not more of a textbook\"."
          },
          {
            "q": "What does the speaker say about the overall content of the book?",
            "a": "A. It has been written for a general audience",
            "opts": [
              {
                "k": "A",
                "t": "It has been written for a general audience"
              },
              {
                "k": "B",
                "t": "Only for experts"
              },
              {
                "k": "C",
                "t": "A textbook"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"it has been written for a general audience... welcomes everyone\".<br>• B, C sai: trái ngược — \"Unlike other works only suitable for experts\", không phải sách giáo khoa."
          }
        ],
        "t": "Reviewer: Today, I want to share my thoughts on a fascinating book about the life of renowned scientist Dr. Emily Carter. One of the standout features of this book is that the way of writing is exciting for readers. The author has a talent for bringing complex scientific concepts to life, making it an engaging experience. While some may expect a heavy focus on technical details, this book skillfully balances science with storytelling, ensuring that it remains accessible. It's definitely not more of a textbook than a biography; instead, it invites readers into the scientist's world in a relatable way. Overall, I'd say it has been written for a general audience. The author's aim seems to be to inspire curiosity about science and encourage readers from all backgrounds to appreciate the contributions of Dr. Carter. Unlike other works that are only suitable for experts in the field, this book truly welcomes everyone to explore the life of an extraordinary scientist.",
        "trHL": "A book about Dr. Emily Carter. **One standout feature is that the way of writing is exciting for readers,** bringing complex concepts to life. It's not more of a textbook than a biography. **Overall, it has been written for a general audience** — unlike works only suitable for experts, this book welcomes everyone.",
        "viHL": "Người điểm sách: Hôm nay, tôi muốn chia sẻ cảm nghĩ về một cuốn sách hấp dẫn viết về cuộc đời nhà khoa học lừng danh, Tiến sĩ Emily Carter. Một trong những điểm nổi bật của cuốn sách là cách viết hào hứng cho người đọc. Tác giả có tài thổi hồn vào những khái niệm khoa học phức tạp, biến việc đọc thành một trải nghiệm cuốn hút. Dù vài người có thể mong đợi sự tập trung nặng vào chi tiết kỹ thuật, cuốn sách khéo léo cân bằng khoa học với cách kể chuyện, đảm bảo nó vẫn dễ tiếp cận. Nó chắc chắn không giống một cuốn giáo trình hơn là một cuốn tiểu sử; thay vào đó, nó mời gọi độc giả bước vào thế giới của nhà khoa học một cách gần gũi. Nhìn chung, tôi cho rằng nó được viết cho độc giả đại chúng. Mục tiêu của tác giả dường như là khơi dậy sự tò mò về khoa học và khuyến khích độc giả từ mọi hoàn cảnh trân trọng những đóng góp của Tiến sĩ Carter. Khác với những tác phẩm chỉ phù hợp cho chuyên gia trong ngành, cuốn sách này thật sự chào đón tất cả mọi người khám phá cuộc đời một nhà khoa học phi thường."
      }
    ]
  },
  {
    "num": 16,
    "p1": [
      {
        "n": 1,
        "q": "Where is she taking the staff to?",
        "opts": [
          {
            "k": "A",
            "t": "To a different city"
          },
          {
            "k": "B",
            "t": "To a different country"
          },
          {
            "k": "C",
            "t": "To a village"
          }
        ],
        "correct": "B",
        "a": "To a different country",
        "narration": "Woman: I’d like to tell you about our company trip next month. This year, we are not visiting another city in our country like before. Instead, we are taking all the staff to a different country for five days. It will be a great chance to relax, learn about a new culture, and spend time together outside work.",
        "trHL": "This year, we are not visiting another city like before. Instead, we are **taking all the staff to a different country** for five days.",
        "viHL": "Nữ: Năm nay chúng ta không đến một thành phố khác như trước. Thay vào đó, **chúng ta đưa toàn bộ nhân viên sang một nước khác** trong năm ngày."
      },
      {
        "n": 2,
        "q": "What time does the party start?",
        "opts": [
          {
            "k": "A",
            "t": "Five o’clock"
          },
          {
            "k": "B",
            "t": "Four o’clock"
          },
          {
            "k": "C",
            "t": "Three o’clock"
          }
        ],
        "correct": "C",
        "a": "Three o’clock",
        "narration": "Man: Just a quick reminder about Anna’s birthday party this Saturday. The party will start at three o’clock in the afternoon at her house. There will be music, games, and lots of food. Please try to arrive on time.",
        "trHL": "The party will start at **three o’clock** in the afternoon at her house.",
        "viHL": "Nam: Nhắc nhanh về tiệc sinh nhật của Anna thứ Bảy này. **Tiệc sẽ bắt đầu lúc ba giờ** chiều tại nhà cô ấy."
      },
      {
        "n": 3,
        "q": "Which bus stop number is near the boy’s house?",
        "opts": [
          {
            "k": "A",
            "t": "Ten"
          },
          {
            "k": "B",
            "t": "Nine"
          },
          {
            "k": "C",
            "t": "Eight"
          }
        ],
        "correct": "C",
        "a": "Eight",
        "narration": "Boy: To get to my house, you can take the bus from the city center. Several buses stop near my neighborhood, but the easiest one is bus number eight. It stops just across the street from my home.",
        "trHL": "Several buses stop near my neighborhood, but the easiest one is **bus number eight**.",
        "viHL": "Nam: Nhiều tuyến xe dừng gần khu tôi ở, nhưng dễ nhất là **xe buýt số tám**."
      },
      {
        "n": 4,
        "q": "Why can’t he do that job today?",
        "opts": [
          {
            "k": "A",
            "t": "He has another appointment"
          },
          {
            "k": "B",
            "t": "He is sick"
          },
          {
            "k": "C",
            "t": "He has to eat"
          }
        ],
        "correct": "A",
        "a": "He has another appointment",
        "narration": "Woman: Tom said he would like to help us today, but he can’t come anymore. This morning he remembered that he already has another appointment in the afternoon. It’s something important, so he cannot cancel it.",
        "trHL": "This morning he remembered that he **already has another appointment** in the afternoon.",
        "viHL": "Nữ: Sáng nay anh ấy nhớ ra **đã có một cuộc hẹn khác** vào buổi chiều."
      },
      {
        "n": 5,
        "q": "Which room will the director’s presentation be in?",
        "opts": [
          {
            "k": "A",
            "t": "The main hall"
          },
          {
            "k": "B",
            "t": "The lecture room"
          },
          {
            "k": "C",
            "t": "The meeting room"
          }
        ],
        "correct": "C",
        "a": "The meeting room",
        "narration": "Man: There has been a small change to today’s schedule. The director’s presentation will not take place in the main hall because the room is being prepared for another event. Instead, everyone should go to the meeting room on the second floor.",
        "trHL": "The presentation will not be in the main hall. Instead, everyone should go to **the meeting room** on the second floor.",
        "viHL": "Nam: Bài thuyết trình sẽ không ở hội trường chính. Thay vào đó, mọi người **đến phòng họp** ở tầng hai."
      },
      {
        "n": 6,
        "q": "How much money is left in the kitchen?",
        "opts": [
          {
            "k": "A",
            "t": "20 pounds"
          },
          {
            "k": "B",
            "t": "10 pounds"
          },
          {
            "k": "C",
            "t": "30 pounds"
          }
        ],
        "correct": "B",
        "a": "10 pounds",
        "narration": "Woman: Before we go shopping, I checked the money in the kitchen drawer. Yesterday evening there were fifteen pounds, but this morning my brother used five pounds to buy bread and milk. That means there are only ten pounds left now.",
        "trHL": "There were fifteen pounds, but my brother used five pounds, so there are only **ten pounds** left.",
        "viHL": "Nữ: Tối qua có mười lăm bảng, em tôi dùng năm bảng, nên **chỉ còn mười bảng**."
      },
      {
        "n": 7,
        "q": "What is the new medical center next to?",
        "opts": [
          {
            "k": "A",
            "t": "A bus station"
          },
          {
            "k": "B",
            "t": "Train station"
          },
          {
            "k": "C",
            "t": "An airport"
          }
        ],
        "correct": "B",
        "a": "Train station",
        "narration": "Man: The town has recently opened a new health center for local people. It is in a convenient location. The building is right next to the train station, only a short walk from the main entrance.",
        "trHL": "The building is **right next to the train station**, only a short walk from the entrance.",
        "viHL": "Nam: Toà nhà **ngay cạnh nhà ga tàu**, chỉ đi bộ một đoạn ngắn từ lối vào chính."
      },
      {
        "n": 8,
        "q": "What time do they arrange the meeting?",
        "opts": [
          {
            "k": "A",
            "t": "5:30 pm"
          },
          {
            "k": "B",
            "t": "4:00 pm"
          },
          {
            "k": "C",
            "t": "4:30 pm"
          }
        ],
        "correct": "A",
        "a": "5:30 pm",
        "narration": "Woman: We finally arranged a time for tomorrow’s meeting. At first, we wanted to meet at four o’clock, but some members were still busy. After discussing, we agreed to begin the meeting at half past five in the evening.",
        "trHL": "We wanted to meet at four, but after discussing we agreed to begin the meeting **at half past five**.",
        "viHL": "Nữ: Ban đầu muốn họp lúc bốn giờ, nhưng cuối cùng thống nhất **bắt đầu lúc năm giờ rưỡi** chiều."
      },
      {
        "n": 9,
        "q": "Which floor is the French class on?",
        "opts": [
          {
            "k": "A",
            "t": "On the ground floor"
          },
          {
            "k": "B",
            "t": "On the third floor"
          },
          {
            "k": "C",
            "t": "On the second floor"
          }
        ],
        "correct": "C",
        "a": "On the second floor",
        "narration": "Woman: Welcome to the language center. The French class will not be on the ground floor like last week because those rooms are being repaired. Instead, students need to go to the second floor. There will be signs to help you.",
        "trHL": "The French class will not be on the ground floor. Instead, students need to go to **the second floor**.",
        "viHL": "Nữ: Lớp tiếng Pháp sẽ không ở tầng trệt nữa. Thay vào đó, học viên cần **lên tầng hai**."
      },
      {
        "n": 10,
        "q": "The man has a new job. How many days does he have to work?",
        "opts": [
          {
            "k": "A",
            "t": "Five days"
          },
          {
            "k": "B",
            "t": "Three days"
          },
          {
            "k": "C",
            "t": "Four days"
          }
        ],
        "correct": "B",
        "a": "Three days",
        "narration": "Woman: My brother has recently started a new job at a small restaurant. At first he thought he would work every weekday, but the manager explained the schedule. Because the restaurant is still new, he only has to work three days each week at the moment.",
        "trHL": "Because the restaurant is still new, he only has to work **three days each week** at the moment.",
        "viHL": "Nữ: Vì nhà hàng còn mới, hiện tại anh ấy **chỉ phải làm ba ngày** mỗi tuần."
      },
      {
        "n": 11,
        "q": "What is this man going to do?",
        "opts": [
          {
            "k": "A",
            "t": "Eat something"
          },
          {
            "k": "B",
            "t": "Go to sleep"
          },
          {
            "k": "C",
            "t": "Get something to drink"
          }
        ],
        "correct": "A",
        "a": "Eat something",
        "narration": "Man: After finishing work this evening, Daniel realized he had not eaten anything since lunch. He first thought about going straight home, but he felt too hungry. He said he was going to get something to eat and then continue his evening plans.",
        "trHL": "He felt too hungry, so he said he was going to **get something to eat** before going home.",
        "viHL": "Nam: Anh ấy quá đói, nên nói sẽ **đi kiếm gì đó để ăn** trước khi về."
      },
      {
        "n": 12,
        "q": "What time is dinner?",
        "opts": [
          {
            "k": "A",
            "t": "8:30 pm"
          },
          {
            "k": "B",
            "t": "7:30 pm"
          },
          {
            "k": "C",
            "t": "9:30 pm"
          }
        ],
        "correct": "B",
        "a": "7:30 pm",
        "narration": "Woman: Just a reminder about tonight’s family dinner at my grandparents’ house. Some people thought it would begin at seven o’clock, but the time has changed slightly. Dinner will now start at half past seven in the evening.",
        "trHL": "Some thought it would begin at seven, but dinner will now start **at half past seven**.",
        "viHL": "Nữ: Một số người tưởng là bảy giờ, nhưng **bữa tối giờ bắt đầu lúc bảy giờ rưỡi**."
      },
      {
        "n": 13,
        "q": "How much does a bus card cost?",
        "opts": [
          {
            "k": "A",
            "t": "$20"
          },
          {
            "k": "B",
            "t": "$10"
          },
          {
            "k": "C",
            "t": "$30"
          }
        ],
        "correct": "A",
        "a": "$20",
        "narration": "Man: If you travel around the city by bus every day, it is better to buy a bus card instead of single tickets. The card can be used on all city buses and is valid for one month. At the moment, a new bus card costs twenty dollars, and you can buy one at the main bus station.",
        "trHL": "At the moment, a new bus card costs **twenty dollars**, and you can buy one at the main bus station.",
        "viHL": "Nam: Hiện tại, **một thẽ xe buýt mới giá hai mươi đô**, mua được ở bến xe chính."
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Where they like studying)",
      "intro": "Four people are discussing where they like to study. Complete the sentences. Use each answer only once. You will not need two of the answers.",
      "qnum": 14,
      "pool": [
        "On public transport",
        "In the coffee shop",
        "At home",
        "While traveling abroad",
        "In a shared workspace",
        "In the park"
      ],
      "speakers": [
        {
          "label": "Speaker A",
          "letter": "A",
          "answer": "In the coffee shop",
          "t": "I don’t like studying in very quiet places such as at home or in the library because I get sleepy easily and might even fall asleep while studying. There’s a coffee shop near my house, and I often go there to study because the presence of other people makes me feel more motivated. I find that I achieve higher productivity when I’m there.",
          "trHL": "Quiet places make me sleepy. **There’s a coffee shop near my house, and I often go there to study** because other people make me feel more motivated.",
          "viHL": "Người A: Nơi quá yên tĩnh làm tôi buồn ngủ. **Có một quán cà phê gần nhà và tôi hay ra đó học** vì có người xung quanh khiến tôi có động lực hơn."
        },
        {
          "label": "Speaker B",
          "letter": "B",
          "answer": "In the park",
          "t": "I notice that most people prefer doing their homework in the classroom, but for me, those chairs are way too hard. I prefer sitting under the trees in the park to study—it’s cool, and the air is fresh. There’s a famous coffee shop across from where I sit, and they serve really good coffee.",
          "trHL": "Classroom chairs are too hard. **I prefer sitting under the trees in the park to study** — it’s cool and the air is fresh.",
          "viHL": "Người B: Ghế lớp học cứng quá. **Tôi thích ngồi dưới tán cây trong công viên để học** — mát và không khí trong lành. (Quán cà phê chỉ ở đối diện, không phải nơi cô ấy học → bẫy.)"
        },
        {
          "label": "Speaker C",
          "letter": "C",
          "answer": "On public transport",
          "t": "The distance from my house to school is 20 km, and it usually takes me an hour to get there. So, when I’m on the train, I use the time to do homework and review the lessons for the day. Some people say studying like this can be distracting, but I find it very effective.",
          "trHL": "It takes an hour to get to school. **When I’m on the train, I use the time to do homework** and review the lessons.",
          "viHL": "Người C: Đi học mất một tiếng. **Khi ở trên tàu, tôi tận dụng thời gian để làm bài** và ôn lại bài học."
        },
        {
          "label": "Speaker D",
          "letter": "D",
          "answer": "At home",
          "t": "I don’t like studying in very crowded places because I can’t focus well. I usually sit on the sofa in the living room to study. My parents often travel for work, so my house is very quiet.",
          "trHL": "Crowded places break my focus. **I usually sit on the sofa in the living room to study**, and my house is very quiet.",
          "viHL": "Người D: Nơi đông người làm tôi mất tập trung. **Tôi thường ngồi trên ghế sofa phòng khách để học**, nhà tôi rất yên tĩnh."
        }
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing children and technology. Read the statements and decide whose opinion matches best: the man’s, the woman’s, or both.",
      "qnum": 15,
      "transcript": "Man: I’ve been thinking about how children use technology nowadays. They seem very interested in learning through computers, tablets, and educational apps.\nWoman: I agree. Technology-based lessons can make learning more enjoyable, and many children are excited to use digital tools in class.\nMan: However, technology can also affect their communication skills. Some children spend so much time online that they find it difficult to communicate face to face.\nWoman: Yes, I’ve noticed that too. They may feel confident when sending messages, but they struggle to have conversations without a device.\nMan: Another problem is that many families don’t know how to manage their children’s use of technology. Parents need more support and guidance to set rules at home.\nWoman: That may be true, but I also believe children can learn to control their own online behaviour. With proper education, they can understand when to stop and how to interact responsibly.",
      "trHL": "Man: children **seem very interested in learning through** apps. Woman: **I agree.** … Man: families **don’t know how to manage** children’s technology. Woman: children **can learn to control their own online behaviour.**",
      "viHL": "Nam: trẻ **rất hứng thú học qua** ứng dụng. Nữ: **Tôi đồng ý.** … Nam: nhiều gia đình **không biết quản lý** việc dùng công nghệ. Nữ: trẻ **có thể học cách tự kiểm soát hành vi trực tuyến.**",
      "statements": [
        {
          "text": "Children are interested in technology-based learning.",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nam nói trẻ “very interested in learning through computers, tablets, apps”; Nữ đồng tình “Technology-based lessons can make learning more enjoyable” → cả hai cùng ý."
        },
        {
          "text": "Children have trouble communicating offline.",
          "answer": "Both",
          "ex": "<b>Cả hai.</b> Nam: “find it difficult to communicate face to face”; Nữ: “they struggle to have conversations without a device” → cả hai."
        },
        {
          "text": "Families need help managing technology.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói “many families don’t know how to manage… parents need more support and guidance”. Nữ chuyển sang ý khác (trẻ tự kiểm soát) nên không phải Both."
        },
        {
          "text": "Children can learn to regulate their online interactions.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ: “children can learn to control their own online behaviour… how to interact responsibly”. Nam không nêu ý này (Nam cho rằng cần cha mẹ đặt luật)."
        }
      ]
    },
    "p4": [
      {
        "num": 16,
        "intro": "A person is talking about Business Strategy. Choose the correct answers.",
        "t": "In strategic management, determining your target audience is a critical first step. It is a common mistake to believe that choosing a niche guarantees a business will operate without any pressure from rival firms; the true benefit lies in efficiency. By pinpointing exactly where your potential customers are, an organization can concentrate its limited resources and avoid squandering hours or funds on market segments where consumer interest is minimal. Profitability is another term often debated. It is not a signal that market research is finished, nor a reason to disregard competitors. Rather, it shows that a business is meeting its costs while generating the surplus needed to fund future expansion and long-term development.",
        "trHL": "By pinpointing where your customers are, an organization can **concentrate its resources and avoid wasting time on low-demand areas**. Profitability shows a business **can cover costs and create opportunities for future growth**.",
        "viHL": "Xác đúng thị trường giúp doanh nghiệp **tập trung nguồn lực và tránh lãng phí thời gian vào mảng ít nhu cầu**. Khả năng sinh lời cho thấy doanh nghiệp **trang trải được chi phí và tạo cơ hội phát triển tương lai**.",
        "questions": [
          {
            "q": "Why is identifying the correct market so important for a company?",
            "opts": [
              {
                "k": "A",
                "t": "It provides a justification for lowering product standards to maximize profit."
              },
              {
                "k": "B",
                "t": "It guarantees that the business will operate without any rival firms."
              },
              {
                "k": "C",
                "t": "It helps the company focus its resources and avoid wasting time on low-demand areas."
              }
            ],
            "correct": "C",
            "a": "C. It helps the company focus its resources and avoid wasting time on low-demand areas.",
            "ex": "<b>Đáp án C.</b> “concentrate its limited resources and avoid squandering hours on market segments where interest is minimal”. A/B bị bài nói bác bỏ (không hạ chuẩn sản phẩm, không đảm bảo không có đối thủ)."
          },
          {
            "q": "According to the passage, what is the significance of ‘profitability’?",
            "opts": [
              {
                "k": "A",
                "t": "It proves the company can cover costs and create opportunities for future growth."
              },
              {
                "k": "B",
                "t": "It signals that the company has no further need for market research."
              },
              {
                "k": "C",
                "t": "It suggests that the company can disregard the activities of its competitors."
              }
            ],
            "correct": "A",
            "a": "A. It proves the company can cover costs and create opportunities for future growth.",
            "ex": "<b>Đáp án A.</b> “meeting its costs while generating the surplus needed to fund future expansion”. B/C chính là hai “hiểu nhầm” mà bài nói loại bỏ."
          }
        ]
      },
      {
        "num": 17,
        "intro": "A person is talking about Productivity. Choose the correct answers.",
        "t": "A lot of people want to maximize their productivity, and the best way to do that is through effective time management. Planning tasks carefully and focusing on important priorities can help people achieve more in less time. However, the problem with many productivity strategies is that they require real effort to use effectively. Some people expect quick results, but staying organized and following a system consistently can be quite difficult. Distractions such as social media and notifications can also reduce productivity, so it is important to set realistic goals for each day.",
        "trHL": "The best way is through **effective time management**. However, the problem is that these strategies **require real effort to use effectively**.",
        "viHL": "Cách tốt nhất là **quản lý thời gian hiệu quả**. Tuy nhiên, vấn đề là các chiến lược này **đòi hỏi nỗ lực thực sự mới dùng hiệu quả**.",
        "questions": [
          {
            "q": "How can productivity be maximized?",
            "opts": [
              {
                "k": "A",
                "t": "By avoiding all distractions completely"
              },
              {
                "k": "B",
                "t": "By working longer hours each day"
              },
              {
                "k": "C",
                "t": "By managing time effectively"
              }
            ],
            "correct": "C",
            "a": "C. By managing time effectively",
            "ex": "<b>Đáp án C.</b> “the best way to do that is through effective time management”. Không phải tránh hoàn toàn xao nhãng hay làm nhiều giờ hơn."
          },
          {
            "q": "What is the problem with productivity strategies?",
            "opts": [
              {
                "k": "A",
                "t": "They are too expensive to implement"
              },
              {
                "k": "B",
                "t": "Using them effectively requires effort"
              },
              {
                "k": "C",
                "t": "They only work for certain types of people"
              }
            ],
            "correct": "B",
            "a": "B. Using them effectively requires effort",
            "ex": "<b>Đáp án B.</b> “they require real effort to use effectively”. Bài không nói đắt tiền hay chỉ hợp một số người."
          }
        ]
      }
    ]
  },
  {
    "num": 17,
    "p1": [
      {
        "n": 1,
        "q": "Lalia is talking to her friend about her upcoming trip. How much does she think the bus fare will be?",
        "opts": [
          {
            "k": "A",
            "t": "£2.5"
          },
          {
            "k": "B",
            "t": "£3"
          },
          {
            "k": "C",
            "t": "£4.5"
          }
        ],
        "narration": "Woman: Hey, I'm really excited about my trip to the city tomorrow! I was just thinking about how I'll get there. Do you know how much the bus fare is? I think I heard it's £2.5. That sounds pretty reasonable! If I take the subway, that'll be just £4.5. I love how affordable public transport can be. I'll definitely need to have some change ready. By the way, do you know what time the bus leaves? I want to make sure I don't miss it!",
        "correct": "A",
        "a": "£2.5",
        "trHL": "Do you know how much the bus fare is? **I think I heard it's £2.5. That sounds pretty reasonable!** If I take the subway, that'll be just £4.5.",
        "viHL": "Nữ: Này, tớ háo hức lắm về chuyến đi thành phố ngày mai! Tớ đang nghĩ sẽ tới đó bằng cách nào. Cậu biết vé xe buýt bao nhiêu không? **Tớ nghe hình như là £2.5. Nghe khá hợp lý!** Nếu đi tàu điện ngầm thì £4.5. Tớ thích giao thông công cộng vì giá phải chăng. Tớ nhất định phải chuẩn bị sẵn ít tiền lẻ. À, cậu biết xe buýt chạy lúc mấy giờ không? Tớ muốn chắc là không lỡ chuyến! (→ £2.5)"
      },
      {
        "n": 2,
        "q": "The woman is discussing her new exercise routine. How much time does she spend cycling?",
        "opts": [
          {
            "k": "A",
            "t": "15 minutes"
          },
          {
            "k": "B",
            "t": "25 minutes"
          },
          {
            "k": "C",
            "t": "35 minutes"
          }
        ],
        "narration": "Woman: Lately, I've started a new routine that I'm really enjoying! I decided to involve more exercise into my life. So, I began by walking for about 15 minutes every day, just to get moving. After that, I hop on my bike and cycle for 35 minutes. It's been refreshing! I love how it helps me clear my mind after a busy day. I'm thinking of sticking with this habit for the long run!",
        "correct": "C",
        "a": "35 minutes",
        "trHL": "I began by walking for about 15 minutes every day. **After that, I hop on my bike and cycle for 35 minutes.** It's been refreshing!",
        "viHL": "Nữ: Dạo này tớ bắt đầu một thói quen mới mà tớ rất thích! Tớ quyết định đưa thêm vận động vào cuộc sống. Nên tớ bắt đầu bằng đi bộ khoảng 15 phút mỗi ngày, cho cơ thể vận động chút. **Sau đó tớ lên xe đạp và đạp 35 phút.** Sảng khoái lắm! Tớ thích cách nó giúp tớ thư thái đầu óc sau một ngày bận rộn. Tớ định duy trì thói quen này lâu dài! (→ đạp xe 35 phút)"
      },
      {
        "n": 3,
        "q": "A man is describing his school. What color is the teacher's building?",
        "opts": [
          {
            "k": "A",
            "t": "Blue"
          },
          {
            "k": "B",
            "t": "White"
          },
          {
            "k": "C",
            "t": "Yellow"
          }
        ],
        "narration": "Man: You know, I've been spending a lot of time at school lately. I really like our campus! One thing that stands out is the teacher's building. It's really nice and has a bright, white color. I love how it looks against the blue sky. It's kind of a central point of the school, and it feels welcoming. I think it adds a lot to the overall atmosphere here.",
        "correct": "B",
        "a": "White",
        "trHL": "One thing that stands out is the teacher's building. **It's really nice and has a bright, white color.** I love how it looks against the blue sky.",
        "viHL": "Nam: Cậu biết đấy, dạo này tớ dành nhiều thời gian ở trường. Tớ thích khuôn viên trường lắm! Một điểm nổi bật là tòa nhà giáo viên. **Nó rất đẹp và có màu trắng sáng.** Tớ thích nó trông thế nào trên nền trời xanh. Nó như một điểm trung tâm của trường, và tạo cảm giác thân thiện. Tớ nghĩ nó góp phần lớn vào bầu không khí ở đây. (→ màu trắng)"
      },
      {
        "n": 4,
        "q": "A man is talking to a friend about his family. What is his main problem?",
        "opts": [
          {
            "k": "A",
            "t": "Persuading his family"
          },
          {
            "k": "B",
            "t": "Finding a job abroad"
          },
          {
            "k": "C",
            "t": "Saving money for the move"
          }
        ],
        "narration": "Man: I've been having a tough time lately. I really want to move abroad for a new job, but my family isn't on board with it. They're worried about me leaving and don't understand why I want to go so far away. I've tried to explain all the benefits, but they just don't seem to get it. It's really frustrating because I want their support, but it feels like I'm not getting through to them.",
        "correct": "A",
        "a": "Persuading his family",
        "trHL": "I really want to move abroad for a new job, but **my family isn't on board with it... I've tried to explain all the benefits, but they just don't seem to get it.**",
        "viHL": "Nam: Dạo này tớ gặp chuyện khó khăn. Tớ rất muốn ra nước ngoài làm công việc mới, **nhưng gia đình tớ không ủng hộ.** Họ lo tớ đi xa và không hiểu vì sao tớ muốn đi tới nơi xa như vậy. **Tớ đã cố giải thích mọi lợi ích, nhưng họ vẫn không hiểu.** Bực thật vì tớ muốn họ ủng hộ, nhưng có vẻ tớ chưa thuyết phục được. (→ thuyết phục gia đình)"
      },
      {
        "n": 5,
        "q": "A woman is talking about her usual Saturday routine. What does she usually do on Saturdays?",
        "opts": [
          {
            "k": "A",
            "t": "Meeting a friend"
          },
          {
            "k": "B",
            "t": "Going shopping"
          },
          {
            "k": "C",
            "t": "Seeing her family"
          }
        ],
        "narration": "Woman: Normally, on Saturdays, I spend the day with my family. We like to have brunch together and then do some fun activities, like playing board games or going for a walk. It's a nice way to relax and catch up. But this week, I have something different planned. I'm going to see a friend for her birthday and go shopping together instead. I'm looking forward to it, but I know I'll miss our usual family time!",
        "correct": "C",
        "a": "Seeing her family",
        "trHL": "Normally, on Saturdays, I spend the day with my family. But this week, I have something different planned. **I'm going to see a friend for her birthday and go shopping together instead.**",
        "viHL": "Nữ: Bình thường thứ Bảy tớ dành cả ngày với gia đình. Bọn tớ thích ăn brunch cùng nhau rồi làm mấy hoạt động vui như chơi cờ bàn hoặc đi dạo. Đó là cách hay để thư giãn và trò chuyện. Nhưng tuần này tớ có kế hoạch khác. **Thay vào đó, tớ sẽ đi gặp một người bạn dự sinh nhật của cô ấy và cùng đi mua sắm.** Tớ mong lắm, nhưng cũng biết là sẽ nhớ khoảng thời gian bên gia đình như mọi khi! (câu hỏi hỏi việc THƯỜNG LÀM → gặp gia đình)"
      },
      {
        "n": 6,
        "q": "A woman is chatting with a friend about her afternoon plans. What is she going to do this afternoon?",
        "opts": [
          {
            "k": "A",
            "t": "Go on a city tour"
          },
          {
            "k": "B",
            "t": "Visit a museum"
          },
          {
            "k": "C",
            "t": "Relax at home"
          }
        ],
        "narration": "Woman: I'm really looking forward to this afternoon! Normally, I just relax at home or maybe catch up on some shows, but today I want to do something different. I've decided to go on a city tour to explore some of the local sights. I thought about going to the park or even visiting a museum, but the city tour sounds much more exciting!",
        "correct": "A",
        "a": "Go on a city tour",
        "trHL": "Normally, I just relax at home, but today I want to do something different. **I've decided to go on a city tour to explore some of the local sights.**",
        "viHL": "Nữ: Tớ rất mong chờ buổi chiều nay! Bình thường tớ chỉ ở nhà thư giãn hoặc xem mấy chương trình, nhưng hôm nay tớ muốn làm điều khác. **Tớ quyết định đi tour thành phố để khám phá vài điểm tham quan địa phương.** Tớ có nghĩ đến đi công viên hoặc thăm bảo tàng, nhưng tour thành phố nghe hào hứng hơn nhiều! (→ đi tour thành phố)"
      },
      {
        "n": 7,
        "q": "Soobin is talking about his favorite room. What is Soobin's favorite room?",
        "opts": [
          {
            "k": "A",
            "t": "Living room"
          },
          {
            "k": "B",
            "t": "Bathroom"
          },
          {
            "k": "C",
            "t": "Kitchen"
          }
        ],
        "narration": "Man: You know, when I think about my favorite room in the house, it's kind of hard to choose. I mean, I really enjoy the kitchen since I love cooking, and the living room is great for hanging out with friends. But honestly, I have to say the bathroom is my favorite! It might sound strange, but it's the one place where I can truly relax.",
        "correct": "B",
        "a": "Bathroom",
        "trHL": "I really enjoy the kitchen since I love cooking, and the living room is great. **But honestly, I have to say the bathroom is my favorite!** It's the one place where I can truly relax.",
        "viHL": "Nam: Cậu biết đấy, khi nghĩ về căn phòng yêu thích trong nhà, tớ khó chọn lắm. Ý là, tớ rất thích bếp vì tớ mê nấu ăn, và phòng khách thì tuyệt để tụ tập bạn bè. **Nhưng thật lòng, tớ phải nói phòng tắm là nơi tớ thích nhất!** Nghe có vẻ lạ, nhưng đó là nơi duy nhất tớ thật sự thư giãn được. (→ phòng tắm)"
      },
      {
        "n": 8,
        "q": "Nate is on the phone with his friend. How long does Nate stay in India?",
        "opts": [
          {
            "k": "A",
            "t": "3 days"
          },
          {
            "k": "B",
            "t": "1 week"
          },
          {
            "k": "C",
            "t": "2 weeks"
          }
        ],
        "narration": "Man: Hey! It's Nate. I just finished a week in Thailand, and now I've arrived in India. I'll be here for two weeks in total. I plan to spend three days visiting the Taj Mahal because everyone says it's a must-see. By the way, I know it's not too far from where you are. Maybe we could meet up while I'm here? Let me know if you're around!",
        "correct": "C",
        "a": "2 weeks",
        "trHL": "It's Nate. I just finished a week in Thailand, and now I've arrived in India. **I'll be here for two weeks in total.**",
        "viHL": "Nam: Này! Nate đây. Tớ vừa xong một tuần ở Thái Lan, giờ đã tới Ấn Độ. **Tổng cộng tớ sẽ ở đây hai tuần.** Tớ định dành ba ngày thăm đền Taj Mahal vì ai cũng bảo nhất định phải xem. À, tớ biết chỗ đó không xa chỗ cậu lắm. Hay mình gặp nhau khi tớ ở đây? Nếu cậu ở gần thì báo tớ nhé! (→ hai tuần)"
      },
      {
        "n": 9,
        "q": "A man is giving directions to a friend about how to get to the football club. The football club is near",
        "opts": [
          {
            "k": "A",
            "t": "A grocery store"
          },
          {
            "k": "B",
            "t": "A park"
          },
          {
            "k": "C",
            "t": "A library"
          }
        ],
        "narration": "Man: To get to the football club, you just need to head down Main Street. Go past the grocery store on your left, and then take a right at the traffic light. You'll see the library on your right; just keep going straight. The football club is right after that, next to the park. It's pretty easy to find!",
        "correct": "B",
        "a": "A park",
        "trHL": "Head down Main Street, past the grocery store, take a right at the light. You'll see the library on your right. **The football club is right after that, next to the park.**",
        "viHL": "Nam: Để tới câu lạc bộ bóng đá, cậu chỉ cần đi dọc phố Main. Đi qua cửa hàng tạp hóa bên trái, rồi rẽ phải ở đèn giao thông. Cậu sẽ thấy thư viện bên phải; cứ đi thẳng. **Câu lạc bộ bóng đá ngay sau đó, cạnh công viên.** Dễ tìm lắm! (→ cạnh công viên)"
      },
      {
        "n": 10,
        "q": "Samia is going to meet her friend. What time are they going to meet?",
        "opts": [
          {
            "k": "A",
            "t": "9:00"
          },
          {
            "k": "B",
            "t": "10:00"
          },
          {
            "k": "C",
            "t": "9:30"
          }
        ],
        "narration": "Woman: Hey! I was thinking about our meet-up. We plan to meet at 9:30, but I just realized I have a class that finishes at 9:00, so I might not make it in time. How about we meet at 10:00 instead? That should give me enough time to get there. Does that work for you?",
        "correct": "B",
        "a": "10:00",
        "trHL": "We plan to meet at 9:30, but I have a class that finishes at 9:00, so I might not make it. **How about we meet at 10:00 instead?**",
        "viHL": "Nữ: Này! Tớ đang nghĩ về buổi gặp của mình. Mình định gặp lúc 9:30, nhưng tớ vừa nhận ra tớ có lớp tan lúc 9:00, nên có thể không kịp. **Hay mình gặp lúc 10:00 nhé?** Vậy tớ đủ thời gian tới đó. Thế được không? (→ 10:00)"
      },
      {
        "n": 11,
        "q": "A woman is talking to her coworker. When does the meeting start?",
        "opts": [
          {
            "k": "A",
            "t": "10:00"
          },
          {
            "k": "B",
            "t": "10:15"
          },
          {
            "k": "C",
            "t": "11:15"
          }
        ],
        "narration": "Woman: Hi! Just a quick reminder about the company meeting tomorrow. It starts at 10:15, so we should arrive by 10:00 to set everything up. I expect the meeting will wrap up around 11:15. Just wanted to make sure we're all set for it!",
        "correct": "B",
        "a": "10:15",
        "trHL": "Just a reminder about the company meeting tomorrow. **It starts at 10:15,** so we should arrive by 10:00 to set up.",
        "viHL": "Nữ: Chào! Nhắc nhẹ về cuộc họp công ty ngày mai. **Nó bắt đầu lúc 10:15,** nên mình nên tới lúc 10:00 để chuẩn bị mọi thứ. Tớ dự là cuộc họp sẽ kết thúc khoảng 11:15. Chỉ muốn chắc là mình đã sẵn sàng thôi! (→ 10:15)"
      },
      {
        "n": 12,
        "q": "A woman is talking about her favorite film on the radio. What film did she recommend?",
        "opts": [
          {
            "k": "A",
            "t": "A comedy"
          },
          {
            "k": "B",
            "t": "A romantic film"
          },
          {
            "k": "C",
            "t": "An action film"
          }
        ],
        "narration": "Woman: Today, I want to recommend an action film that really impressed me. The lead actor, who is usually known for his romantic roles, delivered an outstanding performance. Of course, if you're in the mood for something lighter, there are plenty of comedies to enjoy as well. But if you're looking for excitement, this action film is definitely worth a watch!",
        "correct": "C",
        "a": "An action film",
        "trHL": "Today, I want to recommend **an action film that really impressed me.** The lead actor, usually known for romantic roles, delivered an outstanding performance.",
        "viHL": "Nữ: Hôm nay tôi muốn giới thiệu **một phim hành động thực sự gây ấn tượng với tôi.** Nam chính, vốn nổi tiếng với các vai lãng mạn, đã có màn diễn xuất sắc. Tất nhiên, nếu bạn muốn thứ gì nhẹ nhàng hơn thì cũng có nhiều phim hài để thưởng thức. Nhưng nếu bạn tìm sự hồi hộp, phim hành động này chắc chắn đáng xem! (→ phim hành động)"
      },
      {
        "n": 13,
        "q": "Two friends are discussing a movie they recently watched. What elements of the film do they agree on?",
        "opts": [
          {
            "k": "A",
            "t": "The music"
          },
          {
            "k": "B",
            "t": "The ending"
          },
          {
            "k": "C",
            "t": "The characters"
          }
        ],
        "narration": "Man: I just finished watching that film we talked about. What did you think? Woman: I loved it! The ending was so satisfying! Man: Absolutely! It wrapped everything up perfectly. But I wasn't really sold on the characters. Woman: Really? I thought the characters were great and well-developed! Man: I felt they were a bit cliché, especially the main character. But I really love the soundtrack. Woman: Honestly, I didn't like the music at all. It felt out of place.",
        "correct": "B",
        "a": "The ending",
        "trHL": "Woman: I loved it! **The ending was so satisfying!** Man: Absolutely! But I wasn't sold on the characters. Woman: Really? I thought they were great!",
        "viHL": "Nam: Tớ vừa xem xong bộ phim mình từng nói. Cậu thấy sao? **Nữ: Tớ mê lắm! Cái kết thật mãn nguyện!** Nam: Chuẩn! Nó khép lại mọi thứ một cách hoàn hảo. Nhưng tớ không mê các nhân vật lắm. Nữ: Thật à? Tớ thấy nhân vật tuyệt và được xây dựng kỹ mà! Nam: Tớ thấy hơi sáo mòn, nhất là nhân vật chính. Nhưng tớ rất thích nhạc phim. Nữ: Thật lòng, tớ chẳng thích nhạc chút nào. Nghe lạc lõng lắm. (câu hỏi điều NGƯỜI NỮ thích → cái kết)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Studying habit)",
      "intro": "Listen to opinions of 4 people A, B, C, D about studying habit. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "At various places",
          "t": "I've realized that my study environment has a significant impact on my productivity. Changing my study space has really helped me focus better. The library offers a quiet atmosphere that's perfect for serious work, but sometimes, a lively cafe is just what I need for a refreshing change. Being outdoors in a park with fresh air can also clear my mind. Each place keeps my study sessions interesting and engaging.",
          "letter": "A",
          "trHL": "**Changing my study space has really helped me focus better** — the library, a lively cafe, a park.",
          "viHL": "Người B: Tôi nhận ra môi trường học ảnh hưởng lớn tới năng suất của mình. **Đổi chỗ học thật sự giúp tôi tập trung tốt hơn.** Thư viện có không khí yên tĩnh hoàn hảo cho việc nghiêm túc, nhưng đôi khi một quán cà phê nhộn nhịp lại chính là sự đổi gió tôi cần. Ngồi ngoài trời ở công viên với không khí trong lành cũng giúp tôi thư thái. Mỗi nơi giữ cho buổi học thú vị và cuốn hút. (→ nhiều nơi khác nhau)"
        },
        {
          "label": "Speaker B",
          "answer": "In a quiet place",
          "t": "Finding the right space to study is crucial for effective learning. I usually end up in a quiet room at home or a secluded corner in the library. It's incredible how much I can absorb without distractions. This kind of environment really allows me to think deeply and connect with the material I'm learning.",
          "letter": "B",
          "trHL": "**I usually end up in a quiet room at home or a secluded corner in the library.** It's incredible how much I can absorb without distractions.",
          "viHL": "Người D: Tìm đúng không gian học là điều then chốt để học hiệu quả. **Tôi thường học trong một phòng yên tĩnh ở nhà hoặc một góc khuất trong thư viện.** Thật đáng kinh ngạc lượng kiến thức tôi tiếp thu được khi không bị phân tâm. Kiểu môi trường này thật sự cho tôi suy nghĩ sâu và kết nối với nội dung đang học. (→ nơi yên tĩnh)"
        },
        {
          "label": "Speaker C",
          "answer": "With music",
          "t": "I've discovered that the right soundtrack can enhance my study sessions significantly. When I study, having some background music makes a noticeable difference. I tend to choose soft melodies or instrumental tracks that won't distract me. The right music helps maintain my energy and makes long study sessions feel less tedious. It creates a motivating atmosphere that encourages me to keep pushing through.",
          "letter": "C",
          "trHL": "**Having some background music makes a noticeable difference** when I study. I choose soft melodies.",
          "viHL": "Người C: Tôi phát hiện đúng bản nhạc có thể nâng tầm buổi học đáng kể. **Khi học, có chút nhạc nền tạo khác biệt rõ rệt.** Tôi hay chọn giai điệu nhẹ hoặc nhạc không lời để không làm gián đoạn suy nghĩ. Nhạc phù hợp giúp tôi giữ năng lượng và khiến những buổi học dài bớt nhàm. Nó tạo bầu không khí đầy động lực để tôi tiếp tục cố gắng. (→ có nhạc)"
        },
        {
          "label": "Speaker D",
          "answer": "Late at night",
          "t": "Surprisingly, I find that late-night hours work best for my studying. The quietness of the night really helps me concentrate. While others are winding down, I feel more alert and inspired. Those late hours give me a chance to dive deep into my work without interruptions, turning them into my most productive study sessions.",
          "letter": "D",
          "trHL": "**I find that late-night hours work best for my studying.** The quietness of the night helps me concentrate.",
          "viHL": "Người A: Ngạc nhiên là **tôi thấy học vào giờ khuya hợp với mình nhất.** Sự tĩnh lặng ban đêm thật sự giúp tôi tập trung. Khi người khác đang thư giãn nghỉ ngơi, tôi lại thấy tỉnh táo và đầy cảm hứng. Những giờ khuya cho tôi cơ hội đào sâu vào công việc mà không bị gián đoạn, biến chúng thành những buổi học năng suất nhất của tôi. (→ khuya)"
        }
      ],
      "qnum": 14,
      "pool": [
        "At various places",
        "In a quiet place",
        "With music",
        "Late at night"
      ]
    },
    "p3": {
      "intro": "A man and a woman are talking about information technology. Which opinion is expressed by who?",
      "statements": [
        {
          "text": "Future generations fail to cope with technology information.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"future generations might really struggle with all the information technology\". Nữ lạc quan về công nghệ → chỉ Nam."
        },
        {
          "text": "Technology revolution is good for the economy.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"this technological revolution is beneficial for our economy... opened up new job opportunities\". Nam lo mất việc → chỉ Nữ."
        },
        {
          "text": "No computer is superior to the human brain.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"no matter how advanced, computers can't replicate the complexity of the human brain\". Nam không nêu ý này → chỉ Nữ."
        },
        {
          "text": "More should be done to protect individual privacy.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"we both see the need for stronger protections around individual privacy\"; Nữ \"Exactly! Protecting privacy is essential\" → Both."
        }
      ],
      "transcript": "Statement | Answer  Man: I've been thinking about how future generations might really struggle with all the information technology throws at them. With the sheer volume of data available, it's easy to see how they could feel overwhelmed and unsure of what to trust. Woman: I get that, but I actually think this technological revolution is beneficial for our economy. It's opened up new job opportunities and streamlined many industries, driving growth in ways we haven't seen before. Man: I understand your point, but we also need to consider the potential downsides. As automation increases, many traditional jobs could disappear, and not everyone will be able to transition to new roles. We have to ensure that the workforce is prepared for these changes. Woman: Still, we should recognize that no matter how advanced they get, computers can't replicate the complexity of the human brain. Our ability to think critically and empathize is irreplaceable, and we need to nurture those qualities even as we embrace new technologies. Man: I see. However, while we're advancing, I believe we both see the need for stronger protections around individual privacy. As we rely more on the internet, safeguarding personal information becomes increasingly important. Woman: Exactly! Protecting privacy is essential in this digital age. We have to ensure that people maintain control over their data, balancing innovation with the right to privacy.",
      "qnum": 15,
      "trHL": "Man: **I've been thinking about how future generations might really struggle with all the information technology... feel overwhelmed.** Woman: I think **this technological revolution is beneficial for our economy. It's opened up new job opportunities.** Woman: We should recognize that **no matter how advanced they get, computers can't replicate the complexity of the human brain.** Man: I believe **we both see the need for stronger protections around individual privacy.** Woman: **Exactly! Protecting privacy is essential.**",
      "viHL": "Nam: Tớ đang nghĩ về việc các thế hệ tương lai có thể thật sự chật vật với tất cả lượng thông tin mà công nghệ đổ ra. Với khối lượng dữ liệu khổng lồ, dễ thấy họ có thể cảm thấy quá tải và không biết tin vào đâu. Nữ: Tớ hiểu, nhưng tớ thật ra nghĩ cuộc cách mạng công nghệ này có lợi cho nền kinh tế. Nó mở ra nhiều cơ hội việc làm mới và tinh gọn nhiều ngành, thúc đẩy tăng trưởng theo cách ta chưa từng thấy. Nam: Tớ hiểu ý cậu, nhưng ta cũng cần cân nhắc những mặt trái tiềm ẩn. Khi tự động hóa tăng, nhiều công việc truyền thống có thể biến mất, và không phải ai cũng chuyển được sang vai trò mới. Ta phải đảm bảo lực lượng lao động được chuẩn bị cho những thay đổi này. Nữ: Dù vậy, ta nên nhận ra rằng dù máy tính có tiến bộ đến đâu, chúng cũng không thể tái tạo sự phức tạp của bộ não con người. Khả năng tư duy phản biện và đồng cảm của ta là không thể thay thế, và ta cần nuôi dưỡng những phẩm chất đó ngay cả khi đón nhận công nghệ mới. Nam: Tớ hiểu. Tuy nhiên, trong lúc tiến bộ, tớ tin cả hai ta đều thấy cần bảo vệ quyền riêng tư cá nhân mạnh mẽ hơn. Khi ta ngày càng phụ thuộc vào Internet, việc bảo vệ thông tin cá nhân càng quan trọng. Nữ: Chính xác! Bảo vệ quyền riêng tư là thiết yếu trong thời đại số. Ta phải đảm bảo mọi người giữ được quyền kiểm soát dữ liệu của mình, cân bằng giữa đổi mới và quyền riêng tư."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a financial advisor discussing personal finances and answer the questions below.",
        "questions": [
          {
            "q": "What does the speaker say about managing personal finances?",
            "a": "B. Organize their resources more effectively",
            "opts": [
              {
                "k": "A",
                "t": "Spend as little as possible"
              },
              {
                "k": "B",
                "t": "Organize their resources more effectively"
              },
              {
                "k": "C",
                "t": "Rely only on apps"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"One of the key strategies is to organize your resources more effectively... keeping track of income, expenses, and savings\".<br>• A sai: \"it's not just about cutting back\".<br>• C sai: \"Relying solely on online budgeting tools may lead you to overlook personal insights\"."
          },
          {
            "q": "What does the speaker suggest for improving financial management?",
            "a": "C. Seek advice from someone who is experienced",
            "opts": [
              {
                "k": "A",
                "t": "Buy more financial apps"
              },
              {
                "k": "B",
                "t": "Ignore all advice"
              },
              {
                "k": "C",
                "t": "Seek advice from someone who is experienced"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"it's beneficial to get advice from someone you know who is experienced\".<br>• A sai: \"nothing beats personalized advice\".<br>• B sai: trái ngược — nên tìm lời khuyên."
          }
        ],
        "t": "Advisor: Managing personal finances is crucial for long-term stability. One of the key strategies is to organize your resources more effectively. This means keeping track of your income, expenses, and savings in a way that makes sense for you. Having a clear overview helps you make informed decisions about where to allocate your money. While some might suggest spending less on non-essential items, it's not just about cutting back; it's about understanding your overall financial picture. Relying solely on online budgeting tools may also lead you to overlook personal insights that can be equally valuable. Additionally, it's beneficial to get advice from someone you know who is experienced. Whether it's a family member or a friend who has successfully managed their finances, their insights can provide valuable guidance and help you avoid common pitfalls. Investing in more financial apps can be helpful, but nothing beats personalized advice.",
        "trHL": "Managing personal finances is crucial. **One of the key strategies is to organize your resources more effectively** — keeping track of income, expenses, and savings. It's not just about cutting back. Relying solely on online tools may cause you to overlook personal insights. **It's beneficial to get advice from someone you know who is experienced** — a family member or friend. Nothing beats personalized advice.",
        "viHL": "Cố vấn: Quản lý tài chính cá nhân là điều then chốt cho sự ổn định lâu dài. Một trong những chiến lược quan trọng là tổ chức nguồn lực của bạn hiệu quả hơn. Nghĩa là theo dõi thu nhập, chi tiêu và tiết kiệm theo cách hợp lý với bạn. Có cái nhìn tổng quan rõ ràng giúp bạn ra quyết định sáng suốt về việc phân bổ tiền vào đâu. Dù vài người có thể khuyên chi ít hơn cho những món không thiết yếu, đây không chỉ là chuyện cắt giảm; mà là hiểu bức tranh tài chính tổng thể của bạn. Chỉ dựa vào các công cụ lập ngân sách online cũng có thể khiến bạn bỏ qua những hiểu biết cá nhân vốn cũng giá trị không kém. Ngoài ra, việc xin lời khuyên từ người bạn quen có kinh nghiệm cũng rất có ích. Dù là người thân hay một người bạn từng quản lý tài chính thành công, những hiểu biết của họ có thể là chỉ dẫn quý giá và giúp bạn tránh những cạm bẫy thường gặp. Đầu tư thêm vào các ứng dụng tài chính có thể hữu ích, nhưng không gì bằng lời khuyên được cá nhân hóa."
      },
      {
        "num": 17,
        "intro": "Listen to a reviewer discussing a book about the life of a scientist and answer the questions below.",
        "questions": [
          {
            "q": "What does the speaker say about the way of writing?",
            "a": "B. It is exciting to read",
            "opts": [
              {
                "k": "A",
                "t": "It is boring"
              },
              {
                "k": "B",
                "t": "It is exciting to read"
              },
              {
                "k": "C",
                "t": "It is too technical"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"the way of writing is exciting for readers... bringing complex concepts to life\".<br>• A sai: trái ngược — hấp dẫn.<br>• C sai: \"it's definitely not more of a textbook\"."
          },
          {
            "q": "What does the speaker say about the overall content of the book?",
            "a": "A. It has been written for a general audience",
            "opts": [
              {
                "k": "A",
                "t": "It has been written for a general audience"
              },
              {
                "k": "B",
                "t": "It is only for experts"
              },
              {
                "k": "C",
                "t": "It is a school textbook"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"it has been written for a general audience... welcomes everyone\".<br>• B, C sai: trái ngược — \"Unlike other works that are only suitable for experts\", không phải sách giáo khoa."
          }
        ],
        "t": "Reviewer: Today, I want to share my thoughts on a fascinating book about the life of renowned scientist Dr. Emily Carter. One of the standout features of this book is that the way of writing is exciting for readers. The author has a talent for bringing complex scientific concepts to life, making it an engaging experience. While some may expect a heavy focus on technical details, this book skillfully balances science with storytelling, ensuring that it remains accessible. It's definitely not more of a textbook than a biography; instead, it invites readers into the scientist's world in a relatable way. Overall, I'd say it has been written for a general audience. The author's aim seems to be to inspire curiosity about science and encourage readers from all backgrounds to appreciate the contributions of Dr. Carter. Unlike other works that are only suitable for experts in the field, this book truly welcomes everyone to explore the life of an extraordinary scientist.",
        "trHL": "A book about the life of Dr. Emily Carter. **One standout feature is that the way of writing is exciting for readers,** bringing complex scientific concepts to life. It's definitely not more of a textbook than a biography. **Overall, it has been written for a general audience** — unlike works only suitable for experts, this book welcomes everyone.",
        "viHL": "Người điểm sách: Hôm nay, tôi muốn chia sẻ cảm nghĩ về một cuốn sách hấp dẫn viết về cuộc đời nhà khoa học lừng danh, Tiến sĩ Emily Carter. Một trong những điểm nổi bật của cuốn sách là cách viết hào hứng cho người đọc. Tác giả có tài thổi hồn vào những khái niệm khoa học phức tạp, biến việc đọc thành một trải nghiệm cuốn hút. Dù vài người có thể mong đợi sự tập trung nặng vào chi tiết kỹ thuật, cuốn sách khéo léo cân bằng khoa học với cách kể chuyện, đảm bảo nó vẫn dễ tiếp cận. Nó chắc chắn không giống một cuốn giáo trình hơn là một cuốn tiểu sử; thay vào đó, nó mời gọi độc giả bước vào thế giới của nhà khoa học một cách gần gũi. Nhìn chung, tôi cho rằng nó được viết cho độc giả đại chúng. Mục tiêu của tác giả dường như là khơi dậy sự tò mò về khoa học và khuyến khích độc giả từ mọi hoàn cảnh trân trọng những đóng góp của Tiến sĩ Carter. Khác với những tác phẩm chỉ phù hợp cho chuyên gia trong ngành, cuốn sách này thật sự chào đón tất cả mọi người khám phá cuộc đời một nhà khoa học phi thường."
      }
    ]
  },
  {
    "num": 18,
    "p1": [
      {
        "n": 1,
        "q": "A man is calling his sister. Where are they going to meet?",
        "opts": [
          {
            "k": "A",
            "t": "At the station"
          },
          {
            "k": "B",
            "t": "At the park"
          },
          {
            "k": "C",
            "t": "At the university"
          }
        ],
        "narration": "Man: Hi, it's me! I wanted to confirm where we're meeting today. I thought we agreed to meet at the park, right? It's a nice place to relax and catch up. The station would be too crowded, and the university is a bit far for me. Let's stick to the park so we can enjoy the weather. What time should I meet you there?",
        "correct": "B",
        "a": "At the park",
        "trHL": "Man: I wanted to confirm where we're meeting. We agreed to meet at the park, right? **The station would be too crowded, and the university is a bit far. Let's stick to the park.**",
        "viHL": "Nam: Chào, tớ đây! Tớ muốn xác nhận chỗ mình gặp hôm nay. Mình đã hẹn gặp ở công viên đúng không? Đó là nơi thư giãn và trò chuyện thoải mái. **Ga thì quá đông, còn trường thì hơi xa với tớ. Cứ gặp ở công viên nhé** để tận hưởng thời tiết. Mấy giờ tớ gặp cậu ở đó? (→ ở công viên)"
      },
      {
        "n": 2,
        "q": "A woman is talking about her vacation. What is the relationship between the speaker and Lisa?",
        "opts": [
          {
            "k": "A",
            "t": "Best friends"
          },
          {
            "k": "B",
            "t": "Mother and daughter"
          },
          {
            "k": "C",
            "t": "Teacher and student"
          }
        ],
        "narration": "Woman: I just got back from an amazing vacation with Lisa! We've been friends for years, and this trip really brought us closer. I can't imagine going with anyone else. Some people think we look like mother and daughter because we care for each other so much, but it's really just best friends hanging out!",
        "correct": "A",
        "a": "Best friends",
        "trHL": "I just got back from a vacation with Lisa! **We've been friends for years.** Some think we look like mother and daughter, **but it's really just best friends hanging out!**",
        "viHL": "Nữ: Tớ vừa đi nghỉ với Lisa về, tuyệt lắm! **Bọn tớ là bạn nhiều năm rồi,** và chuyến đi này khiến bọn tớ thân nhau hơn. Tớ không tưởng tượng nổi đi với ai khác. Vài người tưởng tụi tớ là mẹ con vì quan tâm nhau quá, nhưng thật ra chỉ là bạn thân đi chơi thôi! (→ bạn thân)"
      },
      {
        "n": 3,
        "q": "Anna is calling her brother Max. What does Anna do later in the afternoon?",
        "opts": [
          {
            "k": "A",
            "t": "Stay late at the office"
          },
          {
            "k": "B",
            "t": "Pick up her kids"
          },
          {
            "k": "C",
            "t": "Hang out with friends"
          }
        ],
        "narration": "Woman: Hey Max, it's Anna. I wanted to ask you for a favor this afternoon. I have to stay late at the office to finish some work. Could you please pick up my kids from school? After that, I know you'll want to hang out with your friends, so feel free to take them along. I really appreciate your help!",
        "correct": "A",
        "a": "Stay late at the office",
        "trHL": "Anna: I have to stay late at the office to finish some work. **Could you please pick up my kids from school?**",
        "viHL": "Anna: Này Max, Anna đây. Chiều nay chị muốn nhờ em một việc. Chị phải ở lại văn phòng làm nốt việc. **Em đón giúp bọn nhỏ ở trường được không?** Sau đó, chị biết em sẽ muốn đi chơi với bạn, nên cứ dẫn tụi nhỏ theo cũng được. Cảm ơn em nhiều nhé! (→ chị ấy ở lại văn phòng)"
      },
      {
        "n": 4,
        "q": "A man is talking about his trip. What did he enjoy last year?",
        "opts": [
          {
            "k": "A",
            "t": "Go for a walk"
          },
          {
            "k": "B",
            "t": "Go picnic"
          },
          {
            "k": "C",
            "t": "Go cycling"
          }
        ],
        "narration": "Man: Last year, I had an amazing trip! One of the best things I enjoyed was going cycling in the countryside. The views were stunning, and it felt great to be outdoors. I also went for a walk a few times, but cycling really allowed me to explore more areas. We even had a picnic one day, which was lovely too!",
        "correct": "C",
        "a": "Go cycling",
        "trHL": "One of the best things I enjoyed was **going cycling in the countryside.** Cycling really allowed me to explore more areas.",
        "viHL": "Nam: Năm ngoái tớ có một chuyến đi tuyệt vời! Một trong những điều tớ thích nhất là **đạp xe ở vùng quê.** Cảnh đẹp mê hồn, và cảm giác ở ngoài trời thật tuyệt. Tớ cũng đi bộ vài lần, nhưng đạp xe mới cho tớ khám phá được nhiều nơi hơn. Có một hôm bọn tớ còn đi picnic nữa, cũng thích lắm! (→ đạp xe)"
      },
      {
        "n": 5,
        "q": "Doctor's office is calling to change the appointment. When is the new appointment?",
        "opts": [
          {
            "k": "A",
            "t": "On Friday 14th"
          },
          {
            "k": "B",
            "t": "On Thursday 30th"
          },
          {
            "k": "C",
            "t": "On Thursday 13th"
          }
        ],
        "narration": "Hello! This is the doctor's office calling to change your appointment. I wanted to let you know that the new appointment is on Thursday the 13th. I understand you might have been expecting it to be on Friday the 14th, but we're all off this day due to the national dentist holiday. Please let us know if that works for you!",
        "correct": "C",
        "a": "On Thursday 13th",
        "trHL": "This is the doctor's office. **The new appointment is on Thursday the 13th.** You might have expected Friday the 14th, but we're off that day.",
        "viHL": "Chào! Đây là phòng khám gọi để đổi lịch hẹn của bạn. **Tôi muốn báo rằng lịch hẹn mới là Thứ Năm ngày 13.** Tôi hiểu bạn có thể đã mong nó vào Thứ Sáu ngày 14, nhưng hôm đó chúng tôi nghỉ do ngày lễ nha khoa toàn quốc. Báo lại cho chúng tôi nếu ngày đó tiện nhé!"
      },
      {
        "n": 6,
        "q": "A man calls the teleshop. What is the teleshop number?",
        "opts": [
          {
            "k": "A",
            "t": "102030"
          },
          {
            "k": "B",
            "t": "201030"
          },
          {
            "k": "C",
            "t": "301020"
          }
        ],
        "narration": "Hello, I need to call the teleshop for some information. My phone is not working. Can you remind me of the number? I think it starts with 20 or 10 or 30 something. Is it 102030 or 301020? No, wait! I remember now—it's 201030! I really need to order that new gadget. Thanks for your help!",
        "correct": "B",
        "a": "201030",
        "trHL": "Is it 102030 or 301020? **No, wait! I remember now—it's 201030!**",
        "viHL": "Xin chào, tôi cần gọi cho cửa hàng bán qua truyền hình để hỏi thông tin. Điện thoại tôi hỏng rồi. Bạn nhắc giúp tôi số nhé? Tôi nghĩ nó bắt đầu bằng 20 hoặc 10 hoặc 30 gì đó. Là 102030 hay 301020 nhỉ? **À khoan, tôi nhớ ra rồi — là 201030!** Tôi thật sự cần đặt món đồ công nghệ mới đó. Cảm ơn bạn nhé!"
      },
      {
        "n": 7,
        "q": "Vincent is calling James. Why does Vincent call James?",
        "opts": [
          {
            "k": "A",
            "t": "To say hello"
          },
          {
            "k": "B",
            "t": "To arrange meeting"
          },
          {
            "k": "C",
            "t": "To suggest a drink"
          }
        ],
        "narration": "Man: Hi James, it's Vincent. I just wanted to check in and see how you're doing. It's been a while since we last caught up! How about we grab a drink later? I know a great new place that has very nice tea. You should definitely try it next time you visit me. Text me back!",
        "correct": "C",
        "a": "To suggest a drink",
        "trHL": "Hi James, it's Vincent. **How about we grab a drink later?** I know a great new place that has very nice tea.",
        "viHL": "Nam: Chào James, Vincent đây. Tớ chỉ muốn hỏi thăm xem cậu dạo này thế nào. Lâu rồi mình chưa gặp nhau! **Hay lát nữa mình đi làm ly nước nhé?** Tớ biết một quán mới rất hay có trà ngon lắm. Lần sau ghé tớ nhất định phải thử. Nhắn lại cho tớ nhé! (→ rủ đi uống nước)"
      },
      {
        "n": 8,
        "q": "Two people are talking about meeting for dinner. What time does Ahmed meet Rose?",
        "opts": [
          {
            "k": "A",
            "t": "quarter past seven"
          },
          {
            "k": "B",
            "t": "half past seven"
          },
          {
            "k": "C",
            "t": "quarter to eight"
          }
        ],
        "narration": "Man: Hi Rose. It's Ahmed. What time should we meet for dinner tonight? How about we meet at quarter past seven instead? Oh wait, I just remembered—I have a meeting ending at half past seven. Let's make it quarter to eight instead so we could have 15 minutes to travel. Does that work for you?",
        "correct": "C",
        "a": "quarter to eight",
        "trHL": "How about we meet at quarter past seven? Oh wait, I have a meeting ending at half past seven. **Let's make it quarter to eight instead.**",
        "viHL": "Nam: Chào Rose. Ahmed đây. Tối nay mình gặp nhau ăn tối lúc mấy giờ? Hay mình gặp lúc 7 giờ 15 nhé? Ồ khoan, tớ vừa nhớ ra — tớ có cuộc họp kết thúc lúc 7 giờ 30. **Vậy đổi thành 8 giờ kém 15 (7:45) đi** để mình có 15 phút di chuyển. Thế được không? (→ 7:45)"
      },
      {
        "n": 9,
        "q": "Max is calling his friend. How much can Max pay for the computer?",
        "opts": [
          {
            "k": "A",
            "t": "150 pounds"
          },
          {
            "k": "B",
            "t": "250 pounds"
          },
          {
            "k": "C",
            "t": "350 pounds"
          }
        ],
        "narration": "Hi, it's me Max. I'm calling about the computer that you are selling. You see, my computer is old and slow. I can't play any games on it any more and would like to replace it with a new one. How much do you offer? I can pay 250 pounds. This afternoon I am busy but we can discuss this tomorrow morning. Is that okay? Call me back soon.",
        "correct": "B",
        "a": "250 pounds",
        "trHL": "Hi, it's me Max. I'm calling about the computer you're selling. My computer is old and slow. **How much do you offer? I can pay 250 pounds.**",
        "viHL": "Chào, Max đây. Tớ gọi về cái máy tính cậu đang bán. Máy của tớ cũ và chậm rồi. Tớ không chơi game được nữa và muốn thay máy mới. **Cậu bán bao nhiêu? Tớ trả được 250 bảng.** Chiều nay tớ bận nhưng sáng mai mình bàn tiếp được. Ổn chứ? Gọi lại cho tớ sớm nhé. (→ 250 bảng)"
      },
      {
        "n": 10,
        "q": "A man is talking to the shopping assistant. What color top does he buy?",
        "opts": [
          {
            "k": "A",
            "t": "Red"
          },
          {
            "k": "B",
            "t": "Blue"
          },
          {
            "k": "C",
            "t": "Black"
          }
        ],
        "narration": "Man: Hello, I would like to buy a top, please. Woman: Sure, do you have anything particular in mind? Man: I like the design of that green one over there. Do you have it in blue? Woman: Maybe. What size are you? Man: I am wearing large. Woman: Let me see. Ohh. We have that one in blue but small. The red and black ones, however, are available in large. Man: Red is not my cup of tea. Well, I will go with the other option then.",
        "correct": "C",
        "a": "Black",
        "trHL": "We have that one in blue but small. The red and black ones are available in large. **Man: Red is not my cup of tea. I will go with the other option then.**",
        "viHL": "Nam: Chào, tôi muốn mua một chiếc áo. Nữ: Vâng, anh có kiểu nào cụ thể không? Nam: Tôi thích thiết kế của cái áo xanh lá đằng kia. Có màu xanh dương không? Nữ: Có thể. Anh mặc cỡ nào? Nam: Tôi mặc cỡ lớn. Nữ: Để tôi xem. Ồ, cái đó có màu xanh dương nhưng cỡ nhỏ. Còn màu đỏ và đen thì có cỡ lớn. **Nam: Đỏ không hợp gu tôi. Vậy tôi lấy lựa chọn còn lại.** (→ đen)"
      },
      {
        "n": 11,
        "q": "Alice is calling her friend. What did she lose?",
        "opts": [
          {
            "k": "A",
            "t": "A book"
          },
          {
            "k": "B",
            "t": "A laptop"
          },
          {
            "k": "C",
            "t": "A phone"
          }
        ],
        "narration": "Hey, it's Alice. I think I might have left something at your house. I had my book with me. It's in my backpack. My laptop's here too. But I can't find my phone anywhere! Did you happen to see it after I left? I think I might have left it on the table.",
        "correct": "C",
        "a": "A phone",
        "trHL": "I had my book in my backpack. My laptop's here too. **But I can't find my phone anywhere!**",
        "viHL": "Này, Alice đây. Hình như tớ để quên gì đó ở nhà cậu. Sách thì tớ có mang theo, nó trong ba lô. Laptop cũng ở đây. **Nhưng tớ tìm mãi không thấy điện thoại đâu cả!** Cậu có thấy nó sau khi tớ về không? Tớ nghĩ chắc để quên trên bàn rồi. (→ điện thoại)"
      },
      {
        "n": 12,
        "q": "A man is talking about the city concert. How will the concert end?",
        "opts": [
          {
            "k": "A",
            "t": "The city's favorite group"
          },
          {
            "k": "B",
            "t": "Fireworks performance"
          },
          {
            "k": "C",
            "t": "Singing from orchestra"
          }
        ],
        "narration": "Man: I can't wait for the concert this weekend! It's going to be such an exciting event. The highlight ending will be the city's favorite group performing on stage. I've heard they have some amazing songs planned. There will also be a fireworks performance to celebrate before that, and I'm sure the orchestra will do some singing as well. It's going to be a night to remember!",
        "correct": "A",
        "a": "The city's favorite group",
        "trHL": "**The highlight ending will be the city's favorite group performing on stage.** There will also be fireworks before that.",
        "viHL": "Nam: Tớ nóng lòng chờ buổi hòa nhạc cuối tuần này! Sẽ là một sự kiện cực kỳ hào hứng. **Phần kết đỉnh nhất là nhóm nhạc yêu thích của thành phố biểu diễn trên sân khấu.** Tớ nghe nói họ đã chuẩn bị vài bài rất hay. Trước đó còn có màn pháo hoa để chào mừng, và chắc chắn dàn nhạc cũng sẽ hát vài bài. Sẽ là một đêm đáng nhớ! (→ nhóm nhạc yêu thích của thành phố)"
      },
      {
        "n": 13,
        "q": "Jana is talking to her friend. What does Jana's sister look like?",
        "opts": [
          {
            "k": "A",
            "t": "Tall"
          },
          {
            "k": "B",
            "t": "Short"
          },
          {
            "k": "C",
            "t": "Curly hair"
          }
        ],
        "narration": "Woman: Hey, could you do me a favor? My sister is waiting outside, and I need you to give her my book. She's the one who is short and has straight hair, so you can't miss her. I also think she's wearing a blue jacket today. If you see her, just hand it to her, and I'll be so grateful. Thanks for helping me out!",
        "correct": "B",
        "a": "Short",
        "trHL": "My sister is waiting outside. **She's the one who is short and has straight hair, so you can't miss her.**",
        "viHL": "Jana: Này, giúp tớ một việc nhé? Em gái tớ đang đợi ngoài kia, tớ cần cậu đưa cho nó cuốn sách của tớ. **Nó là đứa thấp và tóc thẳng, nên không lẫn được đâu.** Tớ nghĩ hôm nay nó còn mặc áo khoác xanh dương nữa. Thấy nó thì đưa giúp nhé, tớ biết ơn lắm. Cảm ơn cậu! (→ thấp)"
      }
    ],
    "p2": {
      "title": "Matching (Speaker → Purposes of using the Internet)",
      "intro": "Listen to the opinions of 4 people talking about their purposes of using the Internet. Complete the sentences below.",
      "speakers": [
        {
          "label": "Speaker A",
          "answer": "watch film",
          "t": "Person A: I spend quite a bit of my free time online, mostly because I love watching movies. The Internet makes it so easy to find a wide variety of films, from the latest releases to old classics. I can stream them directly on my laptop or TV without needing to go out and buy DVDs or rent movies. I just pick a film and relax. It's the best way to unwind after a long day, and I can watch whatever I want, whenever I want.",
          "letter": "A",
          "trHL": "Person A: I spend my free time online, mostly because **I love watching movies.** The Internet makes it easy to find films.",
          "viHL": "Người A: Tôi dành khá nhiều thời gian rảnh online, chủ yếu vì **tôi thích xem phim.** Internet giúp tìm nhiều loại phim rất dễ, từ phim mới nhất đến phim kinh điển. Tôi xem trực tiếp trên laptop hoặc TV mà không cần ra ngoài mua DVD hay thuê phim. Tôi chỉ việc chọn phim và thư giãn. Đó là cách hay nhất để xả hơi sau ngày dài, và tôi xem gì tùy thích, lúc nào tùy ý. (→ xem phim)"
        },
        {
          "label": "Speaker B",
          "answer": "communicate with friends",
          "t": "Person B: The main reason I use the Internet is to stay in touch with my friends. It's great because I can talk to people who live far away without any issues. Whether it's through social media, video calls, or messaging apps, the Internet allows me to communicate easily and quickly. My best friend loves using the Internet for studying online courses, but that's not really for me. I prefer just chatting and staying connected through messages and calls.",
          "letter": "B",
          "trHL": "Person B: The main reason I use the Internet is **to stay in touch with my friends** — social media, video calls, messaging.",
          "viHL": "Người B: Lý do chính tôi dùng Internet là **để giữ liên lạc với bạn bè.** Tuyệt vì tôi có thể trò chuyện với người ở xa mà không gặp trở ngại gì. Dù qua mạng xã hội, gọi video hay ứng dụng nhắn tin, Internet cho tôi giao tiếp dễ dàng và nhanh chóng. Bạn thân tôi thích dùng Internet để học các khóa trực tuyến, nhưng cái đó không hợp tôi. Tôi thích trò chuyện và giữ kết nối qua tin nhắn và cuộc gọi hơn. (→ liên lạc với bạn)"
        },
        {
          "label": "Speaker C",
          "answer": "complete school assignments",
          "t": "Person C: For me, the Internet is an essential tool for completing my school assignments. I use it to research information, find articles, and access educational websites that help me understand my subjects better. It's so convenient because I can find everything I need online without having to spend hours in the library. I also use it to download notes and submit my homework. It has really made studying more efficient, and I can work from anywhere, whether it's at home or on the go.",
          "letter": "C",
          "trHL": "Person C: The Internet is an essential tool for **completing my school assignments** — research, articles, educational websites.",
          "viHL": "Người C: Với tôi, Internet là công cụ thiết yếu để **hoàn thành bài tập ở trường.** Tôi dùng nó để tra cứu thông tin, tìm bài viết và truy cập các trang giáo dục giúp tôi hiểu bài hơn. Rất tiện vì tôi tìm được mọi thứ cần online mà không phải ngồi hàng giờ trong thư viện. Tôi cũng dùng nó để tải ghi chú và nộp bài. Nó thật sự khiến việc học hiệu quả hơn, và tôi làm được ở bất cứ đâu, dù ở nhà hay đang di chuyển. (→ làm bài tập)"
        },
        {
          "label": "Speaker D",
          "answer": "find transport information",
          "t": "Person D: Whenever I need to plan a trip or get somewhere, I always use the Internet to find transportation details. I can check train schedules, bus routes, and even look up flights. It helps me figure out the best way to travel, and I can even buy tickets online. I like how I can get real-time updates about delays or changes. It makes traveling much easier and saves me the hassle of standing in line at stations or airports.",
          "letter": "D",
          "trHL": "Person D: Whenever I need to plan a trip, I use the Internet **to find transportation details** — train schedules, bus routes, flights.",
          "viHL": "Người D: Mỗi khi cần lên kế hoạch chuyến đi hay tới đâu đó, tôi luôn dùng Internet để **tìm thông tin phương tiện.** Tôi xem được lịch tàu, tuyến buýt, cả tra chuyến bay. Nó giúp tôi tìm cách di chuyển tốt nhất, và tôi còn mua vé online được. Tôi thích cách nó cập nhật thời gian thực về việc trễ hay thay đổi. Nó khiến việc đi lại dễ hơn nhiều và giúp tôi khỏi phải xếp hàng ở nhà ga hay sân bay. (→ tìm thông tin di chuyển)"
        }
      ],
      "qnum": 14,
      "pool": [
        "watch film",
        "communicate with friends",
        "complete school assignments",
        "find transport information"
      ]
    },
    "p3": {
      "intro": "Listen to two people discussing singers and music. Read the opinions below and decide whose opinion matches the statements, the man, the woman, or both the man and the woman.",
      "statements": [
        {
          "text": "Singer can be good models for the young.",
          "answer": "Woman",
          "ex": "<b>Nữ đúng.</b> Nữ nói \"singers can be good role models for young people\". Nam hoài nghi (\"I'm not so sure\") → chỉ Nữ."
        },
        {
          "text": "Taste in music is a highly personal thing.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"taste in music... is such a highly personal thing\"; Nữ \"Absolutely! Everyone has their own preferences\" → Both."
        },
        {
          "text": "Music is a universal language.",
          "answer": "Man",
          "ex": "<b>Nam đúng.</b> Nam nói \"music... is a universal language that connects people\". Nữ phản đối (\"I don't fully agree\") → chỉ Nam."
        },
        {
          "text": "Music can be used to manipulate people's feelings.",
          "answer": "Both",
          "ex": "<b>Cả hai đúng.</b> Nam nói \"music can be used to manipulate people's feelings\"; Nữ \"Definitely!... Music has that incredible power\" → Both."
        }
      ],
      "transcript": "Statement | Answer  Woman: You know, I really believe that singers can be good role models for young people. Their influence can inspire kids to pursue their dreams and express themselves. Just think about how many young artists start singing because they look up to someone famous. Man: I'm not so sure about that. While some singers may have positive messages, others don't always set the best example. Sometimes their lifestyles can be quite the opposite of what we'd want kids to emulate. Woman: Fair point, but I think many young fans look up to their favorite artists and adopt their values. Artists like Taylor Swift or Ed Sheeran often promote kindness and hard work. Man: I get that. But when it comes to taste in music, it's such a highly personal thing. What resonates with one person might not resonate with another. I mean, I might love rock while my friend prefers classical! Woman: Absolutely! Everyone has their own preferences, and that's what makes music so interesting. It's like a reflection of our individual personalities. Man: Exactly! And speaking of music, I believe it's a universal language that connects people from different cultures. You can go anywhere in the world and find someone who enjoys music. Woman: I don't fully agree with that. While music can connect people, its meanings can vary greatly between cultures. A song that makes one group happy might not even be understood by another. Man: True, but one thing we can both agree on is that music can be used to manipulate people's feelings, whether in advertising or emotional moments in movies. Woman: Definitely! It's amazing how a song can evoke such strong emotions in us. Just think about those movie soundtracks that give you chills or make you cry. Music has that incredible power. Man: Right? It's fascinating how a simple melody can tap into our emotions so deeply.",
      "qnum": 15,
      "trHL": "Woman: **I really believe that singers can be good role models for young people.** Man: I'm not so sure. Man: When it comes to **taste in music, it's such a highly personal thing.** Woman: **Absolutely! Everyone has their own preferences.** Man: **Music is a universal language that connects people from different cultures.** Woman: **I don't fully agree with that.** Man: One thing we both agree on is that **music can be used to manipulate people's feelings.** Woman: **Definitely!... Music has that incredible power.**",
      "viHL": "Nữ: Cậu biết đấy, tớ thật sự tin ca sĩ có thể là hình mẫu tốt cho giới trẻ. Ảnh hưởng của họ có thể truyền cảm hứng cho trẻ theo đuổi ước mơ và thể hiện bản thân. Cứ nghĩ xem bao nhiêu nghệ sĩ trẻ bắt đầu ca hát vì họ ngưỡng mộ một người nổi tiếng. Nam: Tớ không chắc lắm về điều đó. Dù vài ca sĩ có thông điệp tích cực, nhiều người khác không phải lúc nào cũng nêu gương tốt nhất. Đôi khi lối sống của họ trái ngược với những gì ta muốn trẻ noi theo. Nữ: Ý hay, nhưng tớ nghĩ nhiều fan trẻ ngưỡng mộ nghệ sĩ yêu thích và tiếp nhận giá trị của họ. Những nghệ sĩ như Taylor Swift hay Ed Sheeran thường lan tỏa lòng tử tế và sự chăm chỉ. Nam: Tớ hiểu. Nhưng nói đến gu âm nhạc, đó là chuyện rất cá nhân. Điều đồng điệu với người này có thể không đồng điệu với người khác. Ý tớ là, tớ có thể mê rock trong khi bạn tớ thích cổ điển! Nữ: Chắc chắn rồi! Ai cũng có sở thích riêng, và đó là điều khiến âm nhạc thú vị. Nó như phản chiếu cá tính riêng của mỗi người. Nam: Chính xác! Và nói về âm nhạc, tớ tin nó là ngôn ngữ chung kết nối con người từ các nền văn hóa khác nhau. Bạn đi bất cứ đâu trên thế giới cũng tìm được người thích âm nhạc. Nữ: Tớ không hoàn toàn đồng ý. Dù âm nhạc có thể kết nối con người, ý nghĩa của nó có thể khác nhau nhiều giữa các nền văn hóa. Một bài khiến nhóm này vui có thể nhóm khác còn chẳng hiểu. Nam: Đúng, nhưng một điều cả hai ta đều đồng ý là âm nhạc có thể được dùng để tác động cảm xúc của người ta, dù trong quảng cáo hay những khoảnh khắc xúc động trong phim. Nữ: Chắc chắn! Thật kỳ diệu khi một bài hát khơi dậy trong ta cảm xúc mạnh đến vậy. Cứ nghĩ đến những bản nhạc phim khiến bạn nổi da gà hay bật khóc. Âm nhạc có sức mạnh phi thường đó. Nam: Đúng nhỉ? Thật thú vị khi một giai điệu đơn giản lại chạm sâu đến cảm xúc của ta."
    },
    "p4": [
      {
        "num": 16,
        "intro": "Listen to a TV announcer talking about a writer's new novel. Choose the correct answers.",
        "questions": [
          {
            "q": "What does the announcer say about the new novel?",
            "a": "A. It is different from his earlier works",
            "opts": [
              {
                "k": "A",
                "t": "It is different from his earlier works"
              },
              {
                "k": "B",
                "t": "It is a typical romance"
              },
              {
                "k": "C",
                "t": "It got poor reviews"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"his new novel, Shadow in the Night, is quite different... explores a thrilling world of suspense\".<br>• B sai: rời xa dòng lãng mạn.<br>• C sai: độc giả \"excited about this new direction\"."
          },
          {
            "q": "What does the announcer say the writer should do in the future?",
            "a": "C. He should listen to critics before writing his next work",
            "opts": [
              {
                "k": "A",
                "t": "Write only romance"
              },
              {
                "k": "B",
                "t": "Stop writing"
              },
              {
                "k": "C",
                "t": "He should listen to critics before writing his next work"
              }
            ],
            "correct": "C",
            "ex": "<b>Đáp án C.</b> \"it's important for Parker to pay attention to the critics' advice as he works on his next book\".<br>• A, B sai: không ai bảo chỉ viết lãng mạn hay ngừng viết."
          }
        ],
        "t": "Announcer: Good evening, everyone! Today, we're excited to talk about the latest novel by popular author James Parker. He is known for his softer, romantic stories like Whispers of the Heart, which have touched the hearts of many readers. However, his new novel, Shadow in the Night, is quite different. In Shadow in the Night, Parker explores a thrilling world of suspense and mystery. He moves away from his gentle love stories to deliver an exciting plot filled with unexpected twists. The tension in this book is much higher, showing that he can write in different styles. While many readers are excited about this new direction, I believe it's important for Parker to pay attention to the critics' advice as he works on his next book. Their feedback can help him improve his writing and find the right balance between romance and thrill that fans appreciate. Stay tuned for more updates on this talented author!",
        "trHL": "He is known for softer, romantic stories. **However, his new novel, Shadow in the Night, is quite different** — a thrilling world of suspense and mystery. **While many readers are excited, I believe it's important for Parker to pay attention to the critics' advice as he works on his next book.**",
        "viHL": "Người dẫn: Chào buổi tối cả nhà! Hôm nay, chúng ta rất hào hứng nói về cuốn tiểu thuyết mới nhất của tác giả nổi tiếng James Parker. Ông được biết đến với những câu chuyện nhẹ nhàng, lãng mạn như Whispers of the Heart, từng chạm đến trái tim nhiều độc giả. Tuy nhiên, cuốn tiểu thuyết mới của ông, Shadow in the Night, lại khá khác biệt. Trong đó, Parker khám phá một thế giới hồi hộp và bí ẩn đầy kịch tính. Ông rời bỏ những chuyện tình dịu dàng để mang đến một cốt truyện gay cấn đầy những bước ngoặt bất ngờ. Sự căng thẳng trong cuốn sách này cao hơn nhiều, cho thấy ông có thể viết nhiều phong cách khác nhau. Trong khi nhiều độc giả háo hức với hướng đi mới này, tôi cho rằng Parker nên chú ý đến lời khuyên của giới phê bình khi viết cuốn tiếp theo. Phản hồi của họ có thể giúp ông cải thiện lối viết và tìm được sự cân bằng phù hợp giữa lãng mạn và hồi hộp mà người hâm mộ yêu thích. Hãy đón xem thêm cập nhật về tác giả tài năng này!"
      },
      {
        "num": 17,
        "intro": "A radio MC talks about a famous musician's life. Choose the correct answers.",
        "questions": [
          {
            "q": "What has the musician decided regarding his singing career?",
            "a": "B. He will retire from singing professionally",
            "opts": [
              {
                "k": "A",
                "t": "Take a short break and return"
              },
              {
                "k": "B",
                "t": "He will retire from singing professionally"
              },
              {
                "k": "C",
                "t": "Release one more album"
              }
            ],
            "correct": "B",
            "ex": "<b>Đáp án B.</b> \"a beloved musician who has decided to retire from singing professionally... stepping away for good\".<br>• A sai: khác quá khứ (trước hay quay lại).<br>• C sai: không nói phát hành thêm album."
          },
          {
            "q": "What could the musician have achieved with his recent albums?",
            "a": "A. He could have been more successful",
            "opts": [
              {
                "k": "A",
                "t": "He could have been more successful"
              },
              {
                "k": "B",
                "t": "Won many awards"
              },
              {
                "k": "C",
                "t": "Toured the world"
              }
            ],
            "correct": "A",
            "ex": "<b>Đáp án A.</b> \"many believe he could have achieved even greater success with his recent albums\".<br>• B, C sai: không nhắc giải thưởng hay lưu diễn."
          }
        ],
        "t": "Radio MC: Good afternoon, everyone! Today, we're diving into the life of a beloved musician who has decided to retire from singing professionally. Unlike in the past, where he would inform his fans and then make a comeback, this time he's serious about stepping away for good. His talent has always shone through, and many believe he could have achieved even greater success with his recent albums. However, the long break he took between projects made it difficult for him to regain his previous momentum. Fans were excited to see him return, but the gap left some wondering if he could still capture the magic he once had. As he prepares for this new chapter in his life, we can only reflect on the incredible music he's given us over the years. He leaves behind a rich legacy that will inspire future generations of artists. Stay tuned for more updates on this iconic musician!",
        "trHL": "A beloved musician who **has decided to retire from singing professionally.** This time he's serious about stepping away for good. **Many believe he could have achieved even greater success with his recent albums,** but the long break made it difficult to regain momentum.",
        "viHL": "MC radio: Chào buổi chiều cả nhà! Hôm nay chúng ta cùng tìm hiểu cuộc đời một nhạc sĩ được yêu mến, người đã quyết định giải nghệ khỏi việc ca hát chuyên nghiệp. Khác với trước kia, khi anh báo với người hâm mộ rồi lại tái xuất, lần này anh nghiêm túc rời đi hẳn. Tài năng của anh luôn tỏa sáng, và nhiều người tin anh đã có thể đạt thành công lớn hơn nữa với những album gần đây. Tuy nhiên, quãng nghỉ dài giữa các dự án khiến anh khó lấy lại đà như trước. Người hâm mộ háo hức thấy anh trở lại, nhưng khoảng cách đó khiến vài người tự hỏi liệu anh còn giữ được sức hút ngày xưa. Khi anh chuẩn bị cho chương mới trong đời, chúng ta chỉ có thể hồi tưởng về thứ âm nhạc tuyệt vời anh đã trao suốt bao năm. Anh để lại một di sản phong phú sẽ truyền cảm hứng cho các thế hệ nghệ sĩ sau này. Hãy đón xem thêm cập nhật về người nhạc sĩ mang tính biểu tượng này!"
      }
    ]
  }
];
root.LISTENING_DATA = { TESTS: TESTS };
})(typeof globalThis !== 'undefined' ? globalThis : this);
