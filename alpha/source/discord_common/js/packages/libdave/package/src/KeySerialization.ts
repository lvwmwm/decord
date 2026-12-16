// Module ID: 9426
// Function ID: 9427
// Name: KeySerialization
// Dependencies: [9427, 2]
// Exports: serializeKey

// Module 9426 (KeySerialization)
import _modDef9427 from "module_9427" /* 9427 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9427;
  return obj.fromByteArray(uint8Array);
}
