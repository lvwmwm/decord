// Module ID: 15373
// Function ID: 15374
// Name: removeCustomStatus
// Dependencies: [15371, 2]
// Exports: default

// Module 15373 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15371 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
