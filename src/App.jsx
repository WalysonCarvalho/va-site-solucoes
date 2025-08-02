import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Solutions from './components/Solutions';
import AboutUs from './components/AboutUs';
import BankPartners from './components/BankPartners';
import Contact from './components/Contact';
import LocationMap from './components/LocationMap';

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Solutions />
      <AboutUs />
      <BankPartners />
      <Contact />
      <LocationMap />
    </Layout>
  );
}

export default App;