// Module ID: 9538
// Function ID: 9539
// Name: KeySerialization
// Dependencies: [9539, 2]
// Exports: serializeKey

// Module 9538 (KeySerialization)
import _modDef9539 from "module_9539" /* 9539 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9539;
  return obj.fromByteArray(uint8Array);
}
