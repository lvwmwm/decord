// Module ID: 15799
// Function ID: 15800
// Name: Easing/Easing
// Dependencies: [1661, 2]

// Module 15799 (Easing/Easing)
import _mod1661 from "module_1661" /* 1661 */;
import size from "module_2" /* 2 */;

const Easing = _mod1661.Easing;
const bezierResult = Easing.bezier(0.4, 0, 0.2, 1);
const Easing2 = _mod1661.Easing;
const bezierResult1 = Easing2.bezier(0, 0, 0.2, 1);
const result = size.fileFinishedImporting("design/void/Easing/native/Easing.tsx");

export const STANDARD_EASING = bezierResult;
export const DECELERATED_EASING = bezierResult1;
