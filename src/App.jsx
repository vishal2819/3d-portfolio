import { BrowserRouter } from "react-router-dom";
import { About, Contact, Experience, Hero, Feedbacks, Navbar, Tech, Works, StarsCanvas } from "./components";
import ErrorBoundary from "./components/ErrorBoundary";
import { Suspense, lazy } from "react";

const App = () => {
  return (
   <BrowserRouter>
    <div className="relative z-0 bg-primary">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <Feedbacks />
      <div className="relative z-0">
        <Contact />
        <ErrorBoundary>
          <Suspense fallback={<div className="h-screen bg-primary" />}>
            <StarsCanvas />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
   </BrowserRouter>
  )
}

export default App;

