import { About, Contact, Experience, Hero, Feedbacks, Navbar, Tech, Works, Approach } from "./components";
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {
  return (
    <div className="bg-[#0B0B13]">
      <Navbar />
      <main>
        <ErrorBoundary><Hero /></ErrorBoundary>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Approach />
        <Feedbacks />
        <Contact />
      </main>
    </div>
  );
};

export default App;
