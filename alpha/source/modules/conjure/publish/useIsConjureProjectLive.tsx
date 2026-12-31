// Module ID: 11073
// Function ID: 11074
// Name: useIsConjureProjectLive
// Dependencies: [8005, 11059, 504, 2]
// Exports: default, isConjureProjectLive

// Module 11073 (useIsConjureProjectLive)
import ConjurePublishTypes from "ConjurePublishTypes" /* 11059 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/useIsConjureProjectLive.tsx");

export default function useIsConjureProjectLive(id) {
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  let tmp2 = id;
  const items = [ConjurePublishStatusStore];
  const items1 = [id];
  const obj = id(504);
  let stateFromStores = obj.useStateFromStores(items, () => {
    let tmp2 = null;
    if (null != id) {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      if (publishState == null) {
        publishState = null;
      }
      tmp2 = publishState;
    }
    return tmp2;
  }, items1);
  let flag = false;
  const obj2 = ConjurePublishStatusStore;
  if (null != id) {
    let isConjureLiveResult;
    if (stateFromStores == null) {
      let publishStatus = obj2.getPublishStatus(id.id);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      stateFromStores = publishState;
    }
    if (stateFromStores == null) {
      stateFromStores = null;
    }
    if (null != stateFromStores) {
      const tmp2Result = tmp2(11059);
      isConjureLiveResult = tmp2Result.isConjureLive(stateFromStores);
    } else {
      const supported_surfaces = id.supported_surfaces;
      let num;
      if (supported_surfaces != null) {
        num = supported_surfaces.length;
      }
      if (num == null) {
        num = 0;
      }
      isConjureLiveResult = num > 0;
    }
    flag = isConjureLiveResult;
  }
  return flag;
};
export function isConjureProjectLive(project, publishState) {
  if (null == project) {
    return false;
  } else {
    let isConjureLiveResult;
    let tmp4 = publishState;
    if (publishState == null) {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
      publishState = undefined;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      tmp4 = publishState;
    }
    if (tmp4 == null) {
      tmp4 = null;
    }
    if (null != tmp4) {
      const obj = ConjurePublishTypes;
      isConjureLiveResult = obj.isConjureLive(tmp4);
    } else {
      const supported_surfaces = project.supported_surfaces;
      let num;
      if (supported_surfaces != null) {
        num = supported_surfaces.length;
      }
      if (num == null) {
        num = 0;
      }
      isConjureLiveResult = num > 0;
    }
    return isConjureLiveResult;
  }
}
