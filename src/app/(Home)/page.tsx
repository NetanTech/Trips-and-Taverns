import Hero from "./components/Hero";
import Idea from "./components/Idea";
import OnMap from "./components/OnMap";
import Makers from "./components/Makers";
import NamedPiece from "./components/NamedPiece";
import ArganSplit from "./components/ArganSplit";
import Buying from "./components/Buying";
import Categories from "./components/Categories";
import RareFinds from "./components/RareFinds";
import Material from "./components/Material";
import Trust from "./components/Trust";
import Join from "./components/Join";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Idea />
      <OnMap />
      <Makers />
      <NamedPiece />
      <ArganSplit />
      <Buying />
      <Categories />
      <RareFinds />
      <Material />
      <Trust />
      <Join />
    </div>
  );
}
