// Module ID: 9930
// Function ID: 9931
// Name: UID
// Dependencies: [5680, 6622, 2]
// Exports: UID, uid, useUID

// Module 9930 (UID)
import uniqueIdDefault from "uniqueId" /* 5680 */;
import reactDefault from "react" /* 6622 */;
import size from "module_2" /* 2 */;

const f98796 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98796);
}
export function UID(children) {
  return children.children(reactDefault(f98796));
}
