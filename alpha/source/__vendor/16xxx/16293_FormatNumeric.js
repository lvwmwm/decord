// Module ID: 16293
// Function ID: 16294
// Name: FormatNumeric
// Dependencies: [16294]
// Exports: FormatNumeric

// Module 16293 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16294 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
