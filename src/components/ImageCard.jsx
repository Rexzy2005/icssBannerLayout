import Button from "./Button";


const ImageCard = ({bg, text, image}) => {
  return (
    <div className="w-[200px] flex justify-center items-center gap-2 flex-col">
      <div className="w-full h-full rounded-md">
        <img
          className="w-full h-[200px] object-cover rounded-md"
          src={image}
          alt=""
        />
      </div>
      
      <Button bg={bg} text={text} />
    </div>
  );
};

export default ImageCard;
