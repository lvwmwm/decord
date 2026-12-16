// Module ID: 7920
// Function ID: 7921
// Name: frameRunsInBackground
// Dependencies: [5501, 2]
// Exports: default

// Module 7920 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5501 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
