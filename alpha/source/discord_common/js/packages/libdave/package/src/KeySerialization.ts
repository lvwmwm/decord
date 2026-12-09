// Module ID: 9295
// Function ID: 9296
// Name: KeySerialization
// Dependencies: [9296, 2]
// Exports: serializeKey

// Module 9295 (KeySerialization)
import _modDef9296 from "module_9296" /* 9296 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9296;
  return obj.fromByteArray(uint8Array);
}
