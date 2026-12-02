import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

const Shrey = lazy(() => import("./pages/Shrey"));
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Music = lazy(() => import("./pages/Music"));
const Contact = lazy(() => import("./pages/Contact"));

export default function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shrey" element={<Shrey />} />
          <Route path="/about" element={<Shrey><About /></Shrey>} />
          <Route path="/projects" element={<Shrey><Projects /></Shrey>} />
          <Route path="/music" element={<Shrey><Music /></Shrey>} />
          <Route path="/contact" element={<Shrey><Contact /></Shrey>} />
        </Routes>
      </Suspense>
    </Router>
  );
}
