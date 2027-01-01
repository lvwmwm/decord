// Module ID: 15333
// Function ID: 15334
// Name: useConjureProjectInteractiveTargets
// Dependencies: [32, 19, 8053, 8009, 8065, 8006, 11052, 5581, 8012, 504, 11061, 11154, 1114, 4499, 5405, 2]
// Exports: getConjureInteractiveTargetLabel, resolveActiveFrameTarget, useConjureSurfaceOrderDraft

// Module 15333 (useConjureProjectInteractiveTargets)
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 8012 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8053 */;
import conjurePinnableProject from "conjurePinnableProject" /* 11052 */;
import conjurePreviewConnection from "conjurePreviewConnection" /* 11154 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore" /* 8009 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8065 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, map, view;

function buildConjureInteractiveTargets(project, views, previewAppChannels, stateFromStores2) {
  if (null == project) {
    return { interactiveTargets: [], frameTargets: [] };
  } else {
    const obj4 = conjurePinnableProject;
    let result = obj4.projectHasFrameSurface(project);
    if (!result) {
      const tmp = null != views && views.length > 0;
      result = tmp;
    }
    const items = [];
    const tmp7Result = conjurePinnableProject;
    const projectHasBotSurfaceResult = tmp7Result.projectHasBotSurface(project);
    if (result) {
      items.push("frame");
    }
    if (projectHasBotSurfaceResult) {
      items.push("bot");
    }
    if (0 === items.length) {
      return { interactiveTargets: [], frameTargets: [] };
    } else {
      const items1 = [EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL];
      const tmp7Result3 = conjurePreviewTargets;
      const previewTargetsResult = tmp7Result3.previewTargets(items, items1, previewAppChannels, views);
      const found = previewTargetsResult.filter((mode) => "frame" === mode.mode || "bot" === mode.mode);
      const tmp7Result4 = conjurePreviewTargets;
      const orderPreviewTargetsResult = tmp7Result4.orderPreviewTargets(found, stateFromStores2);
      const found1 = orderPreviewTargetsResult.filter((mode) => "frame" === mode.mode || "bot" === mode.mode);
      const obj3 = { interactiveTargets: found1, frameTargets: found1.filter((mode) => "frame" === mode.mode) };
      return obj3;
    }
  }
}
function useConjureProjectInteractiveTargets(id, arg1) {
  let views;
  _require = id;
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  if (id == null) {
    id = null;
  }
  let flag;
  if (arg1 != null) {
    flag = arg1.connect;
  }
  if (flag == null) {
    flag = true;
  }
  let obj = views;
  const items = [flag, id];
  const effect = views.useEffect(() => {
    const tmp = flag && null != id;
    if (tmp) {
      ensureConnection(id);
    }
  }, items);
  let obj2 = require("get initialized");
  const items1 = [ConjurePublishStatusStore];
  const items2 = [id];
  const stateFromStores = obj2.useStateFromStores(items1, () => {
    let publishStatus = null;
    if (null != id) {
      publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
    }
    return publishStatus;
  }, items2);
  const items3 = [ConjureLastPublishStatusStore];
  const items4 = [id];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items3, () => {
    let publishStatus = null;
    if (null != id) {
      publishStatus = ConjureLastPublishStatusStore.getPublishStatus(tmp);
    }
    return publishStatus;
  }, items4);
  const items5 = [ConjurePreviewSurfaceOrderStore];
  const items6 = [id];
  const obj4 = require("get initialized");
  const stateFromStores2 = obj4.useStateFromStores(items5, () => {
    let order = null;
    if (null != id) {
      order = ConjurePreviewSurfaceOrderStore.getOrder(tmp);
    }
    return order;
  }, items6);
  let tmp7 = id;
  const resolveFallbackConjurePublishStatus = require("ConjurePublishTypes").resolveFallbackConjurePublishStatus;
  const tmp6 = require("ConjurePublishTypes");
  if (id == null) {
    tmp7 = null;
  }
  const fallbackConjurePublishStatus = resolveFallbackConjurePublishStatus(stateFromStores, stateFromStores1, tmp7, null);
  let tmp9;
  if (fallbackConjurePublishStatus != null) {
    views = fallbackConjurePublishStatus.views;
    if (views != null) {
      tmp9 = views.views;
    }
  }
  views = tmp9;
  let previewAppChannels;
  if (stateFromStores != null) {
    previewAppChannels = stateFromStores.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores1 != null) {
      previewAppChannels1 = stateFromStores1.previewAppChannels;
    }
    previewAppChannels = previewAppChannels1;
  }
  const items7 = [id, tmp9, previewAppChannels, stateFromStores2];
  const memo = obj.useMemo(() => buildConjureInteractiveTargets(id, views, previewAppChannels, stateFromStores2), items7);
  const interactiveTargets = memo.interactiveTargets;
  const items8 = [id, stateFromStores2];
  const obj5 = {
    interactiveTargets,
    frameTargets: memo.frameTargets,
    surfaceOrder: stateFromStores2,
    canReorder: interactiveTargets.length >= 2,
    saveOrder: obj.useCallback((arr) => {
      if (null != id) {
        const obj = conjurePreviewTargets;
        const result = obj.mergePreviewTargetOrder(stateFromStores2, arr);
        const obj2 = conjurePreviewConnection;
        const result1 = obj2.savePreviewSurfaceOrder(tmp, result);
        ensureConnection(id);
      }
    }, items8)
  };
  return obj5;
}
const ensureConnection = ConjureConnectionStore.ensureConnection;
let result = size.fileFinishedImporting("modules/conjure/rail/useConjureProjectInteractiveTargets.tsx");

export default useConjureProjectInteractiveTargets;
export { buildConjureInteractiveTargets };
export function resolveActiveFrameTarget(frameTargets, arg1, arg2) {
  let closure_0 = arg1;
  let closure_1 = arg2;
  if (0 === frameTargets.length) {
    return null;
  } else {
    if (null != arg1) {
      const found = frameTargets.find((item) => {
        const obj = conjurePreviewTargets;
        return obj.previewTargetKey(item) === closure_0;
      });
      if (null != found) {
        return found;
      }
    }
    if (null != arg2) {
      const found1 = frameTargets.find((view) => {
        view = view.view;
        let id;
        if (view != null) {
          id = view.id;
        }
        return id === closure_1 || view.appChannel === tmp2;
      });
      if (null != found1) {
        return found1;
      }
    }
    return frameTargets[0];
  }
}
export function getConjureInteractiveTargetLabel(mode, name) {
  if ("bot" === mode.mode) {
    const intl = intl3.intl;
    return intl.string(_modDef4499.aNGe6r);
  } else if (null != mode.view) {
    return mode.view.name;
  } else if (null != mode.appChannel) {
    const _HermesInternal = HermesInternal;
    return "#" + mode.appChannel;
  } else {
    let trimmed = name.trim();
    if ("" === trimmed) {
      const obj = conjurePreviewTargets;
      trimmed = obj.getPreviewTargetLabel(mode);
    }
    return trimmed;
  }
}
export function useConjureSurfaceOrderDraft(project) {
  let memo;
  let tmp3;
  const tmp = useConjureProjectInteractiveTargets(project);
  const interactiveTargets = tmp.interactiveTargets;
  const saveOrder = tmp.saveOrder;
  let obj = memo;
  const tmp2 = _slicedToArray(memo.useState(null), 2);
  [tmp3, _slicedToArray] = tmp2;
  let items = [interactiveTargets];
  memo = memo.useMemo(() => {
    const mapped = interactiveTargets.map((item) => {
      const obj = project(saveOrder[8]);
      return obj.previewTargetKey(item);
    });
    const sorted = mapped.sort();
    return sorted.join("\0");
  }, items);
  const items1 = [interactiveTargets];
  const memo1 = memo.useMemo(() => {
    map = new Map(interactiveTargets.map((item) => {
      const items = [, ];
      const obj = project(saveOrder[8]);
      items[0] = obj.previewTargetKey(item);
      items[1] = item;
      return items;
    }));
    return map;
  }, items1);
  let keys = null;
  if (null != tmp3) {
    keys = null;
    if (tmp3.signature === memo) {
      keys = tmp3.keys;
    }
  }
  const items2 = [keys, interactiveTargets, memo1];
  const memo2 = obj.useMemo(() => {
    if (null == keys) {
      return interactiveTargets;
    } else {
      const items = [];
      for (const item10008 of tmp) {
        let value = memo1.get(item10008);
        if (null != value) {
          let arr = items.push(tmp6);
        }
        continue;
      }
      return items;
    }
  }, items2);
  const items3 = [memo, memo2, project.name];
  const items4 = [memo2, saveOrder];
  const callback = obj.useCallback((arg0, arg1) => {
    let obj = conjurePreviewTargets;
    const movePreviewTargetResult = obj.movePreviewTarget(memo2, arg0, arg1);
    const obj2 = {
      signature: memo,
      keys: movePreviewTargetResult.map((item) => {
        const obj = project(saveOrder[8]);
        return obj.previewTargetKey(item);
      })
    };
    _slicedToArray(obj2);
    if (null != memo2[arg0]) {
      let name;
      const AccessibilityAnnouncer = tmp2(5405).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl2 = tmp2(1114).intl;
      const formatToPlainString = intl2.formatToPlainString;
      const str4 = project.name;
      const ycJyGw = _modDef4499.ycJyGw;
      const tmp7 = importDefault;
      if ("bot" === memo2[arg0].mode) {
        const intl = tmp2(1114).intl;
        name = intl.string(tmp7(4499).aNGe6r);
      } else if (null != memo2[arg0].view) {
        name = tmp.view.name;
      } else if (null != memo2[arg0].appChannel) {
        const _HermesInternal = HermesInternal;
        name = "#" + tmp.appChannel;
      } else {
        name = str4.trim();
        if ("" === name) {
          const tmp2Result = conjurePreviewTargets;
          name = tmp2Result.getPreviewTargetLabel(tmp);
        }
      }
      const obj3 = { label: name, position: arg1 + 1, total: movePreviewTargetResult.length };
      announce(formatToPlainString(ycJyGw, obj3), "polite");
    }
  }, items3);
  let obj2 = {
    orderedTargets: memo2,
    move: callback,
    save: obj.useCallback(() => {
      saveOrder(memo2.map((item) => {
        const obj = project(saveOrder[8]);
        return obj.previewTargetKey(item);
      }));
    }, items4)
  };
  return obj2;
}
