// Module ID: 10000
// Function ID: 10001
// Name: UID
// Dependencies: [5719, 6665, 2]
// Exports: UID, uid, useUID

// Module 10000 (UID)
import uniqueIdDefault from "uniqueId" /* 5719 */;
import reactDefault from "react" /* 6665 */;
import size from "module_2" /* 2 */;

const f98419 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f98419);
}
export function UID(children) {
  return children.children(reactDefault(f98419));
}
