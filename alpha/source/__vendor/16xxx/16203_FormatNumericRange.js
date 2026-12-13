// Module ID: 16203
// Function ID: 16204
// Name: FormatNumericRange
// Dependencies: [16204]
// Exports: FormatNumericRange

// Module 16203 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16204 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
