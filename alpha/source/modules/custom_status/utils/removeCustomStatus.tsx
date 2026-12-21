// Module ID: 15106
// Function ID: 15107
// Name: removeCustomStatus
// Dependencies: [15104, 2]
// Exports: default

// Module 15106 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15104 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
