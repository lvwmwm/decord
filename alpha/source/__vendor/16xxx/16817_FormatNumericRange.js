// Module ID: 16817
// Function ID: 16818
// Name: FormatNumericRange
// Dependencies: [16818]
// Exports: FormatNumericRange

// Module 16817 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16818 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
