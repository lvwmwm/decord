// Module ID: 1967
// Function ID: 1968
// Name: finishScreenTransition
// Dependencies: [1968, 1972]

// Module 1967 (finishScreenTransition)
import startScreenTransition from "startScreenTransition" /* 1968 */;
import presets from "presets" /* 1972 */;

const startScreenTransition_export = startScreenTransition.startScreenTransition;

export const finishScreenTransition = startScreenTransition.finishScreenTransition;
export { startScreenTransition_export as startScreenTransition };
export const ScreenTransition = presets.ScreenTransition;
