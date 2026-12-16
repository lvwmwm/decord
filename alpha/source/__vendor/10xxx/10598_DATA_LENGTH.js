// Module ID: 10598
// Function ID: 10599
// Name: DATA_LENGTH
// Dependencies: [1660]

// Module 10598 (DATA_LENGTH)
import _mod1660 from "module_1660" /* 1660 */;

let Easing;
const obj = { easeOutQuart: Easing.bezier(0.25, 1, 0.5, 1) };
Easing = _mod1660.Easing;
const Easing_export = obj;

export const DATA_LENGTH = { SINGLE_ITEM: 1, [1]: "SINGLE_ITEM", DOUBLE_ITEM: 2, [2]: "DOUBLE_ITEM" };
export { Easing_export as Easing };
