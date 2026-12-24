// Module ID: 9208
// Function ID: 9209
// Name: copyImageToClipboard
// Dependencies: [5, 1384, 9209, 9210, 6116, 1114, 6134, 2]
// Exports: copyImageToClipboard, presentImageCopied

// Module 9208 (copyImageToClipboard)
import intl2 from "intl" /* 1114 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import CopyIcon from "CopyIcon" /* 6134 */;
import AttachmentUrlUtils from "AttachmentUrlUtils" /* 9209 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c3, c4;

let obj = function _copyImageToClipboard() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj5;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let copyImage;
        let tmp4;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const obj9 = URLUtilsDefault;
            const toURLSafeResult = obj9.toURLSafe(closure_0);
            let result = null != toURLSafeResult;
            const tmp16 = importDefault;
            if (result) {
              const obj3 = AttachmentUrlUtils;
              result = obj3.isRefreshableAttachmentUrl(toURLSafeResult);
            }
            const tmp16Result = tmp16(dependencyMap[3]);
            let closure_2 = tmp16Result;
            copyImage = tmp16Result.copyImage;
            tmp4 = tmp15;
            if (result) {
              c3 = 1;
              c4 = 1;
              const obj6 = { value: obj5.maybeRefreshAttachmentUrl(closure_0), done: false };
              obj5 = AttachmentUrlUtils;
              return obj6;
            }
          }
        } else if (1 === tmp3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else {
            tmp4 = value;
            if (arg0 === 2) {
              c4 = 3;
              const obj7 = { value, done: true };
              return obj7;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c4 = 3;
          return { value: "JSON", done: null };
        }
        c3 = 2;
        c4 = 1;
        const obj8 = { value: copyImage(tmp4), done: false };
        return obj8;
      } catch (tmp11) {
        c4 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
let result = size.fileFinishedImporting("modules/media_viewer/native/copyImageToClipboard.tsx");

export function copyImageToClipboard() {
  return obj(...arguments);
}
export function presentImageCopied() {
  let intl;
  obj = { text: intl.string(intl2.t.bhUpvC), icon: CopyIcon.CopyIcon };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  intl = intl2.intl;
  open("COPIED_IMAGE", obj);
}
