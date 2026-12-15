// Module ID: 14831
// Function ID: 14832
// Name: removeCustomStatus
// Dependencies: [14829, 2]
// Exports: default

// Module 14831 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14829 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
