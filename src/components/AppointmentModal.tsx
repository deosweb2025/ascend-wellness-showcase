import React, { lazy, Suspense, useState } from "react";

const AppointmentModalDialog = lazy(() => import("./AppointmentModalDialog"));

export function AppointmentModal({ children }: { children: React.ReactNode }) {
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
          <AppointmentModalDialog open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  );
}
