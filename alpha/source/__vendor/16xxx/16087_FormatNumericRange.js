// Module ID: 16087
// Function ID: 16088
// Name: FormatNumericRange
// Dependencies: [16088]
// Exports: FormatNumericRange

// Module 16087 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16088 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
