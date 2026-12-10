# Sinh data/email-words.js: từ vựng email công việc (kỹ sư thiết kế làm việc với khách hàng, nhà cung cấp, đồng nghiệp).
# Mỗi từ nằm trong một CÂU MẪU dùng khung email (fr = id khung trong data/frame-drills.js, '' = câu công việc không theo khung)
# + bản C1: thay đúng một đoạn (hl → c1hl) trong chính câu đó.
# Câu mẫu là câu công việc chung, KHÔNG nói về đời tư người học.
# Chạy: npm run build:frames (từ gốc repo) — hoặc riêng: python build_email_words.py data/frame-drills.js data/email-words.js
import json, re, sys

GROUPS = [
  ("open",    "Mở thư & nhắc lại việc"),
  ("draw",    "Bản vẽ & kỹ thuật"),
  ("time",    "Tiến độ & giao hàng"),
  ("issue",   "Sự cố & lo ngại"),
  ("propose", "Đề xuất & quyết định"),
  ("close",   "Nhờ việc & kết thư"),
]

W = []
def w(g, fr, eg, hl, en, ipa, vi, c1=None):
    """c1 = (en C1, ipa, vi, đoạn thay vào câu)"""
    W.append(dict(g=g, fr=fr, eg=eg, hl=hl, en=en, ipa=ipa, vi=vi, c1=c1))

# ---------- Mở thư & nhắc lại việc ----------
w("open", "", "I am writing to ask about the delivery date for our order.", "ask about",
  "ask about", "/ˈɑːsk əˌbaʊt/", "hỏi về", ("enquire about", "/ɪnˈkwaɪər əˌbaʊt/", "hỏi thông tin về (trang trọng)", "enquire about"))
w("open", "f-respond", "I am writing in response to your recent email about the quotation for the new bracket.", "quotation",
  "quotation", "/kwəʊˈteɪʃn/", "báo giá")
w("open", "f-thanks", "Thank you for sending the updated drawings.", "sending",
  "send", "/send/", "gửi", ("forward", "/ˈfɔːwəd/", "chuyển, gửi tiếp", "forwarding"))
w("open", "f-thanks", "Thank you for your quick reply.", "quick reply",
  "quick reply", "/ˌkwɪk rɪˈplaɪ/", "trả lời nhanh", ("prompt response", "/ˌprɒmpt rɪˈspɒns/", "phản hồi nhanh chóng", "prompt response"))
w("open", "", "I have attached the latest drawings for your review.", "I have attached",
  "I have attached", "/aɪ həv əˈtætʃt/", "tôi đã đính kèm", ("Please find attached", "/ˌpliːz ˌfaɪnd əˈtætʃt/", "xin gửi kèm theo đây", "Please find attached"))
w("open", "", "I am writing to check on the status of our order.", "check on",
  "check on", "/ˈtʃek ɒn/", "hỏi tình hình", ("follow up on", "/ˌfɒləʊ ˈʌp ɒn/", "theo dõi, hỏi tiếp về", "follow up on"))
w("open", "e-heard", "Have you heard about the new purchase order from the customer?", "purchase order",
  "purchase order", "/ˈpɜːtʃəs ˌɔːdə/", "đơn đặt hàng (PO)")
w("open", "e-heard", "Have you heard about the customer visit next week?", "customer visit",
  "customer visit", "/ˈkʌstəmə ˌvɪzɪt/", "chuyến thăm của khách hàng")

# ---------- Bản vẽ & kỹ thuật ----------
w("draw", "f-respond", "I am writing in response to your recent email about the new version of the drawing.", "new version",
  "new version", "/ˌnjuː ˈvɜːʃn/", "phiên bản mới", ("latest revision", "/ˌleɪtɪst rɪˈvɪʒn/", "bản sửa đổi mới nhất", "latest revision"))
w("draw", "f-respond", "I am writing in response to your recent email about the new requirements for the housing.", "requirements",
  "requirements", "/rɪˈkwaɪəmənts/", "yêu cầu", ("specifications", "/ˌspesɪfɪˈkeɪʃnz/", "thông số kỹ thuật", "specifications"))
w("draw", "f-respond", "I am writing in response to your recent email about the difference between the drawing and the sample.", "difference",
  "difference", "/ˈdɪfrəns/", "sự khác nhau", ("discrepancy", "/dɪˈskrepənsi/", "sự sai lệch", "discrepancy"))
