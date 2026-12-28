// Module ID: 16644
// Function ID: 16645
// Name: GetNumberOption
// Dependencies: [16645]
// Exports: GetNumberOption

// Module 16644 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16645 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
