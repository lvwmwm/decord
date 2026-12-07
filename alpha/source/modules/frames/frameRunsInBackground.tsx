// Module ID: 7784
// Function ID: 7785
// Name: frameRunsInBackground
// Dependencies: [5382, 2]
// Exports: default

// Module 7784 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5382 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
