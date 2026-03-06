import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
      }}
    >
      <div className="bg-black/60 text-center p-6 md:p-10 rounded-xl text-white max-w-xl w-full">
        
        {/* Platform Name */}
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          DreamHome Rentals
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl mb-8">
          Find Your Perfect Home Today.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          
          <Link to="/properties" className="w-full sm:w-auto">
            <button className="w-full bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Browse Properties
            </button>
          </Link>

          <Link to="/properties" className="w-full sm:w-auto">
            <button className="w-full bg-green-500 px-6 py-3 rounded-lg hover:bg-green-600 transition">
              Find Your Home
            </button>
          </Link>

        </div>

      </div>
    </div>
  );
}