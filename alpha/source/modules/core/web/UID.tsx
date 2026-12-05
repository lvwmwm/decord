// Module ID: 9994
// Function ID: 9995
// Name: UID
// Dependencies: [5744, 6688, 2]
// Exports: UID, uid, useUID

// Module 9994 (UID)
import uniqueIdDefault from "uniqueId" /* 5744 */;
import reactDefault from "react" /* 6688 */;
import size from "module_2" /* 2 */;

const f99070 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99070);
}
export function UID(children) {
  return children.children(reactDefault(f99070));
}
