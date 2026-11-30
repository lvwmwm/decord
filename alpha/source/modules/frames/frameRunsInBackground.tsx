// Module ID: 7691
// Function ID: 7692
// Name: frameRunsInBackground
// Dependencies: [6938, 2]
// Exports: default

// Module 7691 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 6938 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
