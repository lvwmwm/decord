// Module ID: 14792
// Function ID: 14793
// Name: removeCustomStatus
// Dependencies: [14790, 2]
// Exports: default

// Module 14792 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14790 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
