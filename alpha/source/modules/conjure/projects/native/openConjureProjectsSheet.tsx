// Module ID: 14479
// Function ID: 14480
// Name: openConjureProjectsSheet
// Dependencies: [5370, 14480, 10725, 5616, 14483, 2124, 2]
// Exports: default, showConjureProjectsSheet

// Module 14479 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10725 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14480 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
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
  obj2.openLazy(asyncRequire(14483, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14483, dependencyMap.paths), "ConjureProjectsSheet");
}
