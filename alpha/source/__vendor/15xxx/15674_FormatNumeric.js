// Module ID: 15674
// Function ID: 15675
// Name: FormatNumeric
// Dependencies: [15675]
// Exports: FormatNumeric

// Module 15674 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15675 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
