import Award from "./components/AwardSlider";
import Banner from "./components/Banner";
import BrandSlider from "./components/BrandSlider";
import Challenges from "./components/Challenges";
import Footer from "./components/Footer";
import Growth from "./components/Growth";
import Navbar from "./components/Navbar";
import Resources from "./components/Resources";

const App = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <BrandSlider />
      <Growth />
      <Challenges />
      <Award />
      <Resources />
      <Footer />
    </div>
  );
};

export default App;
