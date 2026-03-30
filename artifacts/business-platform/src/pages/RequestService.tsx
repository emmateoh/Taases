import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SERVICES = [
  "Feasibility Study",
  "Consulting",
  "Business Management",
  "File Management",
  "Other Service"
];

export default function RequestService() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [priority, setPriority] = useState("Standard");

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Service request submitted successfully! (Demo)");
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Request a Service</h1>
          <p className="text-lg text-muted-foreground">Tell us about your project and we'll get back to you with a tailored solution within 24 hours.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-border -z-10 rounded-full" />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-accent -z-10 rounded-full transition-all duration-500"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          />
          
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 transition-colors duration-300 ${
                step >= i ? 'bg-accent border-accent text-black' : 'bg-card border-border text-muted-foreground'
              }`}
            >
              {step > i ? <CheckCircle className="w-5 h-5" /> : i}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-xl shadow-black/20">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* STEP 1: Service Selection */}
            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">1. What service do you need?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SERVICES.map((service) => (
                      <div 
                        key={service}
                        onClick={() => setSelectedService(service)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedService === service 
                            ? 'border-accent bg-accent/5' 
                            : 'border-border bg-background hover:border-accent/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`font-medium ${selectedService === service ? 'text-accent' : 'text-white'}`}>
                            {service}
                          </span>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedService === service ? 'border-accent' : 'border-muted'
                          }`}>
                            {selectedService === service && <div className="w-2.5 h-2.5 rounded-full bg-accent" />}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Project Details & Priority */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">2. Project Details</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Title</label>
                    <Input placeholder="E.g., New Restaurant Feasibility" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea 
                      className="w-full h-32 rounded-md border border-input bg-background/50 px-3 py-2 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                      placeholder="Briefly describe your requirements..."
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Industry</label>
                      <select className="w-full h-10 rounded-md border border-input bg-background/50 px-3 py-2 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <option value="" disabled selected>Select Industry</option>
                        <option>Factories</option>
                        <option>Restaurants</option>
                        <option>E-commerce</option>
                        <option>Tech/Software</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Expected Timeline</label>
                      <select className="w-full h-10 rounded-md border border-input bg-background/50 px-3 py-2 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <option>Less than 1 month</option>
                        <option>1-3 months</option>
                        <option>3-6 months</option>
                        <option>Flexible</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <label className="block text-sm font-medium mb-4">Priority Level</label>
                  <div className="flex gap-4">
                    <label className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all ${priority === 'Standard' ? 'border-accent bg-accent/5' : 'border-border bg-background'}`}>
                      <input type="radio" name="priority" className="hidden" checked={priority === 'Standard'} onChange={() => setPriority('Standard')} />
                      <div className="font-semibold text-white">Standard</div>
                      <div className="text-sm text-muted-foreground mt-1">Normal processing time</div>
                    </label>
                    <label className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all ${priority === 'Urgent' ? 'border-primary bg-primary/10' : 'border-border bg-background'}`}>
                      <input type="radio" name="priority" className="hidden" checked={priority === 'Urgent'} onChange={() => setPriority('Urgent')} />
                      <div className="font-semibold text-primary">Urgent</div>
                      <div className="text-sm text-muted-foreground mt-1">Expedited delivery</div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Contact & Files */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">3. Contact & Files</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name</label>
                    <Input placeholder="Acme Corp" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <Input type="email" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input type="tel" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="pt-4">
                  <label className="block text-sm font-medium mb-2">Upload Reference Files (Optional)</label>
                  <div className="w-full border-2 border-dashed border-border hover:border-accent transition-colors rounded-xl p-8 text-center bg-background/50 cursor-pointer">
                    <UploadCloud className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-white font-medium mb-1">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PDF, DOCX, XLSX up to 10MB</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          <div className="mt-10 flex justify-between pt-6 border-t border-border">
            {step > 1 ? (
              <Button onClick={handleBack} variant="outline">Back</Button>
            ) : (
              <div></div>
            )}
            
            {step < 3 ? (
              <Button onClick={handleNext} variant="primary" disabled={step === 1 && !selectedService}>
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button type="button" variant="outline">Save Draft</Button>
                <Button type="submit" variant="primary">Submit Request</Button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
