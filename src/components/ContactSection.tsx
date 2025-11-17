import { Card, CardContent } from "@/components/ui/card";

const ContactSection = () => {
  const stats = [
    {
      number: "10M+",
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
    <section className="py-8 md:py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
            Trusted by Healthcare Providers Nationwide
          </h2>
          <p className="text-base md:text-xl text-blue-100 max-w-2xl mx-auto px-4">
            Leading the industry in diagnostic excellence and patient care
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="bg-white/10 border-white/20 backdrop-blur-sm text-center hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-4 md:p-6">
                <div className="text-2xl md:text-4xl lg:text-5xl font-bold mb-1 md:mb-2 text-white">
                  {stat.number}
                </div>
                <div className="text-sm md:text-lg font-semibold mb-0.5 md:mb-1 text-white">
                  {stat.label}
                </div>
                <div className="text-xs md:text-sm text-blue-100">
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