// Module ID: 6679
// Function ID: 6680
// Name: ImagePickerUtils
// Dependencies: [1633, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6679 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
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
