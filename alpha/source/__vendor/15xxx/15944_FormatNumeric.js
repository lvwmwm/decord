// Module ID: 15944
// Function ID: 15945
// Name: FormatNumeric
// Dependencies: [15945]
// Exports: FormatNumeric

// Module 15944 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15945 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
