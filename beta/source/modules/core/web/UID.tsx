// Module ID: 10248
// Function ID: 10249
// Name: UID
// Dependencies: [5931, 6882, 2]
// Exports: UID, uid, useUID

// Module 10248 (UID)
import uniqueIdDefault from "uniqueId" /* 5931 */;
import reactDefault from "react" /* 6882 */;
import size from "module_2" /* 2 */;

const f100744 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f100744);
}
export function UID(children) {
  return children.children(reactDefault(f100744));
}
