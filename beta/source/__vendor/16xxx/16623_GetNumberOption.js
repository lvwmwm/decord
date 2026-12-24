// Module ID: 16623
// Function ID: 16624
// Name: GetNumberOption
// Dependencies: [16624]
// Exports: GetNumberOption

// Module 16623 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16624 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
