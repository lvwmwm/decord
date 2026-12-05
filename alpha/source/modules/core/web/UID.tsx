// Module ID: 9991
// Function ID: 9992
// Name: UID
// Dependencies: [5715, 6661, 2]
// Exports: UID, uid, useUID

// Module 9991 (UID)
import uniqueIdDefault from "uniqueId" /* 5715 */;
import reactDefault from "react" /* 6661 */;
import size from "module_2" /* 2 */;

const f98206 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98206);
}
export function UID(children) {
  return children.children(reactDefault(f98206));
}
