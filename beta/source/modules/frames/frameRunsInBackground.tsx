// Module ID: 8020
// Function ID: 8021
// Name: frameRunsInBackground
// Dependencies: [5578, 2]
// Exports: default

// Module 8020 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5578 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
