// Module ID: 16336
// Function ID: 16337
// Name: FormatNumericRange
// Dependencies: [16337]
// Exports: FormatNumericRange

// Module 16336 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16337 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
