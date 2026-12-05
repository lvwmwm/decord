// Module ID: 15945
// Function ID: 15946
// Name: FormatNumeric
// Dependencies: [15946]
// Exports: FormatNumeric

// Module 15945 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15946 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
