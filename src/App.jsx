import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import useScrollReveal from "./hooks/useScrollReveal";

function App() {
  useScrollReveal(); 

  return (
    <>
      <Navbar />
      <main className="page">
        <Home />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}

export default App;
