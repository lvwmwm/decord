// Module ID: 10144
// Function ID: 10145
// Name: UID
// Dependencies: [5854, 6804, 2]
// Exports: UID, uid, useUID

// Module 10144 (UID)
import uniqueIdDefault from "uniqueId" /* 5854 */;
import reactDefault from "react" /* 6804 */;
import size from "module_2" /* 2 */;

const f100062 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f100062);
}
export function UID(children) {
  return children.children(reactDefault(f100062));
}
