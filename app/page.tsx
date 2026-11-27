import Nav from "./components/Nav";
import Hero from "./components/Hero";
import FoodRide from "./components/FoodRide";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FoodRide />
        <Work />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
