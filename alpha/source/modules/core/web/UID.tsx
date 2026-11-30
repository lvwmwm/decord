// Module ID: 9071
// Function ID: 9072
// Name: UID
// Dependencies: [6118, 5623, 2]
// Exports: UID, uid, useUID

// Module 9071 (UID)
import reactDefault from "react" /* 5623 */;
import uniqueIdDefault from "uniqueId" /* 6118 */;
import size from "module_2" /* 2 */;

const f95345 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f95345);
}
export function UID(children) {
  return children.children(reactDefault(f95345));
}
