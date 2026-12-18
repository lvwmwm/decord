// Module ID: 16459
// Function ID: 16460
// Name: FormatNumericRange
// Dependencies: [16460]
// Exports: FormatNumericRange

// Module 16459 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16460 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
