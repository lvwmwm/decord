// Module ID: 9540
// Function ID: 9541
// Name: KeySerialization
// Dependencies: [9541, 2]
// Exports: serializeKey

// Module 9540 (KeySerialization)
import _modDef9541 from "module_9541" /* 9541 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9541;
  return obj.fromByteArray(uint8Array);
}
