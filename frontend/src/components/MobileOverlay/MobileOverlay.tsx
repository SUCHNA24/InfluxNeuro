import './MobileOverlay.css';

export function MobileOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <button
      className="mobile-overlay"
      onClick={onClose}
      aria-label="Close navigation menu"
      aria-hidden="true"
    />
  );
}