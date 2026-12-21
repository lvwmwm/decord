// Module ID: 16500
// Function ID: 16501
// Name: GetNumberOption
// Dependencies: [16501]
// Exports: GetNumberOption

// Module 16500 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16501 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
