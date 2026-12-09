// Module ID: 14557
// Function ID: 14558
// Name: openConjureProjectsSheet
// Dependencies: [5387, 14558, 10784, 5634, 14561, 2125, 2]
// Exports: default, showConjureProjectsSheet

// Module 14557 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10784 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14558 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;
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
  obj2.openLazy(asyncRequire(14561, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14561, dependencyMap.paths), "ConjureProjectsSheet");
}
