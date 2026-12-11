// Module ID: 10037
// Function ID: 10038
// Name: UID
// Dependencies: [5767, 6713, 2]
// Exports: UID, uid, useUID

// Module 10037 (UID)
import uniqueIdDefault from "uniqueId" /* 5767 */;
import reactDefault from "react" /* 6713 */;
import size from "module_2" /* 2 */;

const f98879 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98879);
}
export function UID(children) {
  return children.children(reactDefault(f98879));
}
