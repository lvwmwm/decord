// Module ID: 9992
// Function ID: 9993
// Name: UID
// Dependencies: [5716, 6662, 2]
// Exports: UID, uid, useUID

// Module 9992 (UID)
import uniqueIdDefault from "uniqueId" /* 5716 */;
import reactDefault from "react" /* 6662 */;
import size from "module_2" /* 2 */;

const f98271 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98271);
}
export function UID(children) {
  return children.children(reactDefault(f98271));
}
