// Module ID: 16071
// Function ID: 16072
// Name: FormatNumeric
// Dependencies: [16072]
// Exports: FormatNumeric

// Module 16071 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16072 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
