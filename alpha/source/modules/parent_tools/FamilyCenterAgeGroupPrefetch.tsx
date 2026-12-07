// Module ID: 17532
// Function ID: 17533
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8277, 8279, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17532 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8279 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8277 */;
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
