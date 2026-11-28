import { Route, Routes } from 'react-router';
import FolioLayout from './components/layout/FolioLayout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Experience from './pages/Experience.jsx';
import Projects from './pages/Projects.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Library from './pages/Library.jsx';
import Beyond from './pages/Beyond.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

/* Route paths mirror src/data/pages.js, which the pre-renderer reads. */
export default function App() {
  return (
    <Routes>
      <Route element={<FolioLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:projectId" element={<CaseStudy />} />
        <Route path="beyond" element={<Beyond />} />
        <Route path="beyond/library" element={<Library />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
