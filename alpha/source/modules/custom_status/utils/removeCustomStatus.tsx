// Module ID: 15297
// Function ID: 15298
// Name: removeCustomStatus
// Dependencies: [15295, 2]
// Exports: default

// Module 15297 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15295 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
