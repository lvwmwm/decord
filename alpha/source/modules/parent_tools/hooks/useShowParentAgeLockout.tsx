// Module ID: 17509
// Function ID: 17510
// Name: useShowParentAgeLockout
// Dependencies: [17507, 13179, 8579, 2]
// Exports: default

// Module 17509 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8579 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 13179 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 17507 */;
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
