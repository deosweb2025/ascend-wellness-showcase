import React, { lazy, Suspense, useState } from "react";

const AppointmentModalDialog = lazy(() => import("./AppointmentModalDialog"));

interface AppointmentModalProps {
  children: React.ReactNode;
  defaultService?: "Residential Rehabilitation" | "OPD";
  phoneNumber?: string;
}

export function AppointmentModal({
  children,
  defaultService,
  phoneNumber,
}: AppointmentModalProps) {
  const [hasOpened, setHasOpened] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <span
        className="contents"
        onClick={() => {
          setHasOpened(true);
          setOpen(true);
        }}
      >
        {children}
      </span>
      {hasOpened && (
        <Suspense fallback={null}>
          <AppointmentModalDialog
            open={open}
            onOpenChange={setOpen}
            defaultService={defaultService}
            phoneNumber={phoneNumber}
          />
        </Suspense>
      )}
    </>
  );
}
