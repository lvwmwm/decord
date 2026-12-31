// Module ID: 13281
// Function ID: 13282
// Name: useAgeSpecificText
// Dependencies: [13282, 2]
// Exports: useAgeSpecificText

// Module 13281 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13282 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
