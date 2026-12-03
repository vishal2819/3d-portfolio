import { About, Contact, Experience, Footer, Hero, Feedbacks, Navbar, Tech, Works, Approach } from "./components";

const App = () => {
  return (
    <div className="bg-ink min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Works />
        <Tech />
        <Experience />
        <Approach />
        <Feedbacks />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
