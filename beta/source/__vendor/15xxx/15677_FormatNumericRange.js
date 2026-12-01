// Module ID: 15677
// Function ID: 15678
// Name: FormatNumericRange
// Dependencies: [15678]
// Exports: FormatNumericRange

// Module 15677 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 15678 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
