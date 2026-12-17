// Module ID: 7936
// Function ID: 7937
// Name: frameRunsInBackground
// Dependencies: [5507, 2]
// Exports: default

// Module 7936 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5507 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
