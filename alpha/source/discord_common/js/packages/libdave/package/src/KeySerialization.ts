// Module ID: 9424
// Function ID: 9425
// Name: KeySerialization
// Dependencies: [9425, 2]
// Exports: serializeKey

// Module 9424 (KeySerialization)
import _modDef9425 from "module_9425" /* 9425 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9425;
  return obj.fromByteArray(uint8Array);
}
