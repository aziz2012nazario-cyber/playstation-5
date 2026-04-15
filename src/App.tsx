import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Consoles from './components/Consoles';
import Games from './components/Games';
import Pricing from './components/Pricing';
import Rooms from './components/Rooms';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Admin from './components/Admin';
import Bar from './components/Bar';

const Home = () => (
  <div className="flex flex-col gap-0">
    <Hero />
    <Consoles />
    <Games />
    <Pricing />
    <Rooms />
    <Bar />
    <Gallery />
    <Contact />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="admin" element={<Admin />} />
        </Route>
      </Routes>
      <Chatbot />
    </Router>
  );
}

export default App;
