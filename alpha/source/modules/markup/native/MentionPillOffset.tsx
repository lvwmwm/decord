// Module ID: 6852
// Function ID: 6853
// Name: MentionPillOffset
// Dependencies: [1381, 2]

// Module 6852 (MentionPillOffset)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let num = 2;
if (PlatformUtils.isAndroid()) {
  num = 4;
}
const result = size.fileFinishedImporting("modules/markup/native/MentionPillOffset.tsx");

export const MENTION_PILL_OFFSET_Y = num;
