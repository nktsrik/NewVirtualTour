export default function HeroSection() {
  return (
    <section className="w-full bg-[#f5f7f2] py-10 md:py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-5 items-center">
        
        {/* Text Section */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Kebun Raya Eka Karya
          </h1>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Kebun Raya "Eka Karya" Bali terletak di Kabupaten Tabanan, Bali berjarak sekitar 60 km dari Denpasar. Kebun ini didirikan pada 15 Juli 1959 dan merupakan Kebun Raya pertama yang didirikan oleh putra bangsa Indonesia. Berada pada ketinggian 1.250 - 1.450 mdpl ini kini menjadi kawasan konservasi ex-situ bagi tumbuhan pegunungan tropika Kawasan Timur Indonesia. Luas kawasan Kebun Raya semula hanya 50 ha, tetapi saat ini luas kebun raya menjadi 157,5 ha.
          </p>

          <a
            href="/virtual-tour"
            className="inline-block bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl transition shadow-md"
          >
            Virtual Tour
          </a>
        </div>

        {/* Image Section */}
        <div>
          <img
            src="/CandiKR.jpg"
            alt="Kebun Raya"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
