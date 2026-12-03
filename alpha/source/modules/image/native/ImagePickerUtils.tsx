// Module ID: 6490
// Function ID: 6491
// Name: ImagePickerUtils
// Dependencies: [1629, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6490 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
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
