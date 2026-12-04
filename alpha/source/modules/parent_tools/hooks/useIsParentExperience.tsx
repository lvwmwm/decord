// Module ID: 12403
// Function ID: 12404
// Name: useIsParentExperience
// Dependencies: [8366, 8303, 2]
// Exports: default

// Module 12403 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8303 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8366 */;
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
