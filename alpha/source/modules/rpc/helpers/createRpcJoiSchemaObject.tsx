// Module ID: 14277
// Function ID: 14278
// Name: createRpcJoiSchemaObject
// Dependencies: [2]
// Exports: default

// Module 14277 (createRpcJoiSchemaObject)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/createRpcJoiSchemaObject.tsx");

export default function createRpcJoiSchemaObject(object) {
  const obj = object.object();
  return obj.unknown(true);
};
