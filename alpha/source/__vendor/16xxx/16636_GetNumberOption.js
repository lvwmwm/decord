// Module ID: 16636
// Function ID: 16637
// Name: GetNumberOption
// Dependencies: [16637]
// Exports: GetNumberOption

// Module 16636 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16637 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