w("draw", "f-suggest", "Therefore, I would suggest making a small change to the hole position.", "a small change",
  "a small change", "/ə ˌsmɔːl ˈtʃeɪndʒ/", "một thay đổi nhỏ", ("a minor amendment", "/ə ˌmaɪnər əˈmendmənt/", "một chỉnh sửa nhỏ", "a minor amendment"))
w("draw", "f-although", "Although I understand the design is almost finished, I feel a little worried, so I checked the sizes again.", "the sizes",
  "sizes", "/ˈsaɪzɪz/", "kích thước", ("dimensions", "/daɪˈmenʃnz/", "kích thước (trên bản vẽ)", "the dimensions"))
w("draw", "e-worried", "I'm a bit worried about it, because the tolerance on this part is very tight.", "tolerance",
  "tolerance", "/ˈtɒlərəns/", "dung sai")
w("draw", "e-worried", "I'm a bit worried about it, because the parts do not fit together.", "do not fit together",
  "fit together", "/ˌfɪt təˈɡeðə/", "lắp khớp với nhau", ("misaligned", "/ˌmɪsəˈlaɪnd/", "bị lệch, không thẳng hàng", "are misaligned"))
w("draw", "e-should", "I think we should check the drawing again before we send it.", "check the drawing again",
  "check again", "/ˌtʃek əˈɡen/", "kiểm tra lại", ("double-check", "/ˌdʌbl ˈtʃek/", "kiểm tra lại thật kỹ", "double-check the drawing"))
w("draw", "f-thanks", "Thank you for your comments on the 3D model.", "comments",
  "comments", "/ˈkɒments/", "nhận xét", ("input", "/ˈɪnpʊt/", "ý kiến đóng góp", "input"))
w("draw", "f-thanks", "Thank you for checking my drawings so carefully.", "checking",
  "check", "/tʃek/", "kiểm tra", ("go through", "/ˌɡəʊ ˈθruː/", "xem xét kỹ từng phần", "going through"))
w("draw", "e-heard", "Have you heard about the new material the customer wants to use?", "material",
  "material", "/məˈtɪəriəl/", "vật liệu")
w("draw", "f-suggest", "Therefore, I would suggest making a prototype first.", "prototype",
  "prototype", "/ˈprəʊtətaɪp/", "mẫu thử")
w("draw", "f-suggest", "Therefore, I would suggest adding a note about the surface finish.", "surface finish",
  "surface finish", "/ˌsɜːfɪs ˈfɪnɪʃ/", "độ hoàn thiện bề mặt")
w("draw", "f-ifdone", "If this is done, the parts will fit together better.", "better",
  "better", "/ˈbetə/", "tốt hơn", ("more precisely", "/ˌmɔː prɪˈsaɪsli/", "chính xác hơn", "more precisely"))
w("draw", "f-lookforward", "I look forward to receiving your approval.", "approval",
  "approval", "/əˈpruːvl/", "sự phê duyệt", ("sign-off", "/ˈsaɪn ɒf/", "sự phê duyệt chính thức", "sign-off"))

# ---------- Tiến độ & giao hàng ----------
w("time", "f-respond", "I am writing in response to your recent email about the delivery date.", "delivery date",
  "delivery date", "/dɪˈlɪvəri ˌdeɪt/", "ngày giao hàng")
w("time", "e-heard", "Have you heard about the lead time for the new parts?", "lead time",
  "lead time", "/ˈliːd taɪm/", "thời gian chờ hàng")
w("time", "e-worried", "I'm a bit worried about it, because the project is late.", "late",
  "late", "/leɪt/", "trễ", ("behind schedule", "/bɪˌhaɪnd ˈʃedjuːl/", "chậm tiến độ", "behind schedule"))
w("time", "e-worried", "I'm a bit worried about it, because the supplier is very busy this month.", "is very busy",
  "very busy", "/ˌveri ˈbɪzi/", "rất bận", ("at full capacity", "/ət ˌfʊl kəˈpæsəti/", "chạy hết công suất", "is operating at full capacity"))
w("time", "f-although", "Although I understand the deadline is fixed, I feel a little worried, so I would like to share a few thoughts.", "deadline",
  "deadline", "/ˈdedlaɪn/", "hạn chót")
w("time", "f-suggest", "Therefore, I would suggest delaying the meeting until Friday.", "delaying",
  "delay", "/dɪˈleɪ/", "hoãn, lùi lại", ("push back", "/ˌpʊʃ ˈbæk/", "lùi lịch", "pushing back"))
