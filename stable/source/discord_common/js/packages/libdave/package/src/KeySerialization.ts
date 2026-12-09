// Module ID: 8737
// Function ID: 8738
// Name: KeySerialization
// Dependencies: [8738, 2]
// Exports: serializeKey

// Module 8737 (KeySerialization)
import _modDef8738 from "module_8738" /* 8738 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef8738;
  return obj.fromByteArray(uint8Array);
}
