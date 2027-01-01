// Module ID: 15413
// Function ID: 15414
// Name: removeCustomStatus
// Dependencies: [15411, 2]
// Exports: default

// Module 15413 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15411 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
