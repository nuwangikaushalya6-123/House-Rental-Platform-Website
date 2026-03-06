import properties from "../data/properties"
import PropertyCard from "../components/PropertyCard"

export default function Properties(){

return(

<section className="py-16 px-6 md:px-12 bg-gray-50">

<h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
Available Rental Properties
</h1>

<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

{properties.map((property)=>(
<PropertyCard
key={property.id}
property={property}
/>
))}

</div>

</section>

)

}