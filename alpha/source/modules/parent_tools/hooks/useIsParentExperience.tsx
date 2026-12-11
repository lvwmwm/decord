// Module ID: 12579
// Function ID: 12580
// Name: useIsParentExperience
// Dependencies: [8398, 8335, 2]
// Exports: default

// Module 12579 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8335 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8398 */;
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
