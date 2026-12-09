// Module ID: 15174
// Function ID: 15175
// Name: sampleWithUserId
// Dependencies: [1253, 2]
// Exports: sampleWithUserId

// Module 15174 (sampleWithUserId)
import _modDef1253 from "module_1253" /* 1253 */;
import size from "module_2" /* 2 */;

let c2 = 2147483647;
const result = size.fileFinishedImporting("modules/app_analytics/sampleWithUserId.tsx");

export function sampleWithUserId(id, arg1) {
  const obj = _modDef1253;
  const v3Result = obj.v3(String(id));
  let sum = v3Result;
  if (v3Result < 0) {
    sum = v3Result + 4294967296;
  }
  return sum % c2 < arg1 * c2;
}
