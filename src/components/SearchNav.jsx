export default function SearchNav() {
  const navItems = [
    { icon: "location icon.svg", label: "Location" },
    { icon: "Search icon.svg", label: "Housing type" },
    { icon: "Price range Icon.svg", label: "Price Range" },
  ];

  return (
    <nav className="relative flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 w-11/12 sm:w-4/5 mx-auto mt-10 sm:mt-50 px-4 sm:px-6 py-4 bg-gray-200 border-2 border-green-500 rounded-2xl shadow-md">
      {navItems.map((item, idx) => (
        <a key={idx} href="#" className="flex items-center gap-2 text-gray-800 font-medium hover:text-green-600 transition">
          <img src={`/images/${item.icon}`} alt={item.label} className="w-5 h-5" />
          <span>{item.label}</span>
          <img src="/images/ARROW1.svg" alt="arrow" className="w-4 h-4 hidden sm:inline" />
        </a>
      ))}

      <a href="#search" className="p-2 rounded-full text-green-500">
        <img src="/images/Search icon.svg" alt="Search" className="w-6 h-6 bg-white " />
      </a>
    </nav>
  );
}
