// Module ID: 6747
// Function ID: 6748
// Name: ImagePickerUtils
// Dependencies: [1634, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6747 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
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
