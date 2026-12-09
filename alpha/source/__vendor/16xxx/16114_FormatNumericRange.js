// Module ID: 16114
// Function ID: 16115
// Name: FormatNumericRange
// Dependencies: [16115]
// Exports: FormatNumericRange

// Module 16114 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16115 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
