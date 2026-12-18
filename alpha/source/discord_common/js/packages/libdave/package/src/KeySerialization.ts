// Module ID: 9452
// Function ID: 9453
// Name: KeySerialization
// Dependencies: [9453, 2]
// Exports: serializeKey

// Module 9452 (KeySerialization)
import _modDef9453 from "module_9453" /* 9453 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9453;
  return obj.fromByteArray(uint8Array);
}
