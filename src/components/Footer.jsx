import React from 'react'
import { CheckCircle, MapPin, PhoneCallIcon } from "lucide-react";


const Footer = () => {
  return (
    <div className="max-w-[700px] flex flex-col gap-4 m-auto bg-orange-600 shadow-2xl shadow-black rounded-full text-[16px] text-white leading-5 p-5  sm:gap-20 sm:flex-row sm:max-w-[600px] sm:px-[15px] sm:py-2.5">
      <div className="flex gap-1 sm:gap-3 justify-start sm:justify-center items-center">
        <i className="flex justify-center items-center w-6 h-6 sm:w-10 sm:h-10 bg-amber-100 rounded-[50%]">
          <MapPin className="text-black" />
        </i>
        <p className="flex-1">
          TAEN Business Complex, 3<sup>rd</sup> Floor along old airport, Jos
          Nigeria.
        </p>
      </div>

      <div className="flex gap-1 sm:gap-3 justify-start sm:justify-center items-center">
        <i className="flex justify-center items-center w-6 h-6 sm:w-10 sm:h-10 bg-amber-100 rounded-[50%]">
          <PhoneCallIcon className="text-black" />
        </i>

        <p>+2347035639491</p>
      </div>
    </div>
  );
}

export default Footer