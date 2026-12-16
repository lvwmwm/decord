// Module ID: 16295
// Function ID: 16296
// Name: FormatNumericRange
// Dependencies: [16296]
// Exports: FormatNumericRange

// Module 16295 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16296 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
