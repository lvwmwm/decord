// Module ID: 19181
// Function ID: 19182
// Name: ConjureArchivePicker
// Dependencies: [5, 11004, 19073, 1113, 4381, 2]
// Exports: describeConjureArchiveRejection, pickConjureArchive

// Module 19181 (ConjureArchivePicker)
import _modDef4381 from "module_4381" /* 4381 */;
import FilePickerUtils from "FilePickerUtils" /* 11004 */;
import ConjureAttachmentTypes from "ConjureAttachmentTypes" /* 19073 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c3, c4;

let obj = function _pickConjureArchive() {
  let extensions;
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj7;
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
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let name;
        let first;
        let str3;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp3;
            name = undefined;
            first = undefined;
            str3 = undefined;
            const obj4 = { pickMultiple: false, extensions };
            c3 = 1;
            c4 = 1;
            const obj5 = { value: obj7.handleDocumentSelection(obj4), done: false };
            obj7 = FilePickerUtils;
            return obj5;
          }
        } else if (1 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            name = value;
            first = undefined;
            if (name != null) {
              first = name[0];
            }
            if (null == first) {
              c4 = 3;
              return { value: null, done: true };
            } else {
              str3 = "application/octet-stream";
              if (null != first.type) {
                str3 = "application/octet-stream";
                if ("" !== first.type) {
                  str3 = first.type;
                }
              }
              value = {};
              const _fetch = fetch;
              c3 = 2;
              c4 = 1;
              const obj8 = { value: fetch(first.uri), done: false };
              return obj8;
            }
          }
        } else if (2 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            c3 = 3;
            c4 = 1;
            const obj10 = { value: value.blob(), done: false };
            return obj10;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj11 = { value, done: true };
          return obj11;
        } else {
          value.bytes = value;
          name = first.name ?? "archive.zip";
          value.name = name;
          value.contentType = str3;
          c4 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp26) {
        c4 = 3;
        throw tmp26;
      }
    }
  });
  return obj(...arguments);
};
let closure_4 = ["zip", "tar", "gz", "tgz", "bz2", "xz"];
const result = size.fileFinishedImporting("modules/conjure/archive/native/ConjureArchivePicker.tsx");

export function pickConjureArchive() {
  return obj(...arguments);
}
export function describeConjureArchiveRejection(bytes) {
  let formatConjureAttachmentLimit;
  let tmpResult2;
  let formatToPlainStringResult = null;
  obj = ConjureAttachmentTypes;
  if (!obj.isConjureAttachmentWithinLimit(bytes.bytes.size, bytes.contentType)) {
    const intl = tmp(1113).intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj2 = { size: formatConjureAttachmentLimit(tmpResult2.conjureAttachmentLimit(bytes.contentType)) };
    const ThxcOX = _modDef4381.ThxcOX;
    formatConjureAttachmentLimit = ConjureAttachmentTypes.formatConjureAttachmentLimit;
    ConjureAttachmentTypes;
    tmpResult2 = ConjureAttachmentTypes;
    formatToPlainStringResult = formatToPlainString(ThxcOX, obj2);
  }
  return formatToPlainStringResult;
}
