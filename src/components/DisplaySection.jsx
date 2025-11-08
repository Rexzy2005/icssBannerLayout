import ImageCard from "./ImageCard.jsx";
import { Images } from '../assets/index.js';

const DisplaySection = () => {
  const texts = ["Start", "Scale", "Succeed"];
  const backgrounds = ["bg-blue-400", "bg-amber-400", "bg-green-900"];


  return (
    <div className="max-w-[700px] mb-[50px] m-auto flex justify-between items-center gap-2">
      {Images.map((image, index) => (
        <ImageCard
          key={index}
          image={image}
          text={texts[index]}
          bg={backgrounds[index]}
        />
      ))}
    </div>
  );
}

export default DisplaySection