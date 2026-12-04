// Module ID: 15922
// Function ID: 15923
// Name: GetNumberOption
// Dependencies: [15923]
// Exports: GetNumberOption

// Module 15922 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 15923 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
