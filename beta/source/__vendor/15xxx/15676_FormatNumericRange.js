// Module ID: 15676
// Function ID: 15677
// Name: FormatNumericRange
// Dependencies: [15677]
// Exports: FormatNumericRange

// Module 15676 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 15677 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
