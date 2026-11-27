import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Counter from "./components/Counter.jsx";
import {DollarConverter} from "./components/DollarConverter.jsx";
import {Products} from "./components/Products.jsx";
import {Bmi} from "./components/Bmi.jsx";
import {BrowserRouter, Route, Routes} from "react-router";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import NotFound from "./pages/NotFound.jsx";
import {Navbar} from "./components/Navbar.jsx";



function App() {
  // const [count, setCount] = useState(0)

  return (
      <>
         <BrowserRouter>
             <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
         </BrowserRouter>

      </>
  )
}

export default App
