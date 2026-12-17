// Module ID: 1970
// Function ID: 1971
// Name: finishScreenTransition
// Dependencies: [1971, 1975]

// Module 1970 (finishScreenTransition)
import startScreenTransition from "startScreenTransition" /* 1971 */;
import presets from "presets" /* 1975 */;

const startScreenTransition_export = startScreenTransition.startScreenTransition;

export const finishScreenTransition = startScreenTransition.finishScreenTransition;
export { startScreenTransition_export as startScreenTransition };
export const ScreenTransition = presets.ScreenTransition;
