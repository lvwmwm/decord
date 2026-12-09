// Module ID: 16090
// Function ID: 16091
// Name: GetNumberOption
// Dependencies: [16091]
// Exports: GetNumberOption

// Module 16090 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16091 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
