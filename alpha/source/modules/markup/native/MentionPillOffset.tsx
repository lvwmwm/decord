// Module ID: 7018
// Function ID: 7019
// Name: MentionPillOffset
// Dependencies: [1383, 2]

// Module 7018 (MentionPillOffset)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let num = 2;
if (PlatformUtils.isAndroid()) {
  num = 4;
}
const result = size.fileFinishedImporting("modules/markup/native/MentionPillOffset.tsx");

export const MENTION_PILL_OFFSET_Y = num;
