
const destinations = [
  {
    name: "Pantai Pulau Sowoli",
    description: "Nikmati keindahan pantai dan pasir putih.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
  },
  {
    name: "Laut Biru",
    description: "Rasakan suasana laut yang jernih dan tenang.",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900",
  },
  {
    name: "Wisata Alam",
    description: "Jelajahi keindahan alam tropis.",
    image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=900",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <nav className="flex items-center justify-between px-6 py-5">
        <h1 className="text-2xl font-bold text-teal-700">
          SOWOLI.
        </h1>
        <a href="/login" className="rounded-full bg-teal-700 px-5 py-3 text-white">
          Login
        </a>
      </nav>

      <section
        className="flex min-h-[550px] items-center bg-cover bg-center px-7 py-20 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(0,45,50,.8),rgba(0,45,50,.2)),url('https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1800')",
        }}
      >
        <div className="max-w-2xl">
          <p className="mb-5 font-bold tracking-widest text-teal-200">
            EXPLORE INDONESIA
          </p>
          <h2 className="text-5xl font-extrabold leading-tight">
            Selamat Datang di Pulau Sowoli
          </h2>
          <p className="mt-5 text-lg">
            Temukan keindahan alam dan pengalaman wisata
            yang tak terlupakan.
          </p>
          <a href="#destinasi" className="mt-8 inline-block rounded-full bg-orange-400 px-7 py-4 font-bold">
            Jelajahi Sekarang →
          </a>
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-teal-800">
          Tentang Pulau Sowoli
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-500">
          Website resmi informasi wisata Pulau Sowoli.
          Temukan informasi destinasi, fasilitas, dan
          pengalaman wisata melalui website kami.
        </p>
      </section>

      <section id="destinasi" className="bg-teal-50 px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-teal-800">
          Destinasi Wisata
        </h2>

        <div className="grid gap-7 md:grid-cols-3">
          {destinations.map((item) => (
            <article key={item.name} className="overflow-hidden rounded-2xl bg-white shadow-lg">
              <img
                src={item.image}
                alt={item.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-3 text-slate-500">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-teal-800 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Ayo Kunjungi Pulau Sowoli!
        </h2>
        <p className="mt-4">Nikmati keindahan wisata bersama kami.</p>
        <a href="/login" className="mt-7 inline-block rounded-full bg-orange-400 px-8 py-3 font-bold">
          Mulai Sekarang
        </a>
      </section>

      <footer className="bg-slate-950 p-7 text-center text-white">
        © 2026 Pulau Sowoli Tourism
      </footer>
    </main>
  );
}
