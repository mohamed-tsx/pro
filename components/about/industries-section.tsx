import { Building2, GraduationCap, Heart, Truck, Landmark } from "lucide-react";

export function IndustriesSection() {
  const industries = [
    {
      icon: Building2,
      title: "Fintech & Banking",
      description: "Secure financial solutions and payment systems",
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: GraduationCap,
      title: "Education & E-learning",
      description: "Digital learning platforms and educational tools",
      color: "from-green-600 to-emerald-600",
    },
    {
      icon: Heart,
      title: "Healthcare",
      description: "Patient management and healthcare technology",
      color: "from-red-600 to-pink-600",
    },
    {
      icon: Truck,
      title: "Logistics & Supply Chain",
      description: "Optimization and tracking solutions",
      color: "from-orange-600 to-yellow-600",
    },
    {
      icon: Landmark,
      title: "Public Sector & Development",
      description: "Government and non-profit digital solutions",
      color: "from-purple-600 to-violet-600",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-purple-50 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Who We{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Work With
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We serve startups, enterprises, non-profits, and government
            organizations across diverse sectors, bringing specialized expertise
            to each industry we work with.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-r ${industry.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <industry.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                {industry.title}
              </h3>

              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                {industry.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-12 border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Don't see your industry?{" "}
            <span className="text-blue-600">Let's talk!</span>
          </h3>
          <p className="text-gray-600 mb-6">
            We love taking on new challenges and exploring innovative solutions
            across all sectors.
          </p>
          <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors cursor-pointer">
            <span>Get in Touch</span>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
