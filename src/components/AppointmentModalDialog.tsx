import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Send, CheckCircle2, ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { OPD_BOOKING_URL } from "@/lib/constants";

interface AppointmentModalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: "Residential Rehabilitation";
  phoneNumber?: string;
}

export default function AppointmentModalDialog({
  open,
  onOpenChange,
  defaultService,
  phoneNumber = "919331868412",
}: AppointmentModalDialogProps) {
  const [service, setService] = useState<"Residential Rehabilitation" | "">(
    defaultService ?? ""
  );
  const [addictionType, setAddictionType] = useState("");
  const [otherAddiction, setOtherAddiction] = useState("");
  const [history, setHistory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const navigate = useNavigate();
  const cleanWhatsappDigits = phoneNumber.replace(/[^\d]/g, "");

  useEffect(() => {
    if (open && defaultService) {
      setService(defaultService);
    }
  }, [open, defaultService]);

  const resetForm = () => {
    setService(defaultService ?? "");
    setAddictionType("");
    setOtherAddiction("");
    setHistory("");
    setSubmitted(false);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(resetForm, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const type = addictionType === "Others" ? otherAddiction : addictionType;
    const message = `Hello, I am looking for Residential Rehabilitation services.\n\nType of addiction: ${type}\nPrevious rehabilitation history: ${history}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${cleanWhatsappDigits}?text=${encodedMessage}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        onOpenChange(isOpen);
        if (!isOpen) setTimeout(resetForm, 300);
      }}
    >
      <DialogContent className="sm:max-w-md w-[95vw] max-h-[90vh] overflow-y-auto rounded-2xl p-4 sm:p-6 bg-card text-card-foreground">
        <DialogHeader className="relative flex items-center justify-center min-h-[2.25rem]">
          {service && !submitted && (
            <button
              type="button"
              onClick={() => setService("")}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 hover:bg-muted/50 rounded-full transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <DialogTitle className="text-xl sm:text-2xl font-display text-center px-9 mb-1 sm:mb-2 text-foreground">
            Book Appointment
          </DialogTitle>
          <DialogDescription className="sr-only">
            Select Residential Rehabilitation, OPD consultation, or specify a preferred date and time.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
            <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" />
            <h3 className="text-xl font-medium text-foreground">Thank You!</h3>
            <p className="text-muted-foreground">Our Team will Contact You shortly</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {!service ? (
              <div className="space-y-4 animate-in slide-in-from-left-4 fade-in duration-300">
                <label className="text-sm font-medium text-foreground block mb-2">
                  What service are you looking for?
                </label>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setService("Residential Rehabilitation")}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-border cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all text-left group"
                  >
                    <div>
                      <span className="block text-foreground font-medium">Residential Rehabilitation</span>
                      <span className="block text-xs text-muted-foreground mt-0.5">Open 24/7 (Every Day)</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </button>
                  <a
                    href={OPD_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-border cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all text-left group"
                  >
                    <div>
                      <span className="block text-foreground font-medium">OPD</span>
                      <span className="block text-xs text-muted-foreground mt-0.5">Tue – Sun: 11:00 AM – 8:00 PM • Mon Closed</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>

                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border/50"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-card px-2 text-xs text-muted-foreground uppercase tracking-widest">
                        Or
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate("/contact");
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-medium transition-all duration-300 hover:shadow-glow hover:scale-[1.02]"
                  >
                    <Calendar className="w-5 h-5" />
                    Specify Date &amp; Time
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-foreground">
                      Type of addiction:
                    </label>
                    <div className="space-y-2">
                      {["Drug Addiction", "Alcoholism", "Others"].map((type) => (
                        <label
                          key={type}
                          className="flex items-center space-x-3 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors"
                        >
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
                    <label className="text-sm font-medium text-foreground">
                      Any previous rehabilitation history?
                    </label>
                    <div className="flex gap-4">
                      {["Yes", "No"].map((opt) => (
                        <label
                          key={opt}
                          className="flex-1 flex items-center justify-center space-x-2 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors"
                        >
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

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 sm:px-8 py-3.5 sm:py-4 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none mt-4 sm:mt-6 whitespace-nowrap"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  Submit Details
                </button>
              </div>
            )}
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
