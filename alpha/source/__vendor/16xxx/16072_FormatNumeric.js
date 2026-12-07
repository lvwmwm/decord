// Module ID: 16072
// Function ID: 16073
// Name: FormatNumeric
// Dependencies: [16073]
// Exports: FormatNumeric

// Module 16072 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16073 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
