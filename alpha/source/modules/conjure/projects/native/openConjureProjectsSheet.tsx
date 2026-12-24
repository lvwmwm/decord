// Module ID: 15042
// Function ID: 15043
// Name: openConjureProjectsSheet
// Dependencies: [5552, 15043, 11269, 5834, 15046, 2128, 2]
// Exports: default

// Module 15042 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11269 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15043 */;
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
  obj2.openLazy(asyncRequire(15046, dependencyMap.paths), "ConjureProjectsSheet");
};
