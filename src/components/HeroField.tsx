import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";

// ThreeUI "Structure Flow": a slowly turning dome of 15,000 points (Three.js).
// Loaded after the first paint so the text appears first.
const StructureFlowCollection = lazy(() =>
  import("@designcodeio/threeui/components/StructureFlowCollection").then((m) => ({
    default: m.StructureFlowCollection,
  })),
);

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
  } catch {
    return false;
  }
}

/** If WebGL fails at runtime, the hero simply keeps its plain paper background. */
class FieldBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("3D background turned off:", error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroField() {
  const [show, setShow] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (!canUseWebGL()) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    const timer = window.setTimeout(() => setShow(true), 150);
    return () => {
      window.clearTimeout(timer);
      query.removeEventListener?.("change", sync);
    };
  }, []);

  return (
    <div className="hero-field" aria-hidden="true">
      {show && (
        <FieldBoundary>
          <Suspense fallback={null}>
            {/* With reduced motion the dome is drawn but does not turn. */}
            <StructureFlowCollection
              variant="structure-flow"
              speed={still ? 0 : 0.55}
              pointSize={0.075}
              opacity={0.7}
              maskStart={0.02}
              maskSolid={0.34}
              className="hero-field__scene"
            />
          </Suspense>
        </FieldBoundary>
      )}
    </div>
  );
}
