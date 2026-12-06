export default function Loading() {
  return (
    <div className="loading-page" aria-label="Loading page" aria-busy="true">
      <span className="loading-mark" />
      <div className="skeleton skeleton-eyebrow" />
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-copy" />
      <div className="skeleton skeleton-button" />
    </div>
  );
}
