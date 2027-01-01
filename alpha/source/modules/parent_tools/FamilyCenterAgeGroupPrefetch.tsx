// Module ID: 18236
// Function ID: 18237
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8517, 8520, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 18236 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8520 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8517 */;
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
