// Module ID: 17391
// Function ID: 17392
// Name: useShowParentAgeLockout
// Dependencies: [17389, 13087, 8581, 2]
// Exports: default

// Module 17391 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8581 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 13087 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 17389 */;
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
