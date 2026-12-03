// Module ID: 7747
// Function ID: 7748
// Name: frameRunsInBackground
// Dependencies: [5350, 2]
// Exports: default

// Module 7747 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5350 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
