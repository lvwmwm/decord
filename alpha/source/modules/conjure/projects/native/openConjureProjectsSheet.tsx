// Module ID: 14868
// Function ID: 14869
// Name: openConjureProjectsSheet
// Dependencies: [5453, 14869, 11107, 5736, 14872, 2127, 2]
// Exports: default

// Module 14868 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11107 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14869 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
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
  obj2.openLazy(asyncRequire(14872, dependencyMap.paths), "ConjureProjectsSheet");
};
