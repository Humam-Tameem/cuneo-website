// Pipeline check: imports every package the site depends on.
import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@designcodeio/threeui/style.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { StructureFlowCollection } from "@designcodeio/threeui/components/StructureFlowCollection";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

function Spike() {
  return (
    <div style={{ fontFamily: "IBM Plex Sans", background: "#fcfcfc", minHeight: "100vh", position: "relative" }}>
      <h1 style={{ position: "relative", zIndex: 1, margin: 0, padding: 40, fontSize: 96, fontWeight: 600 }}>
        AI solutions built for how Iraq works.
      </h1>
      <div className="spike-field" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "72%" }}>
        <StructureFlowCollection variant="structure-flow" speed={0.6} pointSize={0.07} opacity={0.55} maskStart={0.04} maskSolid={0.42} />
      </div>
      <style>{`.spike-field .threeui-background{background:#000!important;filter:invert(1);mix-blend-mode:multiply}`}</style>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Spike />);
