/**
 * When the frame being drawn began, in ms. `performance.now()` depends on how late in the frame it is asked, and gsap's clock
 * counts whole milliseconds, which is 12% off per step at 120 Hz: motion timed by either is uneven.
 */
export const frameTime = () => (document.timeline?.currentTime as number | null) ?? performance.now();
