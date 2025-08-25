"use client";

export default function ReviewSection() {
  const testimonials = [
    {
      name: "Bé Hà Mi",
      role: "",
      content:
        "Được học tiếng Anh 1 kèm 1 cùng thầy Joshua, con thấy rất hứng thú và thoải mái. Thầy rất thân thiện và nhiệt tình. Trong các buổi học con vừa được học vừa được trò chuyện và chia sẻ cùng thầy. Thầy giống như một người bạn thân sống ở nước ngoài của con vậy. Nhờ thầy mà kỹ năng nghe nói của con tiến bộ rất nhanh và bây giờ con có thể tự tin giao tiếp bằng tiếng Anh mà không còn nhút nhát như trước nữa.",
    },
    {
      name: "Chị Thùy Nhiên",
      role: "Phụ huynh bé Hoàng Bách",
      content:
        "Bạn Bách nhà mình có vốn từ vựng khá nhưng khả năng giao tiếp với người nước ngoài rất kém, nhưng sau một thời gian học mình thấy bạn tiến bộ rất nhiều. Sau hơn 20 buổi học (khoảng 2 tháng), bạn đã thi đỗ bài thi Flyer với điểm là 15/15. Ngoài việc con trau dồi kiến thức để làm bài tập trên lớp, con còn dùng được các từ vựng thực tế khi con giao tiếp với những người nước ngoài mà con gặp.",
    },
    {
      name: "Anh Minh Hải",
      role: "Phụ huynh bé An Nhiên (Bối Bối)",
      content:
        "Cảm ơn cô Hiền, cách dạy của cô rất hay. Cô có thể trò chuyện với bé, tâm sự, kết chuyện với bé. Thỉnh thoảng Hải nhìn qua thì thấy cô với bé dặn dò, hoặc đặt câu hỏi, đặt câu đố, đặt gắn gửi. Hải thấy đây là một cách học rất tốt, cho bé có thể tự do sáng tạo, tự do nói chuyện...",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-12">
          KHÁCH HÀNG NÓI GÌ VỀ ANTOREE
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <p className="text-gray-600 text-left text-sm mb-6">
                {t.content}
              </p>
              <div className="flex items-center gap-3">
                <div className="text-left">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
