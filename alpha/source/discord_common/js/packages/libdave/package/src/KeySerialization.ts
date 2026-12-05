// Module ID: 9270
// Function ID: 9271
// Name: KeySerialization
// Dependencies: [9271, 2]
// Exports: serializeKey

// Module 9270 (KeySerialization)
import _modDef9271 from "module_9271" /* 9271 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9271;
  return obj.fromByteArray(uint8Array);
}
