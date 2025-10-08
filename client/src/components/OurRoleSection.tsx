import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, Network, ClipboardCheck, DollarSign } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Policy & Strategy Alignment",
    description: "Ensuring infrastructure initiatives align with government priorities, regulatory frameworks, and strategic objectives for sustainable regional development."
  },
  {
    icon: Users,
    title: "Indigenous Partnership Facilitation",
    description: "Building meaningful relationships with Indigenous communities through respectful engagement, consultation, and collaborative partnership development."
  },
  {
    icon: Network,
    title: "Contractor & Vendor Network Access",
    description: "Connecting projects with qualified engineering firms, contractors, and specialized vendors with proven Ring of Fire experience."
  },
  {
    icon: ClipboardCheck,
    title: "Feasibility & Environmental Coordination",
    description: "Managing environmental assessments, feasibility studies, and regulatory compliance to ensure projects meet all requirements."
  },
  {
    icon: DollarSign,
    title: "Funding & Grant Advisory",
    description: "Identifying funding opportunities, navigating government programs, and securing financial support for infrastructure development."
  }
];

export default function OurRoleSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Role
          </h2>
          <p className="text-xl font-serif text-muted-foreground max-w-3xl mx-auto">
            ROFIC provides comprehensive coordination and advisory services to facilitate 
            successful infrastructure development in the Ring of Fire region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-t-2 border-t-ring" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base font-serif">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
