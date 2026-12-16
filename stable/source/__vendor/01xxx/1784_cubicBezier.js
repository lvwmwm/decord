// Module ID: 1784
// Function ID: 1785
// Name: cubicBezier
// Dependencies: [1785, 1786, 1787]
// Exports: cubicBezier, linear, steps

// Module 1784 (cubicBezier)
import _mod1785 from "module_1785" /* 1785 */;
import _mod1786 from "module_1786" /* 1786 */;
import _mod1787 from "module_1787" /* 1787 */;


export function cubicBezier(x1, y1, x2, y2) {
  const cubicBezierEasing = new _mod1785.CubicBezierEasing(x1, y1, x2, y2);
  return cubicBezierEasing;
}
export function steps(stepsNumber) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "jump-end";
  }
  const stepsEasing = new _mod1786.StepsEasing(stepsNumber, str);
  return stepsEasing;
}
export function linear() {
  const items = [...arguments];
  const linearEasing = new _mod1787.LinearEasing(items);
  return linearEasing;
}
export const CubicBezierEasing = _mod1785.CubicBezierEasing;
export const LinearEasing = _mod1787.LinearEasing;
export const StepsEasing = _mod1786.StepsEasing;
