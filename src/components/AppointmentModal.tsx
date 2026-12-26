import React, { lazy, Suspense, useEffect, useState } from "react";

const AppointmentModalDialog = lazy(() => import("./AppointmentModalDialog"));

interface AppointmentModalProps {
  children?: React.ReactNode;
  defaultService?: "Residential Rehabilitation";
  phoneNumber?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AppointmentModal({
  children,
  defaultService,
  phoneNumber,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
}: AppointmentModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const [hasOpened, setHasOpened] = useState(open);

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setHasOpened(true);
    if (!isControlled) setInternalOpen(nextOpen);
    controlledOnOpenChange?.(nextOpen);
  };

  return (
    <>
      {children && (
        <span
          className="contents"
          onClick={() => handleOpenChange(true)}
        >
          {children}
        </span>
      )}
      {(hasOpened || open) && (
        <Suspense fallback={null}>
          <AppointmentModalDialog
            open={open}
            onOpenChange={handleOpenChange}
            defaultService={defaultService}
            phoneNumber={phoneNumber}
          />
        </Suspense>
      )}
    </>
  );
}
