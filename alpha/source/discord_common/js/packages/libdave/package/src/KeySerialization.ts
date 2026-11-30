// Module ID: 8680
// Function ID: 8681
// Name: KeySerialization
// Dependencies: [8681, 2]
// Exports: serializeKey

// Module 8680 (KeySerialization)
import _modDef8681 from "module_8681" /* 8681 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef8681;
  return obj.fromByteArray(uint8Array);
}
