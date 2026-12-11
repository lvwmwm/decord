// Module ID: 9128
// Function ID: 9129
// Name: UID
// Dependencies: [6175, 5680, 2]
// Exports: UID, uid, useUID

// Module 9128 (UID)
import reactDefault from "react" /* 5680 */;
import uniqueIdDefault from "uniqueId" /* 6175 */;
import size from "module_2" /* 2 */;

const f95556 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f95556);
}
export function UID(children) {
  return children.children(reactDefault(f95556));
}
