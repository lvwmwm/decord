// Module ID: 7783
// Function ID: 7784
// Name: frameRunsInBackground
// Dependencies: [5382, 2]
// Exports: default

// Module 7783 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5382 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
