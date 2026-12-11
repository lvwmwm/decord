// Module ID: 10048
// Function ID: 10049
// Name: UID
// Dependencies: [5770, 6718, 2]
// Exports: UID, uid, useUID

// Module 10048 (UID)
import uniqueIdDefault from "uniqueId" /* 5770 */;
import reactDefault from "react" /* 6718 */;
import size from "module_2" /* 2 */;

const f99019 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99019);
}
export function UID(children) {
  return children.children(reactDefault(f99019));
}
