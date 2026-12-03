// Module ID: 15878
// Function ID: 15879
// Name: FormatNumericRange
// Dependencies: [15879]
// Exports: FormatNumericRange

// Module 15878 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 15879 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
