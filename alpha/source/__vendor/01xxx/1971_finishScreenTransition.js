// Module ID: 1971
// Function ID: 1972
// Name: finishScreenTransition
// Dependencies: [1972, 1976]

// Module 1971 (finishScreenTransition)
import startScreenTransition from "startScreenTransition" /* 1972 */;
import presets from "presets" /* 1976 */;

const startScreenTransition_export = startScreenTransition.startScreenTransition;

export const finishScreenTransition = startScreenTransition.finishScreenTransition;
export { startScreenTransition_export as startScreenTransition };
export const ScreenTransition = presets.ScreenTransition;