w("time", "f-suggest", "Therefore, I would suggest speeding up the order.", "speeding up",
  "speed up", "/ˌspiːd ˈʌp/", "làm nhanh hơn", ("expedite", "/ˈekspədaɪt/", "đẩy nhanh (đơn hàng, thủ tục)", "expediting"))
w("time", "f-ifdone", "If this is done, we can deliver on time.", "on time",
  "on time", "/ɒn ˈtaɪm/", "đúng hạn", ("within the agreed timeframe", "/wɪˌðɪn ði əˌɡriːd ˈtaɪmfreɪm/", "trong thời hạn đã thống nhất", "within the agreed timeframe"))
w("time", "f-ifdone", "If this is done, we can start mass production next month.", "start mass production",
  "mass production", "/ˌmæs prəˈdʌkʃn/", "sản xuất hàng loạt", ("ramp up production", "/ˌræmp ˈʌp prəˈdʌkʃn/", "tăng tốc sản xuất", "ramp up production"))
w("time", "e-thatway", "That way, we can meet the deadline.", "meet the deadline",
  "meet the deadline", "/ˌmiːt ðə ˈdedlaɪn/", "kịp hạn chót")
w("time", "f-thanks", "Thank you for telling me about the delay.", "telling me about",
  "tell sb about", "/ˈtel … əˌbaʊt/", "báo cho ai về", ("keep sb posted on", "/ˌkiːp … ˈpəʊstɪd ɒn/", "báo tin thường xuyên cho ai", "keeping me posted on"))

# ---------- Sự cố & lo ngại ----------
w("issue", "f-respond", "I am writing in response to your recent email about the defects in the last batch.", "defects",
  "defects", "/ˈdiːfekts/", "lỗi sản phẩm")
w("issue", "f-respond", "I am writing in response to your recent email about the complaint from the customer.", "complaint",
  "complaint", "/kəmˈpleɪnt/", "khiếu nại")
w("issue", "f-although", "Although I understand the cause of the problem, I feel a little worried, so I would like to share a few thoughts.", "the cause of the problem",
  "cause of the problem", "/ˈkɔːz əv ðə ˈprɒbləm/", "nguyên nhân của vấn đề", ("root cause", "/ˌruːt ˈkɔːz/", "nguyên nhân gốc", "the root cause"))
w("issue", "f-although", "Although I understand why the customer is unhappy, I feel a little worried, so I would like to share a few thoughts.", "unhappy",
  "unhappy", "/ʌnˈhæpi/", "không vui, không hài lòng", ("dissatisfied", "/dɪsˈsætɪsfaɪd/", "không hài lòng (trang trọng)", "dissatisfied"))
w("issue", "e-worried", "I'm a bit worried about it, because there was a mistake in the drawing.", "a mistake",
  "mistake", "/mɪˈsteɪk/", "lỗi, sai sót", ("oversight", "/ˈəʊvəsaɪt/", "sơ suất", "an oversight"))
w("issue", "e-worried", "I'm a bit worried about it, because it may affect the whole project.", "affect",
  "affect", "/əˈfekt/", "ảnh hưởng", ("a knock-on effect", "/ə ˈnɒk ɒn ɪˌfekt/", "ảnh hưởng dây chuyền", "have a knock-on effect on"))
w("issue", "e-should", "I think we should solve this problem quickly.", "solve this problem",
  "solve a problem", "/ˌsɒlv ə ˈprɒbləm/", "giải quyết vấn đề", ("resolve an issue", "/rɪˌzɒlv ən ˈɪʃuː/", "xử lý dứt điểm vấn đề", "resolve this issue"))
w("issue", "e-should", "I think we should check all the parts in this batch.", "check all the parts in",
  "check all the parts", "/ˌtʃek ˌɔːl ðə ˈpɑːts/", "kiểm tra hết các chi tiết", ("carry out a full inspection", "/ˌkæri aʊt ə ˌfʊl ɪnˈspekʃn/", "kiểm tra toàn bộ", "carry out a full inspection of"))
w("issue", "f-suggest", "Therefore, I would suggest a temporary solution for now.", "a temporary solution",
  "temporary solution", "/ˌtemprəri səˈluːʃn/", "giải pháp tạm thời", ("workaround", "/ˈwɜːkəraʊnd/", "cách xử lý tạm thời", "a workaround"))
w("issue", "f-thanks", "Thank you for finding this error.", "finding",
  "find", "/faɪnd/", "phát hiện", ("flag", "/flæɡ/", "phát hiện và báo ra", "flagging"))

