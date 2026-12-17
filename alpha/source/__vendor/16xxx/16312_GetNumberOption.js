// Module ID: 16312
// Function ID: 16313
// Name: GetNumberOption
// Dependencies: [16313]
// Exports: GetNumberOption

// Module 16312 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16313 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
