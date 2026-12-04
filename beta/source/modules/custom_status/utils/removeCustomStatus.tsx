// Module ID: 9595
// Function ID: 9596
// Name: removeCustomStatus
// Dependencies: [9593, 2]
// Exports: default

// Module 9595 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 9593 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
