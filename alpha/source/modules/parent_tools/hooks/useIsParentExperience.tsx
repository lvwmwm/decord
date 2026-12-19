// Module ID: 12914
// Function ID: 12915
// Name: useIsParentExperience
// Dependencies: [8479, 8415, 2]
// Exports: default

// Module 12914 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8415 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8479 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsParentExperience.tsx");

export default function useIsParentExperience() {
  let hasActiveTeenLinks = useIsInAdultAgeGroupDefault();
  const obj = useUserLinks;
  if (!hasActiveTeenLinks) {
    hasActiveTeenLinks = obj.useHasActiveTeenLinks();
  }
  return hasActiveTeenLinks;
};
