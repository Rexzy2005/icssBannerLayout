import LogosContainer from "./components/LogosContainer";
import Description from "./components/Description";
import DisplaySection from "./components/DisplaySection";
import CardsSection from "./components/CardsSection";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="p-4 sm:py-[20px] sm:px-[10%]">
      <LogosContainer />
      <DisplaySection />
      <Description />
      <CardsSection />
      <Footer />
    </div>
  );
};

export default App;
