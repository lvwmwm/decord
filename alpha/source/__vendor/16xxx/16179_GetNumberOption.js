// Module ID: 16179
// Function ID: 16180
// Name: GetNumberOption
// Dependencies: [16180]
// Exports: GetNumberOption

// Module 16179 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16180 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
