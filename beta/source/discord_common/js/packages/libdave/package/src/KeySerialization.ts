// Module ID: 9273
// Function ID: 9274
// Name: KeySerialization
// Dependencies: [9274, 2]
// Exports: serializeKey

// Module 9273 (KeySerialization)
import _modDef9274 from "module_9274" /* 9274 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9274;
  return obj.fromByteArray(uint8Array);
}
