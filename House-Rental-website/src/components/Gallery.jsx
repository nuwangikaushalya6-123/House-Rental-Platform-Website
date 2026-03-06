export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
    "https://images.unsplash.com/photo-1497366216548-37526070297c"
  ];

  return (
    <section className="py-16 px-6 md:px-12 bg-gray-50">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Property Gallery
      </h1>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto">

        {images.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow hover:shadow-xl transition"
          >
            <img
              src={img}
              alt="property"
              className="w-full h-56 object-cover hover:scale-110 transition duration-300"
            />
          </div>
        ))}

      </div>

    </section>
  );
}