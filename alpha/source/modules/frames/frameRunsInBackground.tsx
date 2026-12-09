// Module ID: 7805
// Function ID: 7806
// Name: frameRunsInBackground
// Dependencies: [5399, 2]
// Exports: default

// Module 7805 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5399 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
