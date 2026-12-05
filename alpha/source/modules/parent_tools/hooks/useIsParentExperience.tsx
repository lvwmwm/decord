// Module ID: 12456
// Function ID: 12457
// Name: useIsParentExperience
// Dependencies: [8338, 8275, 2]
// Exports: default

// Module 12456 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8275 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8338 */;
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
