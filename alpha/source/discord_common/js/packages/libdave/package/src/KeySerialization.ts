// Module ID: 9436
// Function ID: 9437
// Name: KeySerialization
// Dependencies: [9437, 2]
// Exports: serializeKey

// Module 9436 (KeySerialization)
import _modDef9437 from "module_9437" /* 9437 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9437;
  return obj.fromByteArray(uint8Array);
}