# ---------- Đề xuất & quyết định ----------
w("propose", "f-benefits", "In my opinion, the second option has two main benefits.", "option",
  "option", "/ˈɒpʃn/", "phương án")
w("propose", "f-firstly", "Firstly, it is cheaper, which is good for the whole team.", "cheaper",
  "cheaper", "/ˈtʃiːpə/", "rẻ hơn", ("more cost-effective", "/ˌmɔː ˌkɒst ɪˈfektɪv/", "tiết kiệm chi phí hơn", "more cost-effective"))
w("propose", "f-firstly", "Firstly, it lowers the risk of mistakes, which is good for the whole team.", "lowers the risk",
  "lower the risk", "/ˌləʊə ðə ˈrɪsk/", "giảm rủi ro", ("minimise the risk", "/ˌmɪnɪmaɪz ðə ˈrɪsk/", "giảm thiểu rủi ro", "minimises the risk"))
w("propose", "f-secondly", "Secondly, it makes the assembly easier, so the operators can work faster.", "makes the assembly easier",
  "make … easier", "/ˌmeɪk … ˈiːziə/", "làm … dễ hơn", ("simplify", "/ˈsɪmplɪfaɪ/", "đơn giản hoá", "simplifies the assembly"))
w("propose", "f-suggest", "Therefore, I would suggest changing the supplier.", "supplier",
  "supplier", "/səˈplaɪə/", "nhà cung cấp")
w("propose", "f-suggest", "Therefore, I would suggest improving the production process.", "improving",
  "improve", "/ɪmˈpruːv/", "cải thiện", ("optimise", "/ˈɒptɪmaɪz/", "tối ưu hoá", "optimising"))
w("propose", "f-worth", "Although the new tool costs more, I believe it is worth it.", "costs more",
  "cost more", "/ˌkɒst ˈmɔː/", "tốn tiền hơn", ("upfront investment", "/ˌʌpfrʌnt ɪnˈvestmənt/", "khoản đầu tư ban đầu", "requires a larger upfront investment"))
w("propose", "f-ifdone", "If this is done, we can reduce costs.", "reduce costs",
  "reduce costs", "/rɪˌdjuːs ˈkɒsts/", "giảm chi phí", ("drive down costs", "/ˌdraɪv ˌdaʊn ˈkɒsts/", "kéo giảm chi phí", "drive down costs"))
w("propose", "e-should", "I think we should agree to the new design.", "agree to",
  "agree to", "/əˈɡriː tə/", "đồng ý với", ("sign off on", "/ˌsaɪn ˈɒf ɒn/", "phê duyệt chính thức", "sign off on"))
w("propose", "e-thatway", "That way, we can try the new process on one line first.", "try",
  "try", "/traɪ/", "thử", ("pilot", "/ˈpaɪlət/", "chạy thử (quy trình)", "pilot"))

# ---------- Nhờ việc & kết thư ----------
w("close", "", "Could you send me the 3D file by Friday?", "Could you",
  "Could you …?", "/kʊd ju/", "anh/chị có thể … không?", ("Would you be able to …?", "/wʊd ju bi ˈeɪbl tə/", "anh/chị có thể … được không? (lịch sự hơn)", "Would you be able to"))
w("close", "", "Please tell me if you have any questions.", "tell me",
  "tell me", "/ˈtel mi/", "cho tôi biết", ("do not hesitate to contact me", "/ˌduː nɒt ˈhezɪteɪt tə ˈkɒntækt mi/", "đừng ngần ngại liên hệ tôi", "do not hesitate to contact me"))
w("close", "", "Please keep me updated on the progress.", "keep me updated",
  "keep sb updated", "/ˌkiːp … ʌpˈdeɪtɪd/", "cập nhật cho ai", ("keep sb in the loop", "/ˌkiːp … ɪn ðə ˈluːp/", "cho ai nắm thông tin", "keep me in the loop"))
w("close", "", "I will check this and reply soon.", "check this and reply soon",
  "check and reply", "/ˌtʃek ən rɪˈplaɪ/", "kiểm tra rồi trả lời", ("look into … and get back to you", "/ˌlʊk ˈɪntə … ən ˌɡet ˈbæk tə ju/", "xem xét rồi phản hồi lại", "look into this and get back to you shortly"))
