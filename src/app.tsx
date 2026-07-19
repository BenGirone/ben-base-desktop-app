import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function App() {
  const [version, setVersion] = useState("");

  useEffect(() => {
    window.electronAPI.app
      .getVersion()
      .then(setVersion)
      .catch((error) => {
        console.error("Failed to get the app version:", error);
      });
  }, []);

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <section className="flex max-w-md flex-col items-center gap-4 text-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Ben Base Desktop App
          </h1>
          <p className="text-muted-foreground">
            Electron, React, TypeScript, Tailwind CSS, and shadcn/ui.
          </p>
        </div>
        <Button>Button</Button>
        {version && (
          <p className="text-muted-foreground text-xs">Version {version}</p>
        )}
      </section>
    </main>
  );
}
