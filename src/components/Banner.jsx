import { Link } from "react-router-dom";

export default function Banner() {
  return (
    <section className="relative text-white mt-24 sm:mt-38 px-4  sm:px-10 text-center sm:text-left">
      <h1 className="max-w-xl text-3xl  sm:text-5xl font-bold">
        Renting Made Easy for Your Next Big Move
      </h1>
      <h2 className="max-w-2xl text-lg sm:text-3xl font-light mt-2">
        Easily, Affordably, Securely
      </h2>
      <Link
        to="/listproperty"
        className="inline-block mt-6 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-lg sm:text-xl rounded-lg hover:bg-green-700 transition"
      >
        List your property
      </Link>
    </section>
  );
}
