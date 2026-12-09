// Module ID: 7786
// Function ID: 7787
// Name: frameRunsInBackground
// Dependencies: [5384, 2]
// Exports: default

// Module 7786 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5384 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
