// Module ID: 6708
// Function ID: 6709
// Name: AttachmentUrlConstants
// Dependencies: [2]

// Module 6708 (AttachmentUrlConstants)
import size from "module_2" /* 2 */;

const set = new Set(["/attachments/", "/ephemeral-attachments/"]);
const result = size.fileFinishedImporting("modules/messages/AttachmentUrlConstants.tsx");

export const ATTACHMENT_PATH_PREFIXES = set;
