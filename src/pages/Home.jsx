import "../assets/styles/home.css";
import Hero from "../components/home/Hero";
import AboutSummary from "../components/home/AboutSummary";
import ServicesPreview from "../components/home/ServicesPreview";
import OurSpecialists from "../components/home/OurSpecialists";
import AgreementsPreview from "../components/home/AgreementsPreview";
import SeccionNovedades from "../components/home/SeccionNovedades";
import LocationIntro from "../components/location/LocationIntro";

function Home() {
  return (
    <main className="home-page">
      <Hero />
      <ServicesPreview />
      <AboutSummary />
      <OurSpecialists />
      <LocationIntro />
      <SeccionNovedades />    
      <AgreementsPreview />
      
    </main>
  );
}

export default Home;