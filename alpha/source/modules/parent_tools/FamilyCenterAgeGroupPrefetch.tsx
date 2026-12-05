// Module ID: 17405
// Function ID: 17406
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8305, 8307, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17405 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8307 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8305 */;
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
