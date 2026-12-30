// Module ID: 16780
// Function ID: 16781
// Name: FormatNumeric
// Dependencies: [16781]
// Exports: FormatNumeric

// Module 16780 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16781 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
