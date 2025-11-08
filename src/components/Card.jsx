import { CheckCircle } from "lucide-react";

const Card = ({bg, title, text}) => {
  return (
    <div
      className={`${bg} p-5 h-[200px] flex flex-col justify-center items-center text-center text-white`}
    >
      <div className="flex flex-row justify-center items-center gap-3 text-2xl font-bold mb-2">
        <CheckCircle />
        <p>{title}</p>
      </div>
      <p>{text}</p>
    </div>
  );
}

export default Card