// Module ID: 16273
// Function ID: 16274
// Name: GetNumberOption
// Dependencies: [16274]
// Exports: GetNumberOption

// Module 16273 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16274 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
