// Module ID: 7950
// Function ID: 7951
// Name: frameRunsInBackground
// Dependencies: [5509, 2]
// Exports: default

// Module 7950 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5509 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
