"use client";

import { Button } from "@/components/ui/button";
import {
  GeniProvider,
  useGeni,
} from "./_components/geni-provider";

function RelationsMapContent() {
  const { isReady, error, connect } = useGeni();

  return (
    <main className="flex min-h-screen items-center justify-center">
      {error ? (
        <p className="text-destructive">{error}</p>
      ) : isReady ? (
        <p>Geni SDK connected.</p>
      ) : (
        <p>Loading Geni SDK...</p>
      )}

      <Button type="button" onClick={connect} disabled={!isReady}>
        Connect Geni
      </Button>
    </main>
  );
}

export default function RelationsMapPage() {
  return (
    <GeniProvider>
      <RelationsMapContent />
    </GeniProvider>
  );
}