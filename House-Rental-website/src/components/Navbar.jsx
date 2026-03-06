import { Link } from "react-router-dom"
import { useState } from "react"

export default function Navbar() {

const [menuOpen,setMenuOpen] = useState(false)

return (

<nav className="bg-white shadow">

<div className="flex justify-between items-center px-6 py-4">

{/* Logo */}
<h1 className="text-2xl font-bold text-blue-600">
DreamHome
</h1>

{/* Desktop Menu */}
<div className="hidden md:flex gap-6 text-gray-700 font-medium">

<Link  className="text-hover-bg:blue-600"to="/">Home</Link>
<Link to="/properties">Properties</Link>
<Link to="/about">About</Link>
<Link to="/Features">Features</Link>
<Link to="/Gallery">Gallery</Link>
<Link to="/ContactSection">Contact</Link>

</div>

{/* Mobile Button */}
<button
className="md:hidden text-2xl"
onClick={()=>setMenuOpen(!menuOpen)}
>
☰
</button>

</div>

{/* Mobile Menu */}
{menuOpen && (

<div className="md:hidden flex flex-col gap-4 px-6 pb-4 text-gray-700 font-medium">

<Link to="/">Home</Link>
<Link to="/properties">Properties</Link>
<Link to="/about">About</Link>
<Link to="/Features">Features</Link>
<Link to="/Gallery">Gallery</Link>
<Link to="/ContactSection">Contact</Link>
</div>

)}

</nav>

)

}