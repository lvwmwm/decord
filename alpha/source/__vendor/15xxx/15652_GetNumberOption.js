// Module ID: 15652
// Function ID: 15653
// Name: GetNumberOption
// Dependencies: [15653]
// Exports: GetNumberOption

// Module 15652 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 15653 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
