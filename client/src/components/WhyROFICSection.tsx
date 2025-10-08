import { Shield, Target, Users2, Award } from "lucide-react";

export default function WhyROFICSection() {
  const reasons = [
    {
      icon: Shield,
      title: "Credibility",
      description: "Established track record working with government agencies and major stakeholders in Northern Ontario infrastructure development."
    },
    {
      icon: Target,
      title: "Neutrality",
      description: "As an independent consultant, we provide unbiased coordination focused solely on project success and stakeholder alignment."
    },
    {
      icon: Users2,
      title: "Government Collaboration",
      description: "Deep understanding of government processes, funding mechanisms, and regulatory requirements for infrastructure projects."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "We act as the link between policy and execution—ensuring funding, partnerships, and technical expertise align for measurable results."
    }
  ];

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Why ROFIC
          </h2>
          <p className="text-xl font-serif text-primary-foreground/90 max-w-3xl mx-auto">
            We act as the link between policy and execution—ensuring that funding, 
            partnerships, and technical expertise align for measurable results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div 
                key={index}
                className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-md border border-primary-foreground/20"
                data-testid={`reason-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-ring rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                    <p className="font-serif text-primary-foreground/90">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
