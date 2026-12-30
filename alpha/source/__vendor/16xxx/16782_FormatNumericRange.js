// Module ID: 16782
// Function ID: 16783
// Name: FormatNumericRange
// Dependencies: [16783]
// Exports: FormatNumericRange

// Module 16782 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16783 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
