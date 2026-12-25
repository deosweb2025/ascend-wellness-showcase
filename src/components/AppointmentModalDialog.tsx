import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Send, CheckCircle2, ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AppointmentModalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: "Residential Rehabilitation" | "OPD";
  phoneNumber?: string;
}

const OPD_CONCERNS = [
  "Psychiatric Evaluation & Medication Management",
  "Clinical Psychology & Psychometric Assessment",
  "Stress, Anxiety & Depression Counselling",
  "Marital & Family Counselling",
  "Adolescent & Youth Behavioural Concerns",
  "Outpatient De-Addiction & Relapse Prevention",
];

const formatIndianPhone = (digits: string) => {
  const clean = digits.replace(/[^\d]/g, "");
  const local = clean.length > 10 ? clean.slice(-10) : clean;
  return local.length === 10
    ? `+91 ${local.slice(0, 5)} ${local.slice(5)}`
    : `+91 ${local}`;
};

export default function AppointmentModalDialog({
  open,
  onOpenChange,
  defaultService,
  phoneNumber = "919331868412",
}: AppointmentModalDialogProps) {
  const [service, setService] = useState<"Residential Rehabilitation" | "OPD" | "">(
    defaultService ?? ""
  );
  const [addictionType, setAddictionType] = useState("");
  const [otherAddiction, setOtherAddiction] = useState("");
  const [history, setHistory] = useState("");
  const [opdConcern, setOpdConcern] = useState("");
  const [opdPreferredDay, setOpdPreferredDay] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const navigate = useNavigate();
  const cleanWhatsappDigits = phoneNumber.replace(/[^\d]/g, "");
  const formattedPhone = formatIndianPhone(cleanWhatsappDigits);

  useEffect(() => {
    if (open && defaultService) {
      setService(defaultService);
    }
  }, [open, defaultService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    let message = "";
    if (service === "Residential Rehabilitation") {
      const type = addictionType === "Others" ? otherAddiction : addictionType;
      message = `Hello, I am looking for Residential Rehabilitation services.\n\nType of addiction: ${type}\nPrevious rehabilitation history: ${history}`;
    } else if (service === "OPD") {
      const details = [
        opdConcern ? `Consultation focus: ${opdConcern}` : null,
        opdPreferredDay ? `Preferred day/time: ${opdPreferredDay}` : null,
      ]
        .filter(Boolean)
        .join("\n");
      message = details
        ? `Hello, I would like to book a Psychological & Psychiatric OPD consultation.\n\n${details}`
        : `Hello, I am looking for Psychological & Psychiatric OPD consultation services.\n\nPlease share available appointment slots.`;
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${cleanWhatsappDigits}?text=${encodedMessage}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const resetForm = () => {
    setService(defaultService ?? "");
    setAddictionType("");
    setOtherAddiction("");
    setHistory("");
    setOpdConcern("");
    setOpdPreferredDay("");
    setSubmitted(false);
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
            {service === "OPD" ? "Book OPD Consultation" : "Book Appointment"}
          </DialogTitle>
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
                  <button
                    type="button"
                    onClick={() => setService("OPD")}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-border cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all text-left group"
                  >
                    <div>
                      <span className="block text-foreground font-medium">OPD</span>
                      <span className="block text-xs text-muted-foreground mt-0.5">Tue – Sun: 11:00 AM – 8:00 PM • Mon Closed</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </button>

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
                      onOpenChange(false);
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
                {service === "Residential Rehabilitation" && (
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
                )}

                {service === "OPD" && (
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/30 rounded-xl border border-primary/15 text-sm leading-relaxed text-foreground space-y-1.5">
                      <p className="font-medium text-primary">
                        OPD Hours: Tuesday – Sunday, 11:00 AM – 8:00 PM (Closed on Mondays)
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Salt Lake Sector 3, Kolkata • Call{" "}
                        <a
                          href={`tel:+${cleanWhatsappDigits}`}
                          className="font-medium hover:underline text-primary whitespace-nowrap"
                        >
                          {formattedPhone}
                        </a>{" "}
                        or request your OPD slot via WhatsApp below.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="opd-concern"
                        className="text-sm font-medium text-foreground block"
                      >
                        Consultation Focus (Optional)
                      </label>
                      <select
                        id="opd-concern"
                        value={opdConcern}
                        onChange={(e) => setOpdConcern(e.target.value)}
                        className="w-full p-3 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      >
                        <option value="">General OPD Enquiry</option>
                        {OPD_CONCERNS.map((concern) => (
                          <option key={concern} value={concern}>
                            {concern}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="opd-preferred-day"
                        className="text-sm font-medium text-foreground block"
                      >
                        Preferred Day / Time Window (Optional)
                      </label>
                      <input
                        id="opd-preferred-day"
                        type="text"
                        placeholder="e.g. Saturday at 4:00 PM"
                        value={opdPreferredDay}
                        onChange={(e) => setOpdPreferredDay(e.target.value)}
                        className="w-full p-3 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 sm:px-8 py-3.5 sm:py-4 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none mt-4 sm:mt-6 whitespace-nowrap"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  {service === "OPD" ? "Book OPD via WhatsApp" : "Submit Details"}
                </button>
              </div>
            )}
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
