// Module ID: 1969
// Function ID: 1970
// Name: finishScreenTransition
// Dependencies: [1970, 1974]

// Module 1969 (finishScreenTransition)
import startScreenTransition from "startScreenTransition" /* 1970 */;
import presets from "presets" /* 1974 */;

const startScreenTransition_export = startScreenTransition.startScreenTransition;

export const finishScreenTransition = startScreenTransition.finishScreenTransition;
export { startScreenTransition_export as startScreenTransition };
export const ScreenTransition = presets.ScreenTransition;
