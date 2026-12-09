// Module ID: 7748
// Function ID: 7749
// Name: frameRunsInBackground
// Dependencies: [6995, 2]
// Exports: default

// Module 7748 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 6995 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
