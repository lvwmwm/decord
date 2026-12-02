// Module ID: 8197
// Function ID: 8198
// Name: ImagePickerUtils
// Dependencies: [1627, 2]
// Exports: isActionPickSupported, isImageCaptureIntentSupported

// Module 8197 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1627 */;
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
