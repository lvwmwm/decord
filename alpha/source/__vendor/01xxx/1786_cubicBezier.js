// Module ID: 1786
// Function ID: 1787
// Name: cubicBezier
// Dependencies: [1787, 1788, 1789]
// Exports: cubicBezier, linear, steps

// Module 1786 (cubicBezier)
import _mod1787 from "module_1787" /* 1787 */;
import _mod1788 from "module_1788" /* 1788 */;
import _mod1789 from "module_1789" /* 1789 */;


export function cubicBezier(x1, y1, x2, y2) {
  const cubicBezierEasing = new _mod1787.CubicBezierEasing(x1, y1, x2, y2);
  return cubicBezierEasing;
}
export function steps(stepsNumber) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "jump-end";
  }
  const stepsEasing = new _mod1788.StepsEasing(stepsNumber, str);
  return stepsEasing;
}
export function linear() {
  const items = [...arguments];
  const linearEasing = new _mod1789.LinearEasing(items);
  return linearEasing;
}
export const CubicBezierEasing = _mod1787.CubicBezierEasing;
export const LinearEasing = _mod1789.LinearEasing;
export const StepsEasing = _mod1788.StepsEasing;
