// Module ID: 12510
// Function ID: 12511
// Name: useIsParentExperience
// Dependencies: [8346, 8283, 2]
// Exports: default

// Module 12510 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8283 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8346 */;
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
