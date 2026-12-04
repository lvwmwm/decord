// Module ID: 14136
// Function ID: 14137
// Name: createRpcJoiSchemaObject
// Dependencies: [2]
// Exports: default

// Module 14136 (createRpcJoiSchemaObject)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/createRpcJoiSchemaObject.tsx");

export default function createRpcJoiSchemaObject(object) {
  const obj = object.object();
  return obj.unknown(true);
};
