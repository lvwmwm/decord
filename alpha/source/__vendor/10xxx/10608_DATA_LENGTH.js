// Module ID: 10608
// Function ID: 10609
// Name: DATA_LENGTH
// Dependencies: [1661]

// Module 10608 (DATA_LENGTH)
import _mod1661 from "module_1661" /* 1661 */;

let Easing;
const obj = { easeOutQuart: Easing.bezier(0.25, 1, 0.5, 1) };
Easing = _mod1661.Easing;
const Easing_export = obj;

export const DATA_LENGTH = { SINGLE_ITEM: 1, [1]: "SINGLE_ITEM", DOUBLE_ITEM: 2, [2]: "DOUBLE_ITEM" };
export { Easing_export as Easing };
