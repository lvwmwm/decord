// Module ID: 10253
// Function ID: 10254
// Name: UID
// Dependencies: [5933, 6884, 2]
// Exports: UID, uid, useUID

// Module 10253 (UID)
import uniqueIdDefault from "uniqueId" /* 5933 */;
import reactDefault from "react" /* 6884 */;
import size from "module_2" /* 2 */;

const f100873 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f100873);
}
export function UID(children) {
  return children.children(reactDefault(f100873));
}
