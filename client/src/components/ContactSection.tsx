import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    organization: "",
    projectType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: "Inquiry Submitted",
      description: "Thank you for your interest. We'll be in touch shortly.",
    });
    setFormData({ organization: "", projectType: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Start a Conversation
            </h2>
            <p className="text-xl font-serif text-muted-foreground">
              Interested in partnering with ROFIC? Let us know how we can support 
              your Ring of Fire infrastructure initiative.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="organization">Organization</Label>
              <Input
                id="organization"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                placeholder="Your organization name"
                required
                data-testid="input-organization"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type</Label>
              <Select
                value={formData.projectType}
                onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                required
              >
                <SelectTrigger id="projectType" data-testid="select-project-type">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="infrastructure">Infrastructure Development</SelectItem>
                  <SelectItem value="indigenous">Indigenous Partnership</SelectItem>
                  <SelectItem value="environmental">Environmental Assessment</SelectItem>
                  <SelectItem value="funding">Funding & Grants</SelectItem>
                  <SelectItem value="policy">Policy & Strategy</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your project and how ROFIC can help..."
                rows={6}
                required
                data-testid="input-message"
              />
            </div>

            <Button type="submit" size="lg" className="w-full" data-testid="button-submit-inquiry">
              Submit Inquiry
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
