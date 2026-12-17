// Module ID: 12811
// Function ID: 12812
// Name: useAgeSpecificText
// Dependencies: [12812, 2]
// Exports: useAgeSpecificText

// Module 12811 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12812 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
