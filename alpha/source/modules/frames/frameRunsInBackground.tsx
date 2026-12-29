// Module ID: 12167
// Function ID: 12168
// Name: frameRunsInBackground
// Dependencies: [5580, 2]
// Exports: default

// Module 12167 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data);
  if (allowConjureRunInBackground) {
    allowConjureRunInBackground = data.data.runsInBackground || data.data.audioRunsInBackground;
  }
  if (allowConjureRunInBackground) {
    allowConjureRunInBackground = allowConjureRunInBackground.allowConjureRunInBackground;
  }
  return allowConjureRunInBackground;
};
