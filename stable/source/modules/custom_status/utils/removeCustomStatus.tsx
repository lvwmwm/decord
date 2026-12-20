// Module ID: 14832
// Function ID: 14833
// Name: removeCustomStatus
// Dependencies: [14830, 2]
// Exports: default

// Module 14832 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14830 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
