"use client";

export default function FeaturesSection() {
  const features = [
    {
      title: "LỘ TRÌNH & GIÁO VIÊN CÁ NHÂN HÓA",
      description:
        "Cá nhân hóa – Lộ trình và Giáo viên được xây dựng và lựa chọn phù hợp với khả năng tiếp thu ngôn ngữ của học viên.",
    },
    {
      title: "PHƯƠNG PHÁP HỌC THÚ VỊ, TƯƠNG TÁC CAO",
      description:
        "Học viên theo lộ trình được xây dựng khoa học, sinh động, dễ tiếp thu và áp dụng thực tế.",
    },
    {
      title: "LINH HOẠT GIỜ HỌC VÀ GIÁO VIÊN",
      description:
        "Học viên được chọn khung giờ và giáo viên phù hợp từ sớm tới tối, 7 ngày trong tuần.",
    },
    {
      title: "BÁO CÁO TIẾN ĐỘ HỌC TẬP",
      description:
        "Học viên được kiểm tra, đánh giá thường xuyên để đảm bảo tiến bộ nhanh nhất.",
    },
  ];

  return (
    <section className="bg-[#142C5B] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-10">
          Tăng hiệu quả học Tiếng Anh trực tuyến 1 kèm 1 hàng đầu Việt Nam
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white text-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
