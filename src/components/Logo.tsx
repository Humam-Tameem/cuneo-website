/** The clay-tablet mark: a square tablet with three wedge marks, as in cuneiform. */
export function Mark({ size = 24, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        fillRule="evenodd"
        d="M3,3 H45 V45 H3 Z M9,10.2 L16,13.1 L39,13.1 L39,16.9 L16,16.9 L9,19.8 Z M15,19.2 L22,22.1 L39,22.1 L39,25.9 L22,25.9 L15,28.8 Z M9,28.2 L16,31.1 L30,31.1 L30,34.9 L16,34.9 L9,37.8 Z"
      />
    </svg>
  );
}
