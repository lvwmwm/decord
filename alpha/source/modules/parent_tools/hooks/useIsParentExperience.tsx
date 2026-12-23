// Module ID: 13077
// Function ID: 13078
// Name: useIsParentExperience
// Dependencies: [8577, 8513, 2]
// Exports: default

// Module 13077 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8513 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8577 */;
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
