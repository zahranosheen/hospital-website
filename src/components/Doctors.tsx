export default function Doctors() {
  const doctors = ["Dr. Ahmed", "Dr. Zara", "Dr. Ali"];

  return (
    <div className="py-10 text-center">
      <h2 className="text-2xl font-bold mb-6">Our Doctors</h2>

      <div className="flex justify-center gap-4">
        {doctors.map((doc) => (
          <div key={doc} className="bg-blue-300 p-4 rounded">
            {doc}
          </div>
        ))}
      </div>
    </div>
  );
}