// Module ID: 6651
// Function ID: 6652
// Name: ImagePickerUtils
// Dependencies: [1633, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6651 (ImagePickerUtils)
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
