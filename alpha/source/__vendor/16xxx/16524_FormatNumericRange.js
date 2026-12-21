// Module ID: 16524
// Function ID: 16525
// Name: FormatNumericRange
// Dependencies: [16525]
// Exports: FormatNumericRange

// Module 16524 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16525 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
