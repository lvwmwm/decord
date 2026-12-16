// Module ID: 6654
// Function ID: 6655
// Name: ImagePickerUtils
// Dependencies: [1632, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6654 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1632 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/image/native/ImagePickerUtils.tsx");

export function isActionPickSupported() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
export function isImageCaptureIntentSupported() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
