// Module ID: 12745
// Function ID: 12746
// Name: useAgeSpecificText
// Dependencies: [12746, 2]
// Exports: useAgeSpecificText

// Module 12745 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12746 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
