import aboutImage from "@assets/stock_images/professional_boardro_5cb13433.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              About ROFIC
            </h2>
            <div className="space-y-4 text-lg font-serif text-muted-foreground">
              <p>
                Ring of Fire Infrastructure Consultants operates as a strategic facilitator 
                and consultant—not a construction company. We focus on advisory, coordination, 
                and project readiness for critical mineral infrastructure in Northern Ontario.
              </p>
              <p>
                Our role is to bridge the gap between policy makers, funding agencies, 
                Indigenous communities, and technical experts. We ensure that infrastructure 
                projects move forward with proper alignment, partnership, and strategic planning.
              </p>
              <p>
                ROFIC brings together the stakeholders needed to transform vision into 
                actionable progress, helping navigate the complex landscape of government 
                coordination, environmental assessment, and community engagement.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src={aboutImage} 
              alt="Professional team meeting for infrastructure planning"
              className="rounded-md w-full h-auto"
              data-testid="img-about"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
