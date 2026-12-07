// Module ID: 16074
// Function ID: 16075
// Name: FormatNumericRange
// Dependencies: [16075]
// Exports: FormatNumericRange

// Module 16074 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16075 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
