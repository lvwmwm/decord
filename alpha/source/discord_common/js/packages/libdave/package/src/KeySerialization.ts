// Module ID: 9342
// Function ID: 9343
// Name: KeySerialization
// Dependencies: [9343, 2]
// Exports: serializeKey

// Module 9342 (KeySerialization)
import _modDef9343 from "module_9343" /* 9343 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9343;
  return obj.fromByteArray(uint8Array);
}
