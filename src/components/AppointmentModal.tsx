import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Send, CheckCircle2 } from "lucide-react";

export function AppointmentModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<"Residential Rehabilitation" | "OPD" | "">("");
  const [addictionType, setAddictionType] = useState("");
  const [otherAddiction, setOtherAddiction] = useState("");
  const [history, setHistory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    let message = "";
    if (service === "Residential Rehabilitation") {
      const type = addictionType === "Others" ? otherAddiction : addictionType;
      message = `Hello, I am looking for Residential Rehabilitation services.\n\nType of addiction: ${type}\nPrevious rehabilitation history: ${history}`;
    } else if (service === "OPD") {
      message = `Hello, I am looking for OPD services.\n\nI need further assistance as mentioned on the website.`;
    }
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919331868412?text=${encodedMessage}`, "_blank");
  };

  const resetForm = () => {
    setService("");
    setAddictionType("");
    setOtherAddiction("");
    setHistory("");
    setSubmitted(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      setOpen(isOpen);
      if (!isOpen) setTimeout(resetForm, 300);
    }}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md w-[95vw] max-h-[90vh] overflow-y-auto rounded-2xl p-6 bg-card text-card-foreground">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display text-center mb-4 text-foreground">
            Book an Appointment
          </DialogTitle>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
            <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" />
            <h3 className="text-xl font-medium text-foreground">Thank You!</h3>
            <p className="text-muted-foreground">Our Team will Contact You shortly</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">1. What service are you looking for?</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                  <input
                    type="radio"
                    name="service"
                    value="Residential Rehabilitation"
                    checked={service === "Residential Rehabilitation"}
                    onChange={(e) => setService(e.target.value as any)}
                    className="w-4 h-4 text-primary focus:ring-primary accent-primary"
                    required
                  />
                  <span className="text-foreground">Residential Rehabilitation</span>
                </label>
                <label className="flex items-center space-x-3 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                  <input
                    type="radio"
                    name="service"
                    value="OPD"
                    checked={service === "OPD"}
                    onChange={(e) => setService(e.target.value as any)}
                    className="w-4 h-4 text-primary focus:ring-primary accent-primary"
                    required
                  />
                  <span className="text-foreground">OPD</span>
                </label>
              </div>
            </div>

            {service === "Residential Rehabilitation" && (
              <div className="space-y-6 animate-in slide-in-from-top-4 fade-in duration-300">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground">Type of addiction:</label>
                  <div className="space-y-2">
                    {["Drug Addiction", "Alcoholism", "Others"].map((type) => (
                      <label key={type} className="flex items-center space-x-3 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                        <input
                          type="radio"
                          name="addictionType"
                          value={type}
                          checked={addictionType === type}
                          onChange={(e) => {
                            setAddictionType(e.target.value);
                            if (e.target.value !== "Others") setOtherAddiction("");
                          }}
                          className="w-4 h-4 text-primary focus:ring-primary accent-primary"
                          required
                        />
                        <span className="text-foreground">{type}</span>
                      </label>
                    ))}
                  </div>
                  {addictionType === "Others" && (
                    <input
                      type="text"
                      placeholder="Please specify..."
                      value={otherAddiction}
                      onChange={(e) => setOtherAddiction(e.target.value)}
                      className="w-full p-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all mt-2"
                      required
                    />
                  )}
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground">Any previous rehabilitation history?</label>
                  <div className="flex gap-4">
                    {["Yes", "No"].map((opt) => (
                      <label key={opt} className="flex-1 flex items-center justify-center space-x-2 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                        <input
                          type="radio"
                          name="history"
                          value={opt}
                          checked={history === opt}
                          onChange={(e) => setHistory(e.target.value)}
                          className="w-4 h-4 text-primary focus:ring-primary accent-primary"
                          required
                        />
                        <span className="text-foreground">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {service === "OPD" && (
              <div className="p-4 bg-muted/30 rounded-xl border border-primary/10 text-sm leading-relaxed text-foreground animate-in slide-in-from-top-4 fade-in duration-300">
                Please visit our <a href="/" className="text-primary font-medium hover:underline">website</a>, send us a WhatsApp message (<a href="https://wa.me/919331868412" target="_blank" rel="noopener noreferrer" className="font-medium hover:underline text-primary">9331868412</a>), or call us (<a href="tel:919331868412" className="font-medium hover:underline text-primary">9331868412</a>) for further assistance.
              </div>
            )}

            <button
              type="submit"
              disabled={!service}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-medium transition-all duration-300 hover:shadow-glow hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              <Send className="w-5 h-5" />
              Submit Details
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
