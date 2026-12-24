// Module ID: 9543
// Function ID: 9544
// Name: KeySerialization
// Dependencies: [9544, 2]
// Exports: serializeKey

// Module 9543 (KeySerialization)
import _modDef9544 from "module_9544" /* 9544 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9544;
  return obj.fromByteArray(uint8Array);
}
