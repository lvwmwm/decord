// Module ID: 9331
// Function ID: 9332
// Name: KeySerialization
// Dependencies: [9332, 2]
// Exports: serializeKey

// Module 9331 (KeySerialization)
import _modDef9332 from "module_9332" /* 9332 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9332;
  return obj.fromByteArray(uint8Array);
}
