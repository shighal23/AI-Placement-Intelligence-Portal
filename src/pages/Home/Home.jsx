import Navbar from "../../components/navbar/Navbar";
import Hero from "../../components/hero/Hero";
import Features from "../../components/features/Features";
import Companies from "../../components/companies/Companies";
import Footer from "../../components/footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Companies />
      <Footer />
    </>
  );
}

export default Home;