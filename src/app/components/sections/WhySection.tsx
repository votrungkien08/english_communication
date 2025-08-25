"use client";

export default function WhySection() {
  const items = [
    {
      title: "Tập trung, hiệu quả, tiến bộ nhanh",
      desc: [
        "Toàn bộ thời gian của giáo viên chỉ dành cho bạn. Học 1 - 1 giúp tiến bộ gấp 3 lần so với lớp học bình thường.",
        "Học viên được củng cố kiến thức, phù hợp với trình độ bản thân.",
        "Sẽ tăng lộ trình mức cho học viên ngay khi cần, giúp học viên tiến bộ nhanh chóng.",
      ],
      img: "/reason/reason1.png",
    },
    {
      title: "Học với giáo viên bản ngữ",
      desc: [
        "Học trực tuyến mọi nơi chỉ học trực tiếp cùng giáo viên, học với giáo viên đến từ khắp nơi trên thế giới phù hợp chi phí giảm đi rất nhiều.",
        "Tiết kiệm được 1/2 thời gian đi di chuyển cho mỗi buổi học.",
        "Có thể sắp xếp lịch học linh hoạt, hoàn toàn có thể học vào các khung giờ tối muộn, sáng sớm hoặc buổi trưa.",
      ],
      img: "/reason/reason2.png",
    },
    {
      title: "Đa dạng, linh hoạt, tiết kiệm",
      desc: [
        "Giáo viên bản ngữ giúp bạn sử dụng Tiếng Anh một cách tự nhiên, khả năng ứng dụng thực tiễn cao, phù hợp chi phí cao hơn học offline.",
        "Giáo viên bản ngữ phát âm chuẩn, từ từ giảng logic và ngữ pháp tốt hơn.",
      ],
      img: "/reason/reason3.png",
    },
    {
      title: "Hỗ trợ 24/7",
      desc: [
        "Được thay đổi lịch học hoặc thay đổi giáo viên trong quá trình học và các trường hợp cần thiết.",
        "Đội ngũ hỗ trợ luôn theo sát, hỗ trợ nhanh chóng khi có vấn đề phát sinh.",
      ],
      img: "/reason/reason4.png",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-12">
          TẠI SAO HỌC VIÊN CHỌN ANTOREE
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-left">
              <img src={item.img} alt={item.title} className="w-40 h-40 mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-center">
                {item.title}
              </h3>
              <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                {item.desc.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
