import React from "react";

export default function SearchError() {
    return (
        <div className="flex flex-col items-center justify-center w-full h-screen bg-[#4DAA57] text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                NO RESULTS FOUND
            </h1>
            <p className="mt-2 text-sm sm:text-base md:text-lg">
                (Try adjusting your search criteria or filters.)
            </p>
            <img
                src="/images/searcherror.svg"
                alt="Search error"
                className="mt-6 w-2/3 sm:w-1/2 md:w-1/3 max-w-sm"
            />
        </div>
    );
}
