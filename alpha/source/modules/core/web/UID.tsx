// Module ID: 9993
// Function ID: 9994
// Name: UID
// Dependencies: [5744, 6686, 2]
// Exports: UID, uid, useUID

// Module 9993 (UID)
import uniqueIdDefault from "uniqueId" /* 5744 */;
import reactDefault from "react" /* 6686 */;
import size from "module_2" /* 2 */;

const f99057 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99057);
}
export function UID(children) {
  return children.children(reactDefault(f99057));
}
