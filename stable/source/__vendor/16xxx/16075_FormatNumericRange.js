// Module ID: 16075
// Function ID: 16076
// Name: FormatNumericRange
// Dependencies: [16076]
// Exports: FormatNumericRange

// Module 16075 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16076 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
