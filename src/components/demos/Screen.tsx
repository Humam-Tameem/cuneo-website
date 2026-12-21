import type { ReactNode } from "react";

/** A plain app window used to frame the demos. */
export function Screen({ title, aside, children, className = "" }: { title: ReactNode; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`screen ${className}`}>
      <div className="screen__bar">
        <span className="screen__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="screen__title">{title}</span>
        {aside ? <span className="screen__aside">{aside}</span> : <span />}
      </div>
      <div className="screen__body">{children}</div>
    </div>
  );
}

/** Three pulsing dots while the assistant "reads". */
export function Thinking({ label }: { label: string }) {
  return (
    <span className="thinking" role="status">
      <span className="thinking__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="thinking__label">{label}</span>
    </span>
  );
}
