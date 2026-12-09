// Module ID: 16049
// Function ID: 16050
// Name: GetNumberOption
// Dependencies: [16050]
// Exports: GetNumberOption

// Module 16049 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16050 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
