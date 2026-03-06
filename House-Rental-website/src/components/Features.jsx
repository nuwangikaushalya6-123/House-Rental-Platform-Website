export default function Features() {
  return (
    <section className="py-16 px-6 md:px-12 bg-white">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Platform Features
      </h1>

      {/* Features Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto ">

        {/* Feature 1 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">🔍 Advanced Property Search</h2>
          <p className="text-white">
            Easily search rental properties using our simple and user-friendly search interface.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">📍 Search by Location</h2>
          <p className="text-white">
            Find houses and apartments based on your preferred city or residential area.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">💰 Budget Range</h2>
          <p className="text-white">
            Filter rental properties according to your monthly budget range.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">🏠 Property Type</h2>
          <p className="text-white">
            Browse different property categories such as apartments, villas, and houses.
          </p>
        </div>

        {/* Feature 5 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">✔ Verified Listings</h2>
          <p className="text-white">
            All rental listings are verified to ensure reliability and trust for users.
          </p>
        </div>

        {/* Feature 6 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">📞 Direct Owner Contact</h2>
          <p className="text-white">
            Contact property owners directly via WhatsApp for quick rental inquiries.
          </p>
        </div>

        {/* Feature 7 */}
        <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl text-white font-semibold mb-3">🕑 24/7 Customer Support</h2>
          <p className="text-white">
            Our support team is available anytime to assist with property inquiries.
          </p>
        </div>

      </div>
    </section>
  );
}