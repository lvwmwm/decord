// Module ID: 1785
// Function ID: 1786
// Name: cubicBezier
// Dependencies: [1786, 1787, 1788]
// Exports: cubicBezier, linear, steps

// Module 1785 (cubicBezier)
import _mod1786 from "module_1786" /* 1786 */;
import _mod1787 from "module_1787" /* 1787 */;
import _mod1788 from "module_1788" /* 1788 */;


export function cubicBezier(x1, y1, x2, y2) {
  const cubicBezierEasing = new _mod1786.CubicBezierEasing(x1, y1, x2, y2);
  return cubicBezierEasing;
}
export function steps(stepsNumber) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "jump-end";
  }
  const stepsEasing = new _mod1787.StepsEasing(stepsNumber, str);
  return stepsEasing;
}
export function linear() {
  const items = [...arguments];
  const linearEasing = new _mod1788.LinearEasing(items);
  return linearEasing;
}
export const CubicBezierEasing = _mod1786.CubicBezierEasing;
export const LinearEasing = _mod1788.LinearEasing;
export const StepsEasing = _mod1787.StepsEasing;
