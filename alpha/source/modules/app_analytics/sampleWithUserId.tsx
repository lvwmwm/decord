// Module ID: 15647
// Function ID: 15648
// Name: sampleWithUserId
// Dependencies: [1254, 2]
// Exports: sampleWithUserId

// Module 15647 (sampleWithUserId)
import _modDef1254 from "module_1254" /* 1254 */;
import size from "module_2" /* 2 */;

let c2 = 2147483647;
const result = size.fileFinishedImporting("modules/app_analytics/sampleWithUserId.tsx");

export function sampleWithUserId(id, arg1) {
  const obj = _modDef1254;
  const v3Result = obj.v3(String(id));
  let sum = v3Result;
  if (v3Result < 0) {
    sum = v3Result + 4294967296;
  }
  return sum % c2 < arg1 * c2;
}
