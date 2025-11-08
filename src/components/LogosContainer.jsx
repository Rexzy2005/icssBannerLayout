import { Logos } from "../assets";



const LogosContainer = () => {
  return (
    <div className="max-w-[700px] m-auto w-full flex gap-10 flex-nowrap justify-between mb-5 sm:mb-[50px]">
      {Logos.map((logo, index) => (
        <img
          key={index}
          src={logo}
          className="w-[50px] sm:w-[100px] object-contain"
          alt="Logo here..."
        />
      ))}
    </div>
  );
};

export default LogosContainer;
