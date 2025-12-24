export default function GaleriPreview() {
  const previewItems = [
    { src: "/galeri/media1.jpg" },
    { src: "/galeri/media2.jpg" },
    { src: "/galeri/media3.jpg" },
  ];

  return (
    <div className="w-full bg-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        
        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Galeri Media
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewItems.map((item, index) => (
            <img
              key={index}
              src={item.src}
              className="w-full h-56 object-cover rounded-lg shadow"
              alt="galeri"
            />
          ))}
        </div>

        <div className="flex justify-end mt-6">
          <a
            href="/galeri"
            className="text-green-700 font-semibold hover:underline"
          >
            Lihat Semua →
          </a>
        </div>

      </div>
    </div>
  );
}

