// Module ID: 14726
// Function ID: 14727
// Name: openConjureProjectsSheet
// Dependencies: [5489, 14727, 10941, 5740, 14730, 2126, 2]
// Exports: default

// Module 14726 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10941 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14727 */;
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
  obj2.openLazy(asyncRequire(14730, dependencyMap.paths), "ConjureProjectsSheet");
};
