// Module ID: 10277
// Function ID: 10278
// Name: createRpcJoiSchemaObject
// Dependencies: [2]
// Exports: default

// Module 10277 (createRpcJoiSchemaObject)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/createRpcJoiSchemaObject.tsx");

export default function createRpcJoiSchemaObject(object) {
  const obj = object.object();
  return obj.unknown(true);
};
