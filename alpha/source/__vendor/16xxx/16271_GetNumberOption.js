// Module ID: 16271
// Function ID: 16272
// Name: GetNumberOption
// Dependencies: [16272]
// Exports: GetNumberOption

// Module 16271 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16272 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
