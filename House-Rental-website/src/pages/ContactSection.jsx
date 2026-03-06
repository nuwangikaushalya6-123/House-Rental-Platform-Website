import React, { useState } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [property, setProperty] = useState("");
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");

  const handleWhatsApp = () => {
    if (!name || !property || !budget || !date) {
      alert("Please fill all fields!");
      return;
    }

    const message = `Hi, I'm ${name}. I'm interested in renting ${property}. My budget is ${budget} and I would like to move in on ${date}. Please share more details.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "947XXXXXXXX"; // Replace with your WhatsApp number with country code
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <section className="px-4 py-12 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* Contact Details & Map */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Contact Us</h2>
          <div className="space-y-2">
            <p><span className="font-semibold">Address:</span> 123 Main Street, Negombo, Sri Lanka</p>
            <p><span className="font-semibold">Email:</span> info@dreamhome.com</p>
            <p><span className="font-semibold">Phone:</span> +94 77 123 4567</p>
          </div>

          {/* Google Map */}
          <div className="w-full h-64 md:h-80 rounded overflow-hidden shadow">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.123456789!2d79.840123!3d7.216789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae24f123456789%3A0xabcdef123456!2sNegombo!5e0!3m2!1sen!2slk!4v1689999999999!5m2!1sen!2slk"
              width="100%"
              height="100%"
              className="border-0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* WhatsApp Inquiry Form */}
        <div className="bg-white p-6 md:p-10 rounded shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Rental Inquiry via WhatsApp</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleWhatsApp(); }}>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Property Name"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={property}
              onChange={(e) => setProperty(e.target.value)}
            />
            <input
              type="text"
              placeholder="Budget"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
            <input
              type="date"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-green-500 text-white font-semibold py-2 px-4 rounded hover:bg-green-600 transition"
            >
              Send via WhatsApp
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}