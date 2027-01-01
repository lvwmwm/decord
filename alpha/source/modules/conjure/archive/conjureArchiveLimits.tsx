// Module ID: 11418
// Function ID: 11419
// Name: conjureArchiveLimits
// Dependencies: [1114, 4499, 11171, 2]
// Exports: describeConjureArchiveSizeRejection, isConjureArchiveFileName

// Module 11418 (conjureArchiveLimits)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureAttachmentTypes from "ConjureAttachmentTypes" /* 11171 */;
import size from "module_2" /* 2 */;

let c3 = 67108864;
const re4 = /\.(?:zip|tar|tar\.gz|tgz|tar\.bz2|tar\.xz)$/i;
const result = size.fileFinishedImporting("modules/conjure/archive/conjureArchiveLimits.tsx");

export const CONJURE_MAX_IMPORT_ARCHIVE_BYTES = 67108864;
export const CONJURE_IMPORT_ARCHIVE_EXTENSIONS = ["zip", "tar", "gz", "tgz", "bz2", "xz"];
export function isConjureArchiveFileName(name) {
  return re4.test(name.trim());
}
export function describeConjureArchiveSizeRejection(size) {
  let obj2;
  let formatToPlainStringResult = null;
  if (size > c3) {
    const intl = intl2.intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj = { size: obj2.formatConjureAttachmentLimit(tmp) };
    const ThxcOX = _modDef4499.ThxcOX;
    obj2 = ConjureAttachmentTypes;
    formatToPlainStringResult = formatToPlainString(ThxcOX, obj);
  }
  return formatToPlainStringResult;
}
