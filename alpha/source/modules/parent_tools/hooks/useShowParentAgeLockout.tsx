// Module ID: 16894
// Function ID: 16895
// Name: useShowParentAgeLockout
// Dependencies: [16892, 12579, 8398, 2]
// Exports: default

// Module 16894 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8398 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12579 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 16892 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useShowParentAgeLockout.tsx");

export default function useShowParentAgeLockout() {
  const obj = ParentAgeAssuranceExperimentDefault;
  let enabled = obj.useConfig({ location: "family_center_age_gate" }).enabled;
  const tmp = useIsParentExperienceDefault();
  const tmp2 = useIsInAdultAgeGroupDefault();
  if (enabled) {
    enabled = tmp;
  }
  if (enabled) {
    enabled = !tmp2;
  }
  return enabled;
};
