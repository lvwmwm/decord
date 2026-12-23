// Module ID: 13079
// Function ID: 13080
// Name: useIsParentExperience
// Dependencies: [8579, 8515, 2]
// Exports: default

// Module 13079 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8515 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8579 */;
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
