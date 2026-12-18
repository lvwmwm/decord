// Module ID: 17925
// Function ID: 17926
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8444, 8447, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17925 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8447 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8444 */;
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