w("close", "e-should", "I think we should have a short meeting this week.", "have a short meeting",
  "have a short meeting", "/ˌhæv ə ˌʃɔːt ˈmiːtɪŋ/", "họp nhanh", ("touch base", "/ˌtʌtʃ ˈbeɪs/", "trao đổi nhanh", "touch base"))
w("close", "f-thanks", "Thank you for your help with this.", "help",
  "help", "/help/", "sự giúp đỡ", ("assistance", "/əˈsɪstəns/", "sự hỗ trợ (trang trọng)", "assistance"))
w("close", "f-thanks", "Thank you for your patience.", "patience",
  "patience", "/ˈpeɪʃns/", "sự kiên nhẫn")
w("close", "f-lookforward", "I look forward to working with you on this project.", "working with you",
  "work with", "/ˈwɜːk wɪð/", "làm việc cùng", ("collaborate with", "/kəˈlæbəreɪt wɪð/", "hợp tác với", "collaborating with you"))
w("close", "f-lookforward", "I look forward to receiving more information on the order.", "more information",
  "more information", "/ˌmɔːr ˌɪnfəˈmeɪʃn/", "thêm thông tin", ("further clarification", "/ˌfɜːðə ˌklærəfɪˈkeɪʃn/", "làm rõ thêm", "further clarification"))

# ---------- kiểm tra + xuất ----------
src = open(sys.argv[1], encoding="utf-8").read()
FR = {f["id"]: f for f in json.loads(re.search(r"const FRAMES = (\[.*?\n\]);", src, re.S).group(1))}
lead = lambda t: t.split("___")[0].strip().rstrip(",:").strip().lower()
errs, out = [], []
for x in W:
    if x["fr"]:
        f = FR.get(x["fr"])
        if not f or f["part"] != "WE": errs.append("khung không phải email: %s" % x["fr"])
        elif not x["eg"].lower().startswith(lead(f["b2"])): errs.append("câu không mở đầu bằng khung %s: %s" % (x["fr"], x["eg"]))
    if x["eg"].count(x["hl"]) != 1: errs.append("đoạn tô đậm phải xuất hiện đúng 1 lần: %s" % x["eg"])
    o = dict(en=x["en"], ipa=x["ipa"], vi=x["vi"], g=x["g"], eg=x["eg"], hl=x["hl"], fr=x["fr"])
    if x["c1"]:
        en, ipa, vi, new = x["c1"]
        o["c1"] = [en, ipa, vi]; o["c1hl"] = new; o["c1eg"] = x["eg"].replace(x["hl"], new, 1)
    out.append(o)
ens = [o["en"].lower() for o in out]
if len(set(ens)) != len(ens): errs.append("từ trùng: %s" % [e for e in ens if ens.count(e) > 1])
if errs: print("\n".join(errs)); sys.exit(1)
groups = [dict(id=g, name=n, n=sum(1 for o in out if o["g"] == g), c1=sum(1 for o in out if o["g"] == g and "c1" in o)) for g, n in GROUPS]
head = """/* Từ vựng email công việc cho Frame Drills — SINH TỰ ĐỘNG bởi tools/frame-drills/build_email_words.py — sửa ở đó rồi chạy npm run build:frames.
   Mỗi từ nằm trong một CÂU MẪU công việc dùng khung email (fr = id khung trong data/frame-drills.js; '' = câu công việc không theo khung).
   Câu mẫu là câu công việc chung, không phải câu của người học và không nói về đời tư.
   c1 = [từ C1, IPA, nghĩa] · c1eg = chính câu đó, thay đoạn hl bằng c1hl.
   Test: tests/frame-drills.test.cjs. Gắn vào globalThis.EMAIL_WORDS. */
(function (root) {
"""
body = "const GROUPS = " + json.dumps(groups, ensure_ascii=False) + ";\nconst WORDS = [\n" + ",\n".join(json.dumps(o, ensure_ascii=False) for o in out) + "\n];\n"
tail = "root.EMAIL_WORDS = { GROUPS: GROUPS, WORDS: WORDS };\n})(typeof globalThis !== 'undefined' ? globalThis : this);\n"
open(sys.argv[2], "w", encoding="utf-8").write(head + body + tail)
print(len(out), "từ,", sum(1 for o in out if "c1" in o), "có C1,", sum(1 for o in out if o["fr"]), "gắn khung ->", sys.argv[2])
for g in groups: print(" ", g["id"], g["n"], "/", g["c1"], "C1")
for o in out:
    if "c1eg" in o: print("   C1:", o["c1eg"])
