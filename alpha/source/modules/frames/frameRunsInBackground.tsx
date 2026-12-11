// Module ID: 7839
// Function ID: 7840
// Name: frameRunsInBackground
// Dependencies: [5433, 2]
// Exports: default

// Module 7839 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5433 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
