// Module ID: 9297
// Function ID: 9298
// Name: KeySerialization
// Dependencies: [9298, 2]
// Exports: serializeKey

// Module 9297 (KeySerialization)
import _modDef9298 from "module_9298" /* 9298 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9298;
  return obj.fromByteArray(uint8Array);
}
