// Module ID: 10134
// Function ID: 10135
// Name: UID
// Dependencies: [5835, 6786, 2]
// Exports: UID, uid, useUID

// Module 10134 (UID)
import uniqueIdDefault from "uniqueId" /* 5835 */;
import reactDefault from "react" /* 6786 */;
import size from "module_2" /* 2 */;

const f100169 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f100169);
}
export function UID(children) {
  return children.children(reactDefault(f100169));
}
