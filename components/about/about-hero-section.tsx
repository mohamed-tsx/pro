import { Sparkles, Code, Users, Zap } from "lucide-react";

export function AboutHeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-24 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-4 h-4 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-40 right-40 w-3 h-3 bg-white rounded-full opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-20 w-5 h-5 bg-white rounded-full opacity-50 animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-60 w-4 h-4 bg-white rounded-full opacity-30 animate-pulse delay-1500"></div>
        <div className="absolute top-1/2 left-10 w-3 h-3 bg-white rounded-full opacity-60 animate-pulse delay-700"></div>
        <div className="absolute top-60 right-10 w-6 h-6 bg-white rounded-full opacity-20 animate-pulse delay-300"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-medium">About DEVLINK</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Empowering the{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Future
              </span>{" "}
              Through Smart Technology
            </h1>

            <p className="text-xl text-blue-100 leading-relaxed">
              At DEVLINK, we believe technology isn't just about code — it's
              about creating smarter ways to solve real-world challenges. Since
              our founding, we've helped businesses of all sizes unlock their
              potential with powerful digital solutions that are scalable,
              secure, and designed for impact.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  50+
                </div>
                <div className="text-blue-200 text-sm">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  10+
                </div>
                <div className="text-blue-200 text-sm">Industries Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  100%
                </div>
                <div className="text-blue-200 text-sm">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Visual Elements */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Central Circle */}
              <div className="w-80 h-80 bg-gradient-to-br from-white/10 to-white/5 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm">
                <div className="w-60 h-60 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-40 h-40 bg-gradient-to-br from-white/20 to-white/10 rounded-full border border-white/20 flex items-center justify-center">
                    <Code className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="absolute top-1/2 -right-8 transform -translate-y-1/2">
                <div className="w-14 h-14 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                  <Users className="w-7 h-7 text-white" />
                </div>
              </div>

              <div className="absolute -bottom-8 left-1/4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-2xl animate-bounce delay-500">
                  <Zap className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="absolute top-1/4 -left-8">
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full flex items-center justify-center shadow-2xl animate-pulse delay-1000">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
