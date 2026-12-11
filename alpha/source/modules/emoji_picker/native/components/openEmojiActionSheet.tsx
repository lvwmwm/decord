// Module ID: 11140
// Function ID: 11141
// Name: openEmojiActionSheet
// Dependencies: [1392, 1416, 11141, 2]
// Exports: openEmojiActionSheet

// Module 11140 (openEmojiActionSheet)
import EmojiConstants from "EmojiConstants" /* 1392 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import showEmojiActionSheetDefault from "showEmojiActionSheet" /* 11141 */;
import size from "module_2" /* 2 */;

const EMOJI_URL_BASE_SIZE = EmojiConstants.EMOJI_URL_BASE_SIZE;
const result = size.fileFinishedImporting("modules/emoji_picker/native/components/openEmojiActionSheet.tsx");

export function openEmojiActionSheet(uniqueName) {
  let url;
  if (null != uniqueName.uniqueName) {
    let name;
    if ("" !== uniqueName.uniqueName) {
      name = uniqueName.uniqueName;
    }
    if (null == uniqueName.id) {
      let obj;
      if (null != uniqueName.surrogates) {
        const _HermesInternal = HermesInternal;
        obj = { surrogate: uniqueName.surrogates, content: ":" + name + ":" };
        const obj4 = { surrogate: uniqueName.surrogates, content: ":" + name + ":" };
      }
      showEmojiActionSheetDefault(obj);
    }
    obj = { id: uniqueName.id, alt: name, src: url };
    if (null != uniqueName.id) {
      const obj6 = { id: null, animated: null, size: EMOJI_URL_BASE_SIZE };
      ({ id: obj3.id, animated: obj3.animated } = uniqueName);
      const obj2 = AvatarUtilsDefault;
      url = obj2.getEmojiURL(obj6);
    } else {
      url = uniqueName.url;
    }
  }
  name = uniqueName.name;
}
