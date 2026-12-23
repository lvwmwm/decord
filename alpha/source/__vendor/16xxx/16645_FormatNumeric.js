// Module ID: 16645
// Function ID: 16646
// Name: FormatNumeric
// Dependencies: [16646]
// Exports: FormatNumeric

// Module 16645 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16646 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
