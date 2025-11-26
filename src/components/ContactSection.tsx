import { Card, CardContent } from "@/components/ui/card";

const ContactSection = () => {
  const stats = [
    {
      number: "10k+",
      label: "Tests Performed",
      description: "Annually across our network"
    },
    {
      number: "99.8%",
      label: "Accuracy Rate",
      description: "Industry-leading precision"
    },
    {
      number: "24-48hrs",
      label: "Average TAT",
      description: "For most routine tests"
    },
    {
      number: "500+",
      label: "Locations",
      description: "Nationwide coverage"
    }
  ];

  return (
    <section className="py-4 md:py-10 lg:py-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
      <div className="container mx-auto px-3 md:px-4">
        <div className="text-center mb-4 md:mb-8 lg:mb-10">
          <h2 className="text-lg md:text-3xl lg:text-4xl font-bold mb-1.5 md:mb-3 lg:mb-4">
            Trusted by Healthcare Providers Nationwide
          </h2>
          <p className="text-xs md:text-lg lg:text-xl text-emerald-50 max-w-2xl mx-auto px-2">
            Leading the industry in diagnostic excellence and patient care
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="bg-white/10 border-white/20 backdrop-blur-sm text-center hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-2.5 md:p-5 lg:p-6">
                <div className="text-lg md:text-3xl lg:text-4xl font-bold mb-0.5 md:mb-1 text-white">
                  {stat.number}
                </div>
                <div className="text-[11px] md:text-base lg:text-lg font-semibold mb-0.5 md:mb-1 text-white">
                  {stat.label}
                </div>
                <div className="text-[9px] md:text-sm text-emerald-50 leading-tight">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default ContactSection;