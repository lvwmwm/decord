// Module ID: 12812
// Function ID: 12813
// Name: useIsParentExperience
// Dependencies: [8492, 8428, 2]
// Exports: default

// Module 12812 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8428 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8492 */;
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
