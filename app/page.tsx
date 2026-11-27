import Nav from "./components/Nav";
import Hero from "./components/Hero";
import FoodRide from "./components/FoodRide";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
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
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
