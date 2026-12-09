// Module ID: 15710
// Function ID: 15711
// Name: GetNumberOption
// Dependencies: [15711]
// Exports: GetNumberOption

// Module 15710 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 15711 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
