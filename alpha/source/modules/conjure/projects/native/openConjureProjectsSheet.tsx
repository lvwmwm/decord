// Module ID: 14913
// Function ID: 14914
// Name: openConjureProjectsSheet
// Dependencies: [5453, 14914, 11150, 5736, 14917, 2127, 2]
// Exports: default

// Module 14913 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11150 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14914 */;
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
  obj2.openLazy(asyncRequire(14917, dependencyMap.paths), "ConjureProjectsSheet");
};
