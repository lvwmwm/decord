// Module ID: 16647
// Function ID: 16648
// Name: FormatNumericRange
// Dependencies: [16648]
// Exports: FormatNumericRange

// Module 16647 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16648 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
