// Module ID: 1237
// Function ID: 1238
// Name: ProtoUtils
// Dependencies: [1199, 2]
// Exports: b64ToProto, protoToB64

// Module 1237 (ProtoUtils)
import _mod1199 from "module_1199" /* 1199 */;
import size from "module_2" /* 2 */;

const BINARY_READ_OPTIONS = {
  readerFactory(buf) {
    const BinaryReader = _mod1199.BinaryReader;
    const textDecoder = new TextDecoder("utf-8");
    const binaryReader = new BinaryReader(buf, textDecoder);
    return binaryReader;
  }
};
const result = size.fileFinishedImporting("utils/ProtoUtils.tsx");

export { BINARY_READ_OPTIONS };
export function b64ToProto(fromBinary, actionData) {
  let fromBinaryResult = null;
  if (null != actionData) {
    fromBinary = fromBinary.fromBinary;
    const obj = _mod1199;
    fromBinaryResult = fromBinary(obj.base64decode(actionData), obj);
  }
  return fromBinaryResult;
}
export function protoToB64(toBinary, favoriteGifs) {
  const obj = _mod1199;
  return obj.base64encode(toBinary.toBinary(favoriteGifs));
}
