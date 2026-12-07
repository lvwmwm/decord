// Module ID: 16050
// Function ID: 16051
// Name: GetNumberOption
// Dependencies: [16051]
// Exports: GetNumberOption

// Module 16050 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16051 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
