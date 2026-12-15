// Module ID: 14360
// Function ID: 14361
// Name: createRpcJoiSchemaObject
// Dependencies: [2]
// Exports: default

// Module 14360 (createRpcJoiSchemaObject)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/createRpcJoiSchemaObject.tsx");

export default function createRpcJoiSchemaObject(object) {
  const obj = object.object();
  return obj.unknown(true);
};
