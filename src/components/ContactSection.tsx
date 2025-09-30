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
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Healthcare Providers Nationwide
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Leading the industry in diagnostic excellence and patient care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="bg-white/10 border-white/20 text-center">
              <CardContent className="p-6">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-white">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold mb-1 text-primary-foreground">
                  {stat.label}
                </div>
                <div className="text-sm text-primary-foreground/70">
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