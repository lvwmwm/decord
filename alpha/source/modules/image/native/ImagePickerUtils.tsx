// Module ID: 6554
// Function ID: 6555
// Name: ImagePickerUtils
// Dependencies: [1630, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6554 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1630 */;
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
