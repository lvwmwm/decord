// Module ID: 12336
// Function ID: 12337
// Name: useIsParentExperience
// Dependencies: [8301, 8238, 2]
// Exports: default

// Module 12336 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8238 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8301 */;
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
