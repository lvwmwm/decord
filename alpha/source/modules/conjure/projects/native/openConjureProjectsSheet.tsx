// Module ID: 14728
// Function ID: 14729
// Name: openConjureProjectsSheet
// Dependencies: [5489, 14729, 10943, 5740, 14732, 2126, 2]
// Exports: default

// Module 14728 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10943 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14729 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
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
  obj2.openLazy(asyncRequire(14732, dependencyMap.paths), "ConjureProjectsSheet");
};
