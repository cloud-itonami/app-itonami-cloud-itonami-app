import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { ItonamiOsdkRoot } from "./components/ItonamiOsdkRoot";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <StrictMode>
      <ItonamiOsdkRoot />
    </StrictMode>,
  );
}
