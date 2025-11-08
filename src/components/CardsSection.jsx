import Card from "./Card";

const CardsSection = () => {
  return (
    <div className="grid grid-cols-1 gap-5 max-w-[700px] m-auto mb-[50px] sm:grid-cols-2">
      <Card
        bg="bg-green-900"
        title="INSPIRE"
        text="Self discovery, Career, sensitization, Employability, and Entrepreneurship Development"
      />
      <Card
        bg="bg-amber-400"
        title="START"
        text="Business Innovation, Productivity Enhancement and Growth Planning"
      />
      <Card
        bg="bg-gray-900"
        title="CREATE"
        text="Basic Entrepreneurship , Ideation and Business Model Canvass"
      />
      <Card
        bg="bg-blue-400"
        title="SCALE"
        text="Business Innovation, Productivity Enhancement and Growth Planning"
      />
    </div>
  );
};

export default CardsSection;
