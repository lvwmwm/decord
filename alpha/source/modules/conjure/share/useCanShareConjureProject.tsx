// Module ID: 19535
// Function ID: 19536
// Name: useCanShareConjureProject
// Dependencies: [7991, 5552, 8050, 7999, 504, 11049, 2]
// Exports: default

// Module 19535 (useCanShareConjureProject)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11049 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7991 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8050 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require;

const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const result = size.fileFinishedImporting("modules/conjure/share/useCanShareConjureProject.tsx");

export default function useCanShareConjureProject(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjureProjectStore, ConjureLastIntegrationStatusStore, ConjurePublishStatusStore, ConjureLastPublishStatusStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStoresObject(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp);
    }
    const resolveFallbackConjurePublishStatus = ConjurePublishTypes.resolveFallbackConjurePublishStatus;
    ConjurePublishTypes;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
    const fallbackConjurePublishStatus = resolveFallbackConjurePublishStatus(publishStatus, ConjureLastPublishStatusStore.getPublishStatus(tmp), project, integrationStatus);
    let publishState;
    if (fallbackConjurePublishStatus != null) {
      publishState = fallbackConjurePublishStatus.publishState;
    }
    let canShare = null != project && null != publishState;
    const tmp11 = null != project && isProjectOwner(project);
    if (canShare) {
      let isConjureLiveResult;
      if (tmp11) {
        isConjureLiveResult = "nothing_built" !== publishState;
      } else {
        const tmp5Result = ConjurePublishTypes;
        isConjureLiveResult = tmp5Result.isConjureLive(publishState);
      }
      canShare = isConjureLiveResult;
    }
    return { canShare };
  }, items1);
};
