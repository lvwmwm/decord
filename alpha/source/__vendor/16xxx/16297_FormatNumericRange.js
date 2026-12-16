// Module ID: 16297
// Function ID: 16298
// Name: FormatNumericRange
// Dependencies: [16298]
// Exports: FormatNumericRange

// Module 16297 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16298 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
