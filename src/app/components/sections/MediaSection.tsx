"use client";

export default function MediaSection() {
  const press = [
    {
      logo: "/img/vtc14-logo.png",
      title: "Mô hình học Tiếng Anh 1 kèm 1 tại antoree.com",
      link: "https://vtc.vn/antoree",
    },
    {
      logo: "/img/eva-logo.png",
      title:
        "Antoree – Giúp con chinh phục tiếng Anh với phương pháp học “một kèm một”",
      link: "https://eva.vn/antoree",
    },
    {
      logo: "/img/dan-tri-logo.png",
      title:
        "Học tiếng Anh trực tuyến 1 kèm 1 tại nhà không sợ Covid-19 bùng phát",
      link: "https://dantri.com.vn/antoree",
    },
    {
      logo: "/img/tech-asia-logo.png",
      title:
        "The 12 new Vietnamese startups out of Topica’s Founder’s Institute",
      link: "https://techinasia.com/antoree",
    },
  ];

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-12">
          TRUYỀN THÔNG NÓI GÌ VỀ ANTOREE
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {press.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg shadow p-4 flex flex-col items-center hover:shadow-lg transition"
            >
              <img
                src={p.logo}
                alt={p.title}
                className="h-20 object-contain mb-4"
              />
              <p className="text-sm text-gray-700">{p.title}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
