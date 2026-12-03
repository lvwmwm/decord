// Module ID: 9234
// Function ID: 9235
// Name: KeySerialization
// Dependencies: [9235, 2]
// Exports: serializeKey

// Module 9234 (KeySerialization)
import _modDef9235 from "module_9235" /* 9235 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9235;
  return obj.fromByteArray(uint8Array);
}
