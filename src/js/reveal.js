// The result is already final. These times control presentation only.
export const REVEAL_DURATION = 7100;
export function revealFrame(elapsed) {
  const boundaries = [1300,2450,3150,4400,5350,6250,REVEAL_DURATION];
  const phase = boundaries.findIndex(end => elapsed < end);
  return { phase: phase < 0 ? 7 : phase, nameProgress: Math.max(0,Math.min(1,(elapsed-3450)/700)),
    priceProgress: Math.max(0,Math.min(1,(elapsed-4400)/700)), done: elapsed >= REVEAL_DURATION };
}
