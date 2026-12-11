// Module ID: 6580
// Function ID: 6581
// Name: ImagePickerUtils
// Dependencies: [1631, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 6580 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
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
