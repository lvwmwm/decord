// Module ID: 15048
// Function ID: 15049
// Name: openConjureProjectsSheet
// Dependencies: [5552, 15049, 11270, 5834, 15052, 2128, 2]
// Exports: default

// Module 15048 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11270 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15049 */;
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
  obj2.openLazy(asyncRequire(15052, dependencyMap.paths), "ConjureProjectsSheet");
};
