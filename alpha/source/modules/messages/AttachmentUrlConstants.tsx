// Module ID: 6906
// Function ID: 6907
// Name: AttachmentUrlConstants
// Dependencies: [2]

// Module 6906 (AttachmentUrlConstants)
import size from "module_2" /* 2 */;

const set = new Set(["/attachments/", "/ephemeral-attachments/"]);
const result = size.fileFinishedImporting("modules/messages/AttachmentUrlConstants.tsx");

export const ATTACHMENT_PATH_PREFIXES = set;
