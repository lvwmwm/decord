// Module ID: 16132
// Function ID: 16133
// Name: GetNumberOption
// Dependencies: [16133]
// Exports: GetNumberOption

// Module 16132 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16133 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
