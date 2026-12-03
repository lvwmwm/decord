// Module ID: 14536
// Function ID: 14537
// Name: removeCustomStatus
// Dependencies: [14534, 2]
// Exports: default

// Module 14536 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14534 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
