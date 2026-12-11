/**
 * Phone-only (<768px) iOS-style top progressive viewport-edge blur.
 * Sized to 96px top while mobile sections start at 100px top, so resting content
 * stays crisp and only content scrolling upward beneath the navbar feathers softly.
 */
export function ProgressiveScrollChrome() {
  return (
    <div
      aria-hidden="true"
      className="md:hidden pointer-events-none fixed top-0 inset-x-0 z-40 h-[96px]"
    >
      <div className="progressive-blur-top-1 absolute inset-0" />
      <div className="progressive-blur-top-2 absolute inset-0" />
      <div className="progressive-blur-top-3 absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/30 to-transparent" />
    </div>
  );
}

export default ProgressiveScrollChrome;
