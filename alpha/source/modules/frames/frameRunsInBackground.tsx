// Module ID: 7844
// Function ID: 7845
// Name: frameRunsInBackground
// Dependencies: [5437, 2]
// Exports: default

// Module 7844 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5437 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
