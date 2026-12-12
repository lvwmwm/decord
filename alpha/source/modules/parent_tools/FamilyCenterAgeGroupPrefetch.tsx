// Module ID: 17672
// Function ID: 17673
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8346, 8348, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17672 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8348 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8346 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeGroupPrefetch.tsx");

export function prefetchFamilyCenterAgeGroup() {
  if (null == FamilyCenterStore.getAgeGroup()) {
    if (!FamilyCenterStore.isLoading()) {
      if (FamilyCenterStore.canRefetch()) {
        const obj2 = FamilyCenterActionCreatorsDefault;
        obj2.initialPageLoad();
      }
    }
  }
}
