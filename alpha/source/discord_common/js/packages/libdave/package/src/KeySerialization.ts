// Module ID: 9544
// Function ID: 9545
// Name: KeySerialization
// Dependencies: [9545, 2]
// Exports: serializeKey

// Module 9544 (KeySerialization)
import _modDef9545 from "module_9545" /* 9545 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9545;
  return obj.fromByteArray(uint8Array);
}
