// Module ID: 14921
// Function ID: 14922
// Name: createRpcJoiSchemaObject
// Dependencies: [2]
// Exports: default

// Module 14921 (createRpcJoiSchemaObject)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/createRpcJoiSchemaObject.tsx");

export default function createRpcJoiSchemaObject(object) {
  const obj = object.object();
  return obj.unknown(true);
};
