import React, { createContext, useContext, useState } from 'react';

export type HeartbeatStatus = 'idle' | 'ok' | 'error';

interface HeartbeatStatusContextValue {
  status: HeartbeatStatus;
  setStatus: (s: HeartbeatStatus) => void;
}

const HeartbeatStatusContext = createContext<HeartbeatStatusContextValue | undefined>(undefined);

export function HeartbeatStatusProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<HeartbeatStatus>('idle');

  return (
    <HeartbeatStatusContext.Provider value={{ status, setStatus }}>
      {children}
    </HeartbeatStatusContext.Provider>
  );
}

export function useHeartbeatStatus(): { status: HeartbeatStatus; setStatus: (s: HeartbeatStatus) => void } {
  const context = useContext(HeartbeatStatusContext);
  if (context === undefined) {
    throw new Error('useHeartbeatStatus must be used within a HeartbeatStatusProvider');
  }
  return context;
}
