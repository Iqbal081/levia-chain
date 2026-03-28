import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LiveStats from './components/LiveStats';
import Hero from './sections/Hero';
import Technology from './sections/Technology';
import Ecosystem from './sections/Ecosystem';
import Developers from './sections/Developers';
import Community from './sections/Community';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LiveStats />
        <Technology />
        <Ecosystem />
        <Developers />
        <Community />
      </main>
      <Footer />
    </>
  );
}
