// Module ID: 10254
// Function ID: 10255
// Name: UID
// Dependencies: [5934, 6885, 2]
// Exports: UID, uid, useUID

// Module 10254 (UID)
import uniqueIdDefault from "uniqueId" /* 5934 */;
import reactDefault from "react" /* 6885 */;
import size from "module_2" /* 2 */;

const f101140 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f101140);
}
export function UID(children) {
  return children.children(reactDefault(f101140));
}
