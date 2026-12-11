// Module ID: 16150
// Function ID: 16151
// Name: GetNumberOption
// Dependencies: [16151]
// Exports: GetNumberOption

// Module 16150 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16151 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
