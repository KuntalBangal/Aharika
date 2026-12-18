import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Menus from "./components/Menus.jsx";

export default function App() {
  return (
    <>
      <div className="hero-band">
        <div className="container">
          <Header />
          <Hero />
        </div>
      </div>
      <Menus />
    </>
  );
}
