import { useMemo, type ReactNode } from "react";
import { OsdkProvider } from "@osdk/react";
import { createItonamiOsdkBundle } from "../lib/itonami-osdk-client";
import { ItonamiApp } from "./ItonamiApp";

export function OsdkThemeProvider({ children }: { children: ReactNode }) {
  return (
    <div data-osdk-theme="dark" className="osdk-theme-root">
      {children}
    </div>
  );
}

export function ItonamiOsdkRoot() {
  const bundle = useMemo(() => createItonamiOsdkBundle(), []);
  return (
    <OsdkThemeProvider>
      <OsdkProvider client={bundle.client}>
        <ItonamiApp ontologyRid={bundle.ontologyRid} />
      </OsdkProvider>
    </OsdkThemeProvider>
  );
}
