import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Ready to Transform Your{" "}
          <span className="text-yellow-400">Business</span>?
        </h2>

        <p className="text-xl text-blue-100 mb-12 leading-relaxed">
          {"Let's"} discuss your technology needs and create a solution that
          drives real results for your organization.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 px-12 py-4 text-lg font-semibold group"
          >
            <Mail className="mr-3 w-5 h-5" />
            Get Started Today
            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 px-12 py-4 text-lg font-semibold bg-transparent"
          >
            <Phone className="mr-3 w-5 h-5" />
            Schedule Consultation
          </Button>
        </div>

        <div className="text-blue-200 text-sm">
          Free initial consultation • Custom solutions • Enterprise support
          available
        </div>
      </div>
    </section>
  );
}
