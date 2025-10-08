import partnerImage from "@assets/stock_images/business_partnership_06553388.jpg";

export default function PartnerNetworkSection() {
  const partnerTypes = [
    "Engineering Firms",
    "Project Managers",
    "Regional Contractors",
    "Environmental Consultants",
    "Indigenous-Owned Businesses",
    "Government Agencies"
  ];

  return (
    <section id="partners" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Partner Network
            </h2>
            <p className="text-xl font-serif text-muted-foreground mb-8">
              ROFIC maintains strong relationships with trusted engineering firms, project 
              managers, and regional contractors—connecting the right people to the right opportunities.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {partnerTypes.map((type, index) => (
                <div 
                  key={index}
                  className="bg-card p-4 rounded-md border border-card-border"
                  data-testid={`partner-type-${index}`}
                >
                  <p className="font-medium text-foreground">{type}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-muted-foreground font-serif">
              Our network ensures projects have access to qualified professionals with 
              Ring of Fire experience and regional expertise.
            </p>
          </div>
          
          <div className="relative">
            <img 
              src={partnerImage} 
              alt="Network of partnerships and collaboration"
              className="rounded-md w-full h-auto"
              data-testid="img-partner-network"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
