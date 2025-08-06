import React from "react";
import { useState } from "react";
import { CardForm } from "../components/CardForm";
import { CardDisplay } from "../components/CardDisplay";

export const Home = () => {
  const [cardData, setCardData] = useState({
    cardHolder: "",
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvc: "",
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile Layout - Stacked */}
      <div className="lg:hidden">
        <div className="bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 pt-8 pb-20 px-4 h-64">
          <CardDisplay {...cardData} />
        </div>
        <div className="bg-white   pt-18">
          <CardForm onUpdate={setCardData} />
        </div>
      </div>

      {/* Desktop Layout - Side by Side */}
      <div className="hidden lg:flex lg:min-h-screen relative">
        <div className="lg:w-5/12 bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 flex items-center justify-start pl-8 pt-8 "></div>
        <div className="lg:w-10/12 bg-white flex items-center justify-center">
          <CardForm onUpdate={setCardData} />
        </div>

        <div className="absolute md:left-48 top-1/2 transform -translate-y-1/2 z-10 drop-shadow-2xl">
          <CardDisplay {...cardData} />
        </div>
      </div>
    </div>
  );
};
