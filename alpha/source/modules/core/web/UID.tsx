// Module ID: 10132
// Function ID: 10133
// Name: UID
// Dependencies: [5839, 6789, 2]
// Exports: UID, uid, useUID

// Module 10132 (UID)
import uniqueIdDefault from "uniqueId" /* 5839 */;
import reactDefault from "react" /* 6789 */;
import size from "module_2" /* 2 */;

const f99833 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99833);
}
export function UID(children) {
  return children.children(reactDefault(f99833));
}
