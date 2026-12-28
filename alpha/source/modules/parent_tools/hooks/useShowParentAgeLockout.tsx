// Module ID: 17400
// Function ID: 17401
// Name: useShowParentAgeLockout
// Dependencies: [17398, 13089, 8582, 2]
// Exports: default

// Module 17400 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8582 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 13089 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 17398 */;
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
