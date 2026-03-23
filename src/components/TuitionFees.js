export default function TuitionFees() {
  const fees = [
    { level: "Early Years (K1 - K3)", tuition: "$12,500", admin: "$1,200", total: "$13,700" },
    { level: "Primary School (G1 - G5)", tuition: "$15,800", admin: "$1,200", total: "$17,000" },
    { level: "Middle School (G6 - G8)", tuition: "$18,200", admin: "$1,500", total: "$19,700" },
    { level: "High School (G9 - G12)", tuition: "$22,400", admin: "$1,500", total: "$23,900" },
  ];

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-3xl font-black text-school-purple mb-2">Tuition & Fees</h2>
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Academic Year 2024 - 2025</p>
        </div>
        
        {/* Annual/Termly Toggle */}
        <div className="bg-gray-100 p-1.5 rounded-xl flex gap-1">
          <button className="bg-school-purple text-white px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest">Annual</button>
          <button className="text-gray-400 px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:text-school-purple">Termly</button>
        </div>
      </div>

      <div className="overflow-x-auto border border-gray-100 rounded-[2.5rem] shadow-sm">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-[10px] uppercase tracking-widest text-school-purple font-black">
              <th className="px-10 py-6">Grade Level</th>
              <th className="px-10 py-6">Tuition Fee</th>
              <th className="px-10 py-6">Admin Fee</th>
              <th className="px-10 py-6 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {fees.map((row, i) => (
              <tr key={i} className="text-sm text-gray-600 font-medium hover:bg-gray-50 transition-colors">
                <td className="px-10 py-8 font-black text-school-purple">{row.level}</td>
                <td className="px-10 py-8 text-gray-400">{row.tuition}</td>
                <td className="px-10 py-8 text-gray-400">{row.admin}</td>
                <td className="px-10 py-8 text-right font-black text-school-purple">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-8 text-center text-[10px] text-gray-400 italic">
        * All fees are in USD and exclusive of 10% VAT. Uniforms and extra-curricular materials are billed separately.
      </p>
    </section>
  );
}