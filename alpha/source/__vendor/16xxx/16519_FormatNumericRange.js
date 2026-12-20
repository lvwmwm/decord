// Module ID: 16519
// Function ID: 16520
// Name: FormatNumericRange
// Dependencies: [16520]
// Exports: FormatNumericRange

// Module 16519 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16520 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
