export default function Services() {
  const services = [
    {
      title: "General Checkup",
      description: "Routine health examinations for all ages."
    },
    {
      title: "Dental Care",
      description: "Complete oral health and dental treatment."
    },
    {
      title: "Cardiology",
      description: "Heart care with experienced specialists."
    },
    {
      title: "Pediatrics",
      description: "Quality healthcare for children."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center text-blue-700">
          Our Services
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-10">
          We provide quality healthcare services for every patient.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
            >

              <div className="text-4xl mb-4">
                🏥
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {service.title}
              </h3>

              <p className="text-gray-600">
                {service.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}