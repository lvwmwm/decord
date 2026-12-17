// Module ID: 6938
// Function ID: 6939
// Name: MentionPillOffset
// Dependencies: [1382, 2]

// Module 6938 (MentionPillOffset)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let num = 2;
if (PlatformUtils.isAndroid()) {
  num = 4;
}
const result = size.fileFinishedImporting("modules/markup/native/MentionPillOffset.tsx");

export const MENTION_PILL_OFFSET_Y = num;
