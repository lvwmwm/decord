// Module ID: 9298
// Function ID: 9299
// Name: KeySerialization
// Dependencies: [9299, 2]
// Exports: serializeKey

// Module 9298 (KeySerialization)
import _modDef9299 from "module_9299" /* 9299 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9299;
  return obj.fromByteArray(uint8Array);
}
