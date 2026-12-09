// Module ID: 6796
// Function ID: 6797
// Name: MentionPillOffset
// Dependencies: [1381, 2]

// Module 6796 (MentionPillOffset)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let num = 2;
if (PlatformUtils.isAndroid()) {
  num = 4;
}
const result = size.fileFinishedImporting("modules/markup/native/MentionPillOffset.tsx");

export const MENTION_PILL_OFFSET_Y = num;
