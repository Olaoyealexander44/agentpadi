// src/components/PropertyCard.jsx
export default function PropertyCard({ img, title, location, features = [], price, category, description, views, rating, onClick }) {
  const handleSave = (e) => {
    e.stopPropagation();
    try {
      const saved = JSON.parse(localStorage.getItem('savedProperties') || '[]');
      const id = `${title || 'Property'}-${location || ''}-${price || ''}`;
      if (!saved.some((p) => p.id === id)) {
        const newItem = {
          id,
          title: title || 'Property',
          location: location || 'Nigeria',
          img: img,
          price: price || '₦0',
          features: features || [],
          description: description || '',
          category: category || 'for rent',
          views: views || 0,
          rating: rating || 0,
          savedDate: new Date().toISOString(),
          status: 'Available',
        };
        const updated = [newItem, ...saved];
        localStorage.setItem('savedProperties', JSON.stringify(updated));
        // Notify listeners (client dashboard) to refresh
        window.dispatchEvent(new Event('savedPropertiesUpdated'));
        
        // Show success feedback
        const button = e.target.closest('button');
        if (button) {
          const originalHTML = button.innerHTML;
          button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>';
          button.classList.add('bg-green-500', 'text-white');
          setTimeout(() => {
            button.innerHTML = originalHTML;
            button.classList.remove('bg-green-500', 'text-white');
          }, 1500);
        }
      }
    } catch (err) {
      // ignore
    }
  };

  return (
    <div onClick={onClick} className="relative bg-green-600 text-white rounded-lg p-4 w-full h-[480px] sm:h-[520px] lg:h-[540px] shadow-lg hover:scale-105 transition-transform cursor-pointer flex flex-col">
      {/* Property Image */}
      <img
        src={img}
        alt={title}
        className="w-full h-48 sm:h-52 lg:h-56 object-cover rounded-t-lg flex-shrink-0"
      />

      {/* Views and Rating Overlay */}
      {(views || rating) && (
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {views && (
            <div className="bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                <path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" />
              </svg>
              {views.toLocaleString()}
            </div>
          )}
          {rating && (
            <div className="bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-yellow-400">
                <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
              </svg>
              {rating}
            </div>
          )}
        </div>
      )}

      {/* Save (heart) icon */}
      <button
        onClick={handleSave}
        className="absolute top-3 right-3 bg-white/90 text-red-500 hover:bg-white rounded-full p-2 shadow"
        aria-label="Save property"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M11.645 20.91l-.007-.003-.022-.011a15.247 15.247 0 01-.383-.214 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.514 2.25 9.318 2.25 6.799 4.25 4.875 6.6 4.875c1.473 0 2.77.696 3.6 1.733.83-1.037 2.127-1.733 3.6-1.733 2.35 0 4.35 1.924 4.35 4.443 0 3.196-2.438 6.043-4.739 8.194a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.214l-.022.011-.007.003-.003.001a.75.75 0 01-.704 0l-.003-.001z" />
        </svg>
      </button>

      {/* Content Area */}
      <div className="flex flex-col flex-grow mt-3 px-1">
        {/* Title + Category */}
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-lg sm:text-xl font-semibold line-clamp-1 flex-grow pr-2">{title}</h2>
          {category && (
            <span className="text-xs bg-white/20 px-2 py-1 rounded-md whitespace-nowrap flex-shrink-0">{category}</span>
          )}
        </div>

        {/* Location */}
        <div className="text-gray-200 text-sm mb-3 line-clamp-1">{location}</div>

        {/* Features */}
        <div className="flex-grow">
          <ul className="text-gray-100 text-sm space-y-1 mb-3">
            {features.slice(0, 3).map((f, i) => (
              <li key={i} className="line-clamp-1">• {f}</li>
            ))}
            {features.length > 3 && (
              <li className="text-gray-300 text-xs">+{features.length - 3} more</li>
            )}
          </ul>

          {description && (
            <p className="text-gray-100/90 text-sm line-clamp-2 mb-3">{description}</p>
          )}
        </div>

        {/* Price */}
        <div className="mt-auto pt-2 border-t border-white/10">
          {price && <p className="text-lg sm:text-xl font-bold">{price}</p>}
        </div>
      </div>
    </div>
  );
}
