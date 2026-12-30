export function BrandMark() {
  return (
    <span
      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-accent shrink-0"
      aria-hidden="true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#00D49F" />
        <rect x="13" y="3" width="8" height="8" rx="2" fill="#2EE6D6" />
        <rect x="3" y="13" width="8" height="8" rx="2" fill="#FFFFFF" />
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#00A87E" />
      </svg>
    </span>
  );
}
