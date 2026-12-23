// Module ID: 15032
// Function ID: 15033
// Name: openConjureProjectsSheet
// Dependencies: [5552, 15033, 11266, 5834, 15036, 2128, 2]
// Exports: default

// Module 15032 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11266 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15033 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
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
  obj2.openLazy(asyncRequire(15036, dependencyMap.paths), "ConjureProjectsSheet");
};
