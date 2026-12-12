// Module ID: 16202
// Function ID: 16203
// Name: FormatNumericRange
// Dependencies: [16203]
// Exports: FormatNumericRange

// Module 16202 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16203 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
