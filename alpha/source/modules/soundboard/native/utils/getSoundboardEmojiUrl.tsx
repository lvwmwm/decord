// Module ID: 12423
// Function ID: 12424
// Name: getSoundboardEmojiUrl
// Dependencies: [1416, 2]
// Exports: default

// Module 12423 (getSoundboardEmojiUrl)
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/getSoundboardEmojiUrl.tsx");

export default function getSoundboardEmojiUrl(emojiId, size) {
  emojiId = emojiId.emojiId;
  let emojiURL;
  if (null != emojiId) {
    const obj2 = { id: emojiId, animated: false, size };
    const obj = AvatarUtilsDefault;
    emojiURL = obj.getEmojiURL(obj2);
  }
  return emojiURL;
};
