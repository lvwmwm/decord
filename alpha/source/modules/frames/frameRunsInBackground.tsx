// Module ID: 8024
// Function ID: 8025
// Name: frameRunsInBackground
// Dependencies: [5580, 2]
// Exports: default

// Module 8024 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
