import { createRoot } from "react-dom/client";
import { OsdkProvider } from "@osdk/react";
import { OsdkThemeProvider } from "@osdk/react-components/experimental/theme";
import { fixtureClient } from "./fixture-client";
import { ReviewPreview } from "./review-preview";
import "./itonami-osdk-theme.css";

createRoot(document.getElementById("root")!).render(
  <OsdkProvider client={fixtureClient}>
    <OsdkThemeProvider defaultTheme="system">
      <ReviewPreview />
    </OsdkThemeProvider>
  </OsdkProvider>,
);
