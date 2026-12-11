// Module ID: 16913
// Function ID: 16914
// Name: useShowParentAgeLockout
// Dependencies: [16911, 12596, 8403, 2]
// Exports: default

// Module 16913 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8403 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12596 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 16911 */;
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
