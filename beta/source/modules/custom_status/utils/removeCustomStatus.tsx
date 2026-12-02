// Module ID: 9594
// Function ID: 9595
// Name: removeCustomStatus
// Dependencies: [9592, 2]
// Exports: default

// Module 9594 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 9592 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
