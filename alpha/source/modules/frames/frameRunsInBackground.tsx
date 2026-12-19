// Module ID: 7922
// Function ID: 7923
// Name: frameRunsInBackground
// Dependencies: [5481, 2]
// Exports: default

// Module 7922 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5481 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
