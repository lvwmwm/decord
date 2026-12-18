// Module ID: 16182
// Function ID: 16183
// Name: GetNumberOption
// Dependencies: [16183]
// Exports: GetNumberOption

// Module 16182 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16183 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
