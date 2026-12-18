// Module ID: 10162
// Function ID: 10163
// Name: UID
// Dependencies: [5863, 6814, 2]
// Exports: UID, uid, useUID

// Module 10162 (UID)
import uniqueIdDefault from "uniqueId" /* 5863 */;
import reactDefault from "react" /* 6814 */;
import size from "module_2" /* 2 */;

const f100270 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f100270);
}
export function UID(children) {
  return children.children(reactDefault(f100270));
}
