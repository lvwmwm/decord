// Module ID: 18468
// Function ID: 18469
// Name: useConjureGuildUnreadSummary
// Dependencies: [19, 5434, 5425, 6101, 504, 7818, 7813, 2]
// Exports: default

// Module 18468 (useConjureGuildUnreadSummary)
import ReadStateConstants from "ReadStateConstants" /* 6101 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import react from "react" /* 19 */;
import ReadStateStore from "ReadStateStore" /* 5434 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

let resourceIds;

const ReadStateTypes = ReadStateConstants.ReadStateTypes;
let result = size.fileFinishedImporting("modules/conjure/chat/useConjureGuildUnreadSummary.tsx");

export default function useConjureGuildUnreadSummary(arg0) {
  let constants;
  let stateFromStoresArray;
  let obj = stateFromStoresArray(504);
  const items = [ReadStateStore, ConjureProjectStore];
  stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    let project;
    resourceIds = resourceIds.getResourceIds(constants.CONJURING_PROJECT);
    const found = resourceIds.filter((item) => {
      let result = null == project.getProject(item);
      if (result) {
        const obj = stateFromStoresArray(closure_1_1[5]);
        result = obj.isConjureProjectUnread(item);
      }
      return result;
    });
    return found.sort();
  }, []);
  const items1 = [stateFromStoresArray];
  const effect = react.useEffect(() => {
    if (stateFromStoresArray.length > 0) {
      const obj = ConjureActionCreators;
      const missingConjureProjects = obj.loadMissingConjureProjects(tmp);
    }
  }, items1);
  const obj2 = stateFromStoresArray(7818);
  return obj2.useConjureUnreadSummary(arg0);
};
