// Module ID: 7788
// Function ID: 7789
// Name: frameRunsInBackground
// Dependencies: [5385, 2]
// Exports: default

// Module 7788 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5385 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
