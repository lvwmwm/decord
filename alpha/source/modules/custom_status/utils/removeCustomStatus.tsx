// Module ID: 15243
// Function ID: 15244
// Name: removeCustomStatus
// Dependencies: [15241, 2]
// Exports: default

// Module 15243 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15241 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
