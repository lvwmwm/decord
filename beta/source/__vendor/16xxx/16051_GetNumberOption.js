// Module ID: 16051
// Function ID: 16052
// Name: GetNumberOption
// Dependencies: [16052]
// Exports: GetNumberOption

// Module 16051 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16052 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
