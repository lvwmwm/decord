// Module ID: 9994
// Function ID: 9995
// Name: UID
// Dependencies: [5718, 6664, 2]
// Exports: UID, uid, useUID

// Module 9994 (UID)
import uniqueIdDefault from "uniqueId" /* 5718 */;
import reactDefault from "react" /* 6664 */;
import size from "module_2" /* 2 */;

const f98361 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98361);
}
export function UID(children) {
  return children.children(reactDefault(f98361));
}
