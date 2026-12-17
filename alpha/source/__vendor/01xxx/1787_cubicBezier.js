// Module ID: 1787
// Function ID: 1788
// Name: cubicBezier
// Dependencies: [1788, 1789, 1790]
// Exports: cubicBezier, linear, steps

// Module 1787 (cubicBezier)
import _mod1788 from "module_1788" /* 1788 */;
import _mod1789 from "module_1789" /* 1789 */;
import _mod1790 from "module_1790" /* 1790 */;


export function cubicBezier(x1, y1, x2, y2) {
  const cubicBezierEasing = new _mod1788.CubicBezierEasing(x1, y1, x2, y2);
  return cubicBezierEasing;
}
export function steps(stepsNumber) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "jump-end";
  }
  const stepsEasing = new _mod1789.StepsEasing(stepsNumber, str);
  return stepsEasing;
}
export function linear() {
  const items = [...arguments];
  const linearEasing = new _mod1790.LinearEasing(items);
  return linearEasing;
}
export const CubicBezierEasing = _mod1788.CubicBezierEasing;
export const LinearEasing = _mod1790.LinearEasing;
export const StepsEasing = _mod1789.StepsEasing;
