import icssLogo from "../assets/icssLogo.png";

const Description = () => {
  return (
    <div className="flex flex-col justify-between gap-[30px] max-w-[700px] m-auto mb-[50px]">
      <div className="flex flex-col justify-center items-center gap-2">
        <img className="w-[300px]" src={icssLogo} alt="icss logo" />
        <p className="flex flex-row gap-2 text-[18px]">
          <span className="text-gray-900 font-semibold">Inspire,</span>
          <span className="text-green-900 font-semibold">create,</span>
          <span className="text-purple-900 font-semibold">start,</span>
          <span className="text-orange-900 font-semibold">scale.</span>
        </p>
      </div>

      <div className="text-center">
        <p className="mb-4 font-semibold">
          MSMEs Development: Empowering One Learner at a Time
        </p>
        <p>
          Become part of a flourishing community of more than 30,000 learners
          from various regions in Nigeria. Connect with us at nHub to transform
          both your life and your business
        </p>
      </div>
    </div>
  );
};

export default Description;
