import { Users, Zap, Heart, Shield } from "lucide-react";

export function DifferentiatorsSection() {
  const differentiators = [
    {
      icon: Users,
      title: "User-Focused Design",
      description: "We build for people, not just systems.",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Zap,
      title: "Agile & Adaptive",
      description: "Rapid delivery without compromising quality.",
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      borderColor: "border-yellow-200",
    },
    {
      icon: Heart,
      title: "Collaborative Culture",
      description: "We work as an extension of your team.",
      color: "from-pink-500 to-red-500",
      bgColor: "from-pink-50 to-red-50",
      borderColor: "border-pink-200",
    },
    {
      icon: Shield,
      title: "Security-First Approach",
      description: "Data protection is in our DNA.",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      borderColor: "border-green-200",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            What Makes Us{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Different
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our unique approach combines technical excellence with
            human-centered design to deliver exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentiators.map((item, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br ${item.bgColor} rounded-3xl p-8 border ${item.borderColor} hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 cursor-pointer`}
            >
              <div
                className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                {item.description}
              </p>

              {/* Decorative element */}
              <div
                className={`w-full h-1 bg-gradient-to-r ${item.color} rounded-full mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
