// Module ID: 9347
// Function ID: 9348
// Name: KeySerialization
// Dependencies: [9348, 2]
// Exports: serializeKey

// Module 9347 (KeySerialization)
import _modDef9348 from "module_9348" /* 9348 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9348;
  return obj.fromByteArray(uint8Array);
}
