/**
 * countUp utility
 * @param {object} params
 * @param {number} params.from
 * @param {number} params.to
 * @param {number} params.duration
 * @param {(value:number)=>void} params.onUpdate
 */
export function countUp({ from = 0, to = 0, duration = 1000, onUpdate } = {}) {
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    const value = from + (to - from) * eased;
    onUpdate?.(value);

    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}
