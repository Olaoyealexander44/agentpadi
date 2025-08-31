// src/components/PropertyCard.jsx
export default function PropertyCard({ img, title, rating, location, reviews, features, price }) {
  return (
    <div className="bg-green-600 text-white rounded-lg p-4 w-full sm:w-[300px] md:w-[350px] shadow-lg hover:scale-105 transition-transform">
      {/* Property Image */}
      <img
        src={img}
        alt={title}
        className="w-full h-48 sm:h-56 lg:h-64 object-cover rounded-t-lg"
      />

      {/* Title + Rating */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl sm:text-2xl">{title}</h2>
        <div className="flex items-center gap-1">
          <img src="/images/_star-rounded.svg" alt="Star" className="w-5 h-5" />
          <span>{rating}</span>
        </div>
      </div>

      {/* Location + Reviews */}
      <div className="flex flex-col sm:flex-row justify-between text-gray-200 text-sm my-2">
        <span>{location}</span>
        <span>{reviews}</span>
      </div>

      {/* Features */}
      <ul className="text-gray-100 space-y-1 mb-3">
        {features.map((f, i) => (
          <li key={i}>• {f}</li>
        ))}
      </ul>

      {/* Price */}
      <p className="text-lg font-bold">{price}</p>
    </div>
  );
}
