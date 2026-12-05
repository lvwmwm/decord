// Module ID: 7814
// Function ID: 7815
// Name: frameRunsInBackground
// Dependencies: [5414, 2]
// Exports: default

// Module 7814 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5414 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
