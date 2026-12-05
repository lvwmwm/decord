// Module ID: 16018
// Function ID: 16019
// Name: FormatNumericRange
// Dependencies: [16019]
// Exports: FormatNumericRange

// Module 16018 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16019 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
