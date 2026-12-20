// Module ID: 12914
// Function ID: 12915
// Name: useAgeSpecificText
// Dependencies: [12915, 2]
// Exports: useAgeSpecificText

// Module 12914 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12915 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
