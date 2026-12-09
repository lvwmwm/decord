// Module ID: 16073
// Function ID: 16074
// Name: FormatNumericRange
// Dependencies: [16074]
// Exports: FormatNumericRange

// Module 16073 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16074 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
