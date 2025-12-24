export default function GaleriPage() {
  const galeriItems = [
    { src: "/galeri/media1.jpg", title: "Taman Rhododendron" },
    { src: "/galeri/media2.jpg", title: "Taman Kaktus" },
    { src: "/galeri/media3.jpg", title: "Taman Anggrek" },
    { src: "/galeri/media4.jpg", title: "Pemandangan Danau Beratan" },
    { src: "/galeri/media5.jpg", title: "Gerbang Utama Kebun Raya" },
    { src: "/galeri/media6.jpg", title: "Taman Upacara Panca Yadnya" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-green-700 mb-8 text-center">
        Galeri Media
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {galeriItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <p className="text-green-700 font-semibold">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
