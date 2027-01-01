// Module ID: 11405
// Function ID: 11406
// Name: ConjureArchivePicker
// Dependencies: [5, 11406, 11418, 2]
// Exports: describeConjureArchiveRejection, pickConjureArchive

// Module 11405 (ConjureArchivePicker)
import FilePickerUtils from "FilePickerUtils" /* 11406 */;
import conjureArchiveLimits from "conjureArchiveLimits" /* 11418 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let obj = function _pickConjureArchive() {
  obj = _asyncToGenerator(async () => {
    let c4;
    let c5;
    let closure_3;
    let first;
    let items;
    let name;
    const obj4 = { pickMultiple: false, extensions: items };
    let closure_0 = 0;
    const handleDocumentSelection = FilePickerUtils.handleDocumentSelection;
    items = [];
    HermesBuiltin.arraySpread(items, conjureArchiveLimits.CONJURE_IMPORT_ARCHIVE_EXTENSIONS, closure_0);
    closure_0 = await handleDocumentSelection(obj4);
    if (closure_0 != null) {
      first = closure_0[0];
    }
    if (null == first) {
      return null;
    }
    let str3 = "application/octet-stream";
    if (null != first.type) {
      str3 = "application/octet-stream";
      if ("" !== first.type) {
        str3 = first.type;
      }
    }
    const value = { bytes: await arg1.blob(), name, contentType: str3 };
    const _fetch = fetch;
    await fetch(first.uri);
    name = first.name ?? "archive.zip";
    return value;
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/archive/native/ConjureArchivePicker.tsx");

export function pickConjureArchive() {
  return obj(...arguments);
}
export function describeConjureArchiveRejection(c2) {
  obj = conjureArchiveLimits;
  return obj.describeConjureArchiveSizeRejection(c2.bytes.size);
}
