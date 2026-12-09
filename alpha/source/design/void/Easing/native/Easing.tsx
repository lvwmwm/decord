// Module ID: 15398
// Function ID: 15399
// Name: Easing/Easing
// Dependencies: [1659, 2]

// Module 15398 (Easing/Easing)
import _mod1659 from "module_1659" /* 1659 */;
import size from "module_2" /* 2 */;

const Easing = _mod1659.Easing;
const bezierResult = Easing.bezier(0.4, 0, 0.2, 1);
const Easing2 = _mod1659.Easing;
const bezierResult1 = Easing2.bezier(0, 0, 0.2, 1);
const result = size.fileFinishedImporting("design/void/Easing/native/Easing.tsx");

export const STANDARD_EASING = bezierResult;
export const DECELERATED_EASING = bezierResult1;
