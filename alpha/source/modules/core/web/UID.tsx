// Module ID: 10014
// Function ID: 10015
// Name: UID
// Dependencies: [5733, 6679, 2]
// Exports: UID, uid, useUID

// Module 10014 (UID)
import uniqueIdDefault from "uniqueId" /* 5733 */;
import reactDefault from "react" /* 6679 */;
import size from "module_2" /* 2 */;

const f98708 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98708);
}
export function UID(children) {
  return children.children(reactDefault(f98708));
}
