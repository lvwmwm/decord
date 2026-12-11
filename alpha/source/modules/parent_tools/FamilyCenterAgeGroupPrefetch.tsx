// Module ID: 17613
// Function ID: 17614
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8336, 8338, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17613 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8338 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8336 */;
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
