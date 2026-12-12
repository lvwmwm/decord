// Module ID: 10055
// Function ID: 10056
// Name: UID
// Dependencies: [5770, 6719, 2]
// Exports: UID, uid, useUID

// Module 10055 (UID)
import uniqueIdDefault from "uniqueId" /* 5770 */;
import reactDefault from "react" /* 6719 */;
import size from "module_2" /* 2 */;

const f99282 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99282);
}
export function UID(children) {
  return children.children(reactDefault(f99282));
}
