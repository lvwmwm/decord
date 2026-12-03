// Module ID: 1966
// Function ID: 1967
// Name: finishScreenTransition
// Dependencies: [1967, 1971]

// Module 1966 (finishScreenTransition)
import startScreenTransition from "startScreenTransition" /* 1967 */;
import presets from "presets" /* 1971 */;

const startScreenTransition_export = startScreenTransition.startScreenTransition;

export const finishScreenTransition = startScreenTransition.finishScreenTransition;
export { startScreenTransition_export as startScreenTransition };
export const ScreenTransition = presets.ScreenTransition;
