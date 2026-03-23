export default function CTASection() {
  return (
    <section className="py-24 bg-school-dark text-white text-center px-6">
      <h2 className="text-4xl font-black mb-6">Join Our Thriving Community</h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        We are currently accepting applications for the upcoming academic session. Give your child the gift of a world-class education.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-school-red px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-red-600/20">
          Apply for Admission
        </button>
        <button className="border border-white/20 px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-school-dark transition-all">
          Schedule a Tour
        </button>
      </div>
    </section>
  );
}