import { Target, Eye, ArrowRight } from "lucide-react";

export function MissionVisionSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Mission */}
          <div className="group">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-12 h-full border border-blue-100 hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Our Mission
                  </h2>
                  <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mt-2"></div>
                </div>
              </div>

              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                To deliver intelligent, tailor-made technology that empowers
                organizations to innovate, grow, and lead in their industries.
              </p>

              <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors">
                <span>Learn about our approach</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="group">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12 h-full border border-purple-100 hover:border-purple-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Our Vision
                  </h2>
                  <div className="w-12 h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mt-2"></div>
                </div>
              </div>

              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                To be the leading technology partner for forward-thinking
                companies, known for transforming complexity into simplicity
                through cutting-edge digital solutions.
              </p>

              <div className="flex items-center text-purple-600 font-semibold group-hover:text-purple-700 transition-colors">
                <span>Explore our vision</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
