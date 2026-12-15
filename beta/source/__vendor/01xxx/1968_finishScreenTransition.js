// Module ID: 1968
// Function ID: 1969
// Name: finishScreenTransition
// Dependencies: [1969, 1973]

// Module 1968 (finishScreenTransition)
import startScreenTransition from "startScreenTransition" /* 1969 */;
import presets from "presets" /* 1973 */;

const startScreenTransition_export = startScreenTransition.startScreenTransition;

export const finishScreenTransition = startScreenTransition.finishScreenTransition;
export { startScreenTransition_export as startScreenTransition };
export const ScreenTransition = presets.ScreenTransition;
