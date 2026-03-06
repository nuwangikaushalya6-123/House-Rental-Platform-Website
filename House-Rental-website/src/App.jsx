import {BrowserRouter,Routes,Route} from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
//import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Properties from "./pages/Properties"
import Features from "./components/Features"
import Gallery from "./components/Gallery"
import ContactSection from "./pages/ContactSection"
//import Properties from "./pages/Properties"
//import PropertyDetails from "./pages/PropertyDetails"
//import About from "./pages/About"

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/about" element={<About/>}/>
<Route path="/properties" element={<Properties/>} />
<Route path="/Features" element={<Features/>} />
<Route path="/Gallery" element={<Gallery/>}/>
<Route path="/ContactSection" element={<ContactSection/>}/>

</Routes>


<Footer/>

</BrowserRouter>

)

}

export default App