// Module ID: 17483
// Function ID: 17484
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8276, 8278, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17483 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8278 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8276 */;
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
