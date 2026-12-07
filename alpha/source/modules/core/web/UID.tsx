// Module ID: 9994
// Function ID: 9995
// Name: UID
// Dependencies: [5716, 6662, 2]
// Exports: UID, uid, useUID

// Module 9994 (UID)
import uniqueIdDefault from "uniqueId" /* 5716 */;
import reactDefault from "react" /* 6662 */;
import size from "module_2" /* 2 */;

const f98303 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98303);
}
export function UID(children) {
  return children.children(reactDefault(f98303));
}
