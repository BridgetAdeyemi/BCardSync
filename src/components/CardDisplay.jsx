import React from "react";

export const CardDisplay = ({
  cardHolder,
  cardNumber,
  expiryMonth,
  expiryYear,
  cvc,
}) => {
  return (
    <div className="relative w-full">
      {/* Mobile Layout - CVC card on top, gradient card below overlapping */}
      <div className="lg:hidden">
        {/* Back Card (CVC) - Top position on mobile */}
        <div
          className="
          w-72 h-44 mx-auto
          rounded-xl bg-gradient-to-b from-gray-300 to-gray-200 shadow-lg pt-3 mr-1 md:mr-50
          z-10 relative
        "
        >
          <div className="bg-gray-800 h-8 w-full mt-2 "></div>
          <div className="px-6 mt-4">
            <div className="bg-gray-400 h-6 w-full ml-auto rounded text-white text-xs flex items-center justify-end pr-3 font-mono">
              {cvc || "000"}
            </div>
          </div>
        </div>

        {/* Front Card (Gradient) - Below and overlapping CVC card on mobile */}
        <div
          className="
          w-72 h-44 mx-auto -mt-16 
          rounded-xl bg-gradient-to-br from-purple-900 via-blue-600 to-pink-800 
          text-white shadow-lg z-20 relative
        "
        >
          {/* Card decorative circles */}
          <div className="absolute top-6 left-6 flex gap-3">
            <div className="w-8 h-8 bg-white rounded-full"></div>
            <div className="w-6 h-6 border-2 border-white rounded-full"></div>
          </div>

          <div className="p-6 flex flex-col justify-between h-full">
            {/* Card Number */}
            <div className="mt-12">
              <div className="text-lg font-mono tracking-widest">
                {cardNumber || "0000 0000 0000 0000"}
              </div>
            </div>

            {/* Card Holder and Expiry */}
            <div className="flex justify-between items-end text-sm">
              <div className="uppercase tracking-wider font-medium">
                {cardHolder || "JANE APPLESEED"}
              </div>
              <div className="font-mono">
                {expiryMonth && expiryYear
                  ? `${expiryMonth}/${expiryYear}`
                  : "00/00"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout - Gradient card top-left, CVC card below with more left margin */}
      <div className="hidden lg:block ">
        {/* Front Card (Gradient) - Top left position on desktop */}
        <div
          className="
          w-80 h-48
          rounded-xl bg-gradient-to-br from-purple-900 via-blue-600 to-pink-800 
          text-white shadow-lg
        "
        >
          {/* Card decorative circles */}
          <div className="absolute top-6 left-6 flex gap-3">
            <div className="w-10 h-10 bg-white rounded-full"></div>
            <div className="w-8 h-8 border-2 border-white rounded-full"></div>
          </div>

          <div className="p-6 flex flex-col justify-between h-full">
            {/* Card Number */}
            <div className="mt-12">
              <div className="text-xl font-mono tracking-widest">
                {cardNumber || "0000 0000 0000 0000"}
              </div>
            </div>

            {/* Card Holder and Expiry */}
            <div className="flex justify-between items-end text-sm">
              <div className="uppercase tracking-wider font-medium">
                {cardHolder || "JANE APPLESEED"}
              </div>
              <div className="font-mono">
                {expiryMonth && expiryYear
                  ? `${expiryMonth}/${expiryYear}`
                  : "00/00"}
              </div>
            </div>
          </div>
        </div>

        {/* Back Card (CVC) - Below gradient card with more left margin on desktop */}
        <div
          className="
          w-80 h-48 mt-8 ml-16 pt-1
          rounded-xl bg-gradient-to-b from-gray-300 to-gray-200 shadow-lg
        "
        >
          <div className="bg-gray-800 h-10 w-full mt-6 "></div>
          <div className="px-7 mt-4 ">
            <div className="bg-gray-400 h-8 w-full ml-auto rounded text-white text-sm flex items-center justify-end pr-4 font-mono">
              {cvc || "000"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
