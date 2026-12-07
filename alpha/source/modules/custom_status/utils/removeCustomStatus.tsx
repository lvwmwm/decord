// Module ID: 14714
// Function ID: 14715
// Name: removeCustomStatus
// Dependencies: [14712, 2]
// Exports: default

// Module 14714 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14712 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
