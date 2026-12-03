// Module ID: 14346
// Function ID: 14347
// Name: openConjureProjectsSheet
// Dependencies: [5338, 14347, 10607, 5581, 14350, 2123, 2]
// Exports: default, showConjureProjectsSheet

// Module 14346 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10607 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14347 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5338 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/projects/native/openConjureProjectsSheet.tsx");

export default function openConjureProjectsSheet() {
  if ("success" === ConjureProjectStore.getOwnedProjectsFetchState()) {
    const obj = useConjureProjectGroups;
    if (0 === obj.getListedConjureProjects().length) {
      openConjureHomeScreenDefault();
    }
  }
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(14350, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14350, dependencyMap.paths), "ConjureProjectsSheet");
}
