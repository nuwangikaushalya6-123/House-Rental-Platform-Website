import { Link } from "react-router-dom"

export default function PropertyCard({property}){

return(

<div className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden">

<img
src={property.image}
alt={property.title}
className="w-full h-52 object-cover"
/>

<div className="p-4">

<h2 className="text-lg font-semibold mb-1">
{property.title}
</h2>

<p className="text-gray-500 text-sm">
📍 {property.location}
</p>

<p className="text-blue-600 font-bold mt-1">
{property.price}
</p>

<p className="text-gray-600 text-sm mt-2">
{property.description}
</p>

<Link to={`/property/${property.id}`}>
<button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
View Details
</button>
</Link>

</div>

</div>

)

}