// Module ID: 18323
// Function ID: 18324
// Name: useConjureGuildUnreadSummary
// Dependencies: [19, 5379, 5370, 6046, 504, 7757, 7755, 2]
// Exports: default

// Module 18323 (useConjureGuildUnreadSummary)
import ReadStateConstants from "ReadStateConstants" /* 6046 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7755 */;
import react from "react" /* 19 */;
import ReadStateStore from "ReadStateStore" /* 5379 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
import size from "module_2" /* 2 */;

let resourceIds;

const ReadStateTypes = ReadStateConstants.ReadStateTypes;
let result = size.fileFinishedImporting("modules/conjure/chat/useConjureGuildUnreadSummary.tsx");

export default function useConjureGuildUnreadSummary(arg0) {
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
  const obj2 = stateFromStoresArray(7757);
  return obj2.useConjureUnreadSummary(arg0);
};
