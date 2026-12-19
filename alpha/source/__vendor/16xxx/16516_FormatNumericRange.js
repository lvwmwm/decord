// Module ID: 16516
// Function ID: 16517
// Name: FormatNumericRange
// Dependencies: [16517]
// Exports: FormatNumericRange

// Module 16516 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16517 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
