// Module ID: 9271
// Function ID: 9272
// Name: KeySerialization
// Dependencies: [9272, 2]
// Exports: serializeKey

// Module 9271 (KeySerialization)
import _modDef9272 from "module_9272" /* 9272 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9272;
  return obj.fromByteArray(uint8Array);
}
