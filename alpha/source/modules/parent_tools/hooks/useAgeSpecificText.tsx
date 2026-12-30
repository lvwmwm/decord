// Module ID: 13178
// Function ID: 13179
// Name: useAgeSpecificText
// Dependencies: [13179, 2]
// Exports: useAgeSpecificText

// Module 13178 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13179 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
