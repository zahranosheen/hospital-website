export default function Services() {
  const services = ["Emergency", "Cardiology", "Dental", "Neurology"];

  return (
    <div className="py-10 text-center">
      <h2 className="text-2xl font-bold mb-6">Our Services</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6">
        {services.map((service) => (
          <div key={service} className="bg-blue-200 p-4 rounded">
            {service}
          </div>
        ))}
      </div>
    </div>
  );
}