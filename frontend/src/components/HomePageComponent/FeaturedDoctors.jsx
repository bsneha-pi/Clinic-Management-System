export default function FeaturedDoctors() {

const doctors = [

{
name:"Dr. Sarah Johnson",
speciality:"Cardiologist"
},

{
name:"Dr. Michael Lee",
speciality:"Dentist"
},

{
name:"Dr. Emily Brown",
speciality:"Pediatrician"
}

];

return(

<section className="py-16">

<div className="max-w-7xl mx-auto px-6">

<h2 className="text-3xl font-bold text-center text-blue-700">
Featured Doctors
</h2>

<div className="grid md:grid-cols-3 gap-8 mt-10">

{doctors.map((doctor,index)=>(

<div
key={index}
className="bg-white rounded-xl shadow p-6 text-center"
>

<img
src="https://via.placeholder.com/150"
className="w-32 h-32 rounded-full mx-auto mb-4"
/>

<h3 className="text-xl font-semibold">
{doctor.name}
</h3>

<p className="text-gray-500">
{doctor.speciality}
</p>

<button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
View Profile
</button>

</div>

))}

</div>

</div>

</section>

)

}