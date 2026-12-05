// Module ID: 12404
// Function ID: 12405
// Name: useIsParentExperience
// Dependencies: [8367, 8304, 2]
// Exports: default

// Module 12404 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8304 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8367 */;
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
