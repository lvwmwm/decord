// Module ID: 16659
// Function ID: 16660
// Name: FormatNumericRange
// Dependencies: [16660]
// Exports: FormatNumericRange

// Module 16659 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16660 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
