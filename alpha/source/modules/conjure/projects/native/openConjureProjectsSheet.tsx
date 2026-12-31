// Module ID: 15201
// Function ID: 15202
// Name: openConjureProjectsSheet
// Dependencies: [5552, 11540, 11045, 5835, 15202, 2128, 2]
// Exports: default

// Module 15201 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11045 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 11540 */;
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
  obj2.openLazy(asyncRequire(15202, dependencyMap.paths), "ConjureProjectsSheet");
};
