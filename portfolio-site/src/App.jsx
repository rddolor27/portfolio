import Navigationbar from './components/Navigationbar.jsx';
import Backdrop from './components/Backdrop.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import data from './data/projectData.js';

import { AppStateProvider } from './providers/AppStateProvider.jsx';

function App() {
  return (
    <AppStateProvider>
      <div className="relative">
        <Backdrop />
        <div className="relative z-[1]">
          <Navigationbar />
          <div className="sm:mx-auto sm:max-w-screen-xl sm:px-12 sm:pb-24">
            <About />
            <Experience />
            <Skills />
            <Projects project={data} />
            <Contact />
          </div>
        </div>
      </div>
    </AppStateProvider>
  );
}

export default App;
