// Module ID: 10717
// Function ID: 10718
// Name: DATA_LENGTH
// Dependencies: [1662]

// Module 10717 (DATA_LENGTH)
import _mod1662 from "module_1662" /* 1662 */;

let Easing;
const obj = { easeOutQuart: Easing.bezier(0.25, 1, 0.5, 1) };
Easing = _mod1662.Easing;
const Easing_export = obj;

export const DATA_LENGTH = { SINGLE_ITEM: 1, [1]: "SINGLE_ITEM", DOUBLE_ITEM: 2, [2]: "DOUBLE_ITEM" };
export { Easing_export as Easing };
