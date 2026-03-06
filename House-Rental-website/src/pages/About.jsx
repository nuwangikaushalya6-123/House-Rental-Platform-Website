export default function About() {
  return (
    <section className="py-16 px-6 md:px-16 bg-gray-50">
      
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-6">
          About Our Platform
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-6 md:mb-12 text-lg">
          DreamHome Rentals is a modern house rental platform designed to help
          people easily find their ideal home. Our platform connects renters
          with property owners by providing clear property details, images,
          and direct contact options.
        </p>

        {/* Info Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Purpose */}
          <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-3 text-white">
              Our Purpose
            </h2>
            <p className="text-white">
              Our goal is to make house searching simple and convenient for
              everyone by providing a user-friendly platform to explore rental
              properties.
            </p>
          </div>

          {/* Properties */}
          <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-3 text-white">
              Properties Listed
            </h2>
            <p className="text-white">
              We currently feature more than 100+ rental properties including
              apartments, houses, and luxury villas.
            </p>
          </div>

          {/* Locations */}
          <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-3 text-white">
              Locations Covered
            </h2>
            <p className="text-white">
              Our listings cover popular locations such as Colombo, Negombo,
              Kandy, and many other residential areas across the country.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-blue-500 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-3 text-white">
              Our Mission
            </h2>
            <p className="text-white">
              Our mission is to simplify the house renting process by offering
              a reliable platform where users can easily discover and inquire
              about rental homes.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}