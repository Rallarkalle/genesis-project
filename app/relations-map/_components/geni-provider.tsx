"use client"

import Script from "next/script";
import { createContext, useContext, useState } from "react";


type GeniContextValue = {
    isReady: boolean;
    error: string | null;
    connect: () => void;
}

const GeniContext = createContext<GeniContextValue>({
    isReady: false,
    error: null,
    connect: () => undefined,
});



export function GeniProvider({ children }: Readonly<{ children: React.ReactNode }>) {
const [isReady, setIsReady] = useState(false);
const [error, setError] = useState<string | null>(null);

function connect() {
  if (!isReady) {
    setError("The Geni SDK is still loading.");
    return;
  }

  setError(null);

  window.Geni.connect((response) => {
    if (response?.status !== "authorized") {
      setError(response?.error?.message ?? "Geni authorization was not completed.");
      return;
    }

    console.log("Geni authorization succeeded.");
  });
}

function initializeGeni() {
    const appId = process.env.NEXT_PUBLIC_GENI_APP_ID;

    if (!appId) {
        setError("NEXT_PUBLIC_GENI_APP_ID is missing.")
        return;
    }

    try {
        window.Geni.init({ app_id: appId });
        setIsReady(true);
    } catch {
        setError("Could not initialize the Geni SDK.")
    }
}

return (
    <GeniContext.Provider value={{ isReady, error, connect }}>
        <Script 
            src="https://www.geni.com/jsdk.js"
            strategy="afterInteractive"
            onLoad={initializeGeni}
            onError={() => setError("Could not load the Geni SDK.")}
        />
        {children}
    </GeniContext.Provider>
)
}

export function useGeni() {
    return useContext(GeniContext);
}