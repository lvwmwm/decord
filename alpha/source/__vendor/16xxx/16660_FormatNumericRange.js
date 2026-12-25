// Module ID: 16660
// Function ID: 16661
// Name: FormatNumericRange
// Dependencies: [16661]
// Exports: FormatNumericRange

// Module 16660 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16661 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
