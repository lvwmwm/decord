// Module ID: 10511
// Function ID: 10512
// Name: DATA_LENGTH
// Dependencies: [1659]

// Module 10511 (DATA_LENGTH)
import _mod1659 from "module_1659" /* 1659 */;

let Easing;
const obj = { easeOutQuart: Easing.bezier(0.25, 1, 0.5, 1) };
Easing = _mod1659.Easing;
const Easing_export = obj;

export const DATA_LENGTH = { SINGLE_ITEM: 1, [1]: "SINGLE_ITEM", DOUBLE_ITEM: 2, [2]: "DOUBLE_ITEM" };
export { Easing_export as Easing };
