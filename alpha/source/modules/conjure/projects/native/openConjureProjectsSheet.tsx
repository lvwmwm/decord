// Module ID: 14635
// Function ID: 14636
// Name: openConjureProjectsSheet
// Dependencies: [5423, 14636, 10839, 5671, 14639, 2125, 2]
// Exports: default

// Module 14635 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10839 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14636 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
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
  obj2.openLazy(asyncRequire(14639, dependencyMap.paths), "ConjureProjectsSheet");
};
