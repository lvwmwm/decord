// Module ID: 16063
// Function ID: 16064
// Name: GetNumberOption
// Dependencies: [16064]
// Exports: GetNumberOption

// Module 16063 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16064 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
