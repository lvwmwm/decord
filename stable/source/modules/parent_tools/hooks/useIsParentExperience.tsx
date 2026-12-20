// Module ID: 12614
// Function ID: 12615
// Name: useIsParentExperience
// Dependencies: [8409, 8346, 2]
// Exports: default

// Module 12614 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8346 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8409 */;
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
