// Module ID: 1783
// Function ID: 1784
// Name: cubicBezier
// Dependencies: [1784, 1785, 1786]
// Exports: cubicBezier, linear, steps

// Module 1783 (cubicBezier)
import _mod1784 from "module_1784" /* 1784 */;
import _mod1785 from "module_1785" /* 1785 */;
import _mod1786 from "module_1786" /* 1786 */;


export function cubicBezier(x1, y1, x2, y2) {
  const cubicBezierEasing = new _mod1784.CubicBezierEasing(x1, y1, x2, y2);
  return cubicBezierEasing;
}
export function steps(stepsNumber) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "jump-end";
  }
  const stepsEasing = new _mod1785.StepsEasing(stepsNumber, str);
  return stepsEasing;
}
export function linear() {
  const items = [...arguments];
  const linearEasing = new _mod1786.LinearEasing(items);
  return linearEasing;
}
export const CubicBezierEasing = _mod1784.CubicBezierEasing;
export const LinearEasing = _mod1786.LinearEasing;
export const StepsEasing = _mod1785.StepsEasing;
