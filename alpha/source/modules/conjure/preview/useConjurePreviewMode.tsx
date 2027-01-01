// Module ID: 19629
// Function ID: 19630
// Name: useConjurePreviewMode
// Dependencies: [32, 19, 502, 504, 19630, 11101, 7836, 12378, 8011, 8012, 8010, 5581, 8040, 2]
// Exports: useConjurePreviewMode

// Module 19629 (useConjurePreviewMode)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8010 */;
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 8011 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 8012 */;
import leaveFrame from "leaveFrame" /* 8040 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let closure_6 = [];
let closure_7 = [];
let result = size.fileFinishedImporting("modules/conjure/preview/useConjurePreviewMode.tsx");

export function useConjurePreviewMode(applicationId) {
  let appChannel;
  let data2;
  let declaredActivity;
  let initialSelection;
  let installScope;
  let isLoading;
  let mode;
  let onSelectionChange;
  let ownerAuthorizationRevoked;
  let previewApplicationId;
  let previewMode;
  let previewSupportedSurfaces;
  let previewSurfaceOrderReady;
  let testAppAuthorizationMissing;
  let tmp19;
  let tmp20;
  let tmp22;
  let tmp23;
  let view;
  const f121924 = () => ({ appId: applicationId, order, settled: previewSurfaceOrderReady });
  applicationId = applicationId.applicationId;
  ({ previewApplicationId, declaredActivity, previewSupportedSurfaces } = applicationId);
  let flag = applicationId.mainCardOnly;
  ({ installScope, ownerAuthorizationRevoked, testAppAuthorizationMissing } = applicationId);
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = applicationId.supportsOverlay;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let previewAppChannels = applicationId.previewAppChannels;
  if (previewAppChannels === undefined) {
    previewAppChannels = previewSurfaceOrderReady;
  }
  let previewViews = applicationId.previewViews;
  if (previewViews === undefined) {
    previewViews = mode;
  }
  ({ previewSurfaceOrderReady, initialSelection, onSelectionChange } = applicationId);
  previewSurfaceOrderReady = undefined;
  mode = undefined;
  let first1;
  let first2;
  let first3;
  let ref;
  let closure_12;
  let result2;
  let memo;
  let order;
  let memo1;
  let frameSurface;
  let id1;
  if (previewSurfaceOrderReady == null) {
    previewSurfaceOrderReady = null != order;
  }
  let obj = order;
  mode = undefined;
  const useState = order.useState;
  if (initialSelection != null) {
    mode = initialSelection.mode;
  }
  if (mode == null) {
    mode = null;
  }
  let tmp2 = previewViews;
  const tmp3 = previewViews(useState(mode), 2);
  mode = tmp3[0];
  let tmp5 = tmp3[1];
  let frameSurface1;
  const useState2 = obj.useState;
  if (initialSelection != null) {
    frameSurface1 = initialSelection.frameSurface;
  }
  if (frameSurface1 == null) {
    frameSurface1 = null;
  }
  const tmp2Result = tmp2(useState2(frameSurface1), 2);
  first1 = tmp2Result[0];
  let appChannel1;
  const useState3 = obj.useState;
  if (initialSelection != null) {
    appChannel1 = initialSelection.appChannel;
  }
  if (appChannel1 == null) {
    appChannel1 = null;
  }
  const tmp2Result5 = tmp2(useState3(appChannel1), 2);
  first2 = tmp2Result5[0];
  let view1;
  const useState4 = obj.useState;
  if (initialSelection != null) {
    view1 = initialSelection.view;
  }
  if (view1 == null) {
    view1 = null;
  }
  const tmp2Result6 = tmp2(useState4(view1), 2);
  first3 = tmp2Result6[0];
  [tmp19, tmp20] = tmp2(obj.useState(applicationId), 2);
  tmp2(obj.useState(applicationId), 2);
  [tmp22, tmp23] = tmp2(obj.useState(f121924), 2);
  tmp2(obj.useState(f121924), 2);
  if (tmp19 !== applicationId) {
    tmp20(applicationId);
    const obj2 = { appId: applicationId, order, settled: previewSurfaceOrderReady };
    tmp23(obj2);
    if (null != tmp19) {
      let mode1;
      if (initialSelection != null) {
        mode1 = initialSelection.mode;
      }
      if (mode1 == null) {
        mode1 = null;
      }
      tmp5(mode1);
      let frameSurface2;
      if (initialSelection != null) {
        frameSurface2 = initialSelection.frameSurface;
      }
      if (frameSurface2 == null) {
        frameSurface2 = null;
      }
      tmp2Result[1](frameSurface2);
      let appChannel2;
      if (initialSelection != null) {
        appChannel2 = initialSelection.appChannel;
      }
      if (appChannel2 == null) {
        appChannel2 = null;
      }
      tmp2Result5[1](appChannel2);
      let view2;
      if (initialSelection != null) {
        view2 = initialSelection.view;
      }
      if (view2 == null) {
        view2 = null;
      }
      tmp2Result6[1](view2);
    }
  } else {
    let settled = tmp22.settled;
    if (!settled) {
      settled = !previewSurfaceOrderReady && order === tmp22.order;
    }
    if (!settled) {
      const obj3 = { appId: applicationId, order, settled: previewSurfaceOrderReady };
      tmp23(obj3);
    }
  }
  ref = obj.useRef(onSelectionChange);
  const layoutEffect = obj.useLayoutEffect(() => {
    ref.current = onSelectionChange;
  });
  const items = [mode, first1, first2, first3];
  const effect = obj.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      const obj = { mode, frameSurface: first1, appChannel: first2, view: first3 };
      current(obj);
    }
  }, items);
  let tmp38 = null;
  if (null != previewApplicationId) {
    tmp38 = null;
    if (previewApplicationId === applicationId) {
      tmp38 = previewApplicationId;
    }
  }
  const items1 = [onSelectionChange];
  const obj4 = applicationId(previewAppChannels[3]);
  const stateFromStores = obj4.useStateFromStores(items1, () => onSelectionChange.getId());
  const tmp42 = previewSupportedSurfaces(previewAppChannels[4]);
  const applicationWidgetConfig = tmp42(stateFromStores, tmp38).applicationWidgetConfig;
  let surfaces;
  if (applicationWidgetConfig != null) {
    surfaces = applicationWidgetConfig.surfaces;
  }
  const tmp39Result = applicationId(previewAppChannels[5]);
  let result = tmp39Result.profileSurfaceAvailability(surfaces);
  const tmp46 = null != tmp38 && (flag ? result.hasMainCard : result.hasAny);
  const useApplication = applicationId(previewAppChannels[6]).useApplication;
  applicationId(previewAppChannels[6]);
  const data = useApplication(previewApplicationId).data;
  let tmp49 = null != previewApplicationId;
  if (tmp49) {
    let id;
    if (data != null) {
      const bot = data.bot;
      if (bot != null) {
        id = bot.id;
      }
    }
    tmp49 = null != id;
  }
  const useApplication2 = applicationId(previewAppChannels[6]).useApplication;
  applicationId(previewAppChannels[6]);
  const application2 = useApplication2(applicationId);
  ({ data: data2, isLoading } = application2);
  if (!declaredActivity) {
    const tmp39Result10 = applicationId(previewAppChannels[7]);
    declaredActivity = tmp39Result10.canLaunchContextlessFrame(data2);
  }
  const obj5 = { legacy: { hasFrame: declaredActivity, hasProfileWidget: tmp46, hasBotDm: tmp49 }, widgetResolvable: null != tmp38, botDmResolvable: tmp49 };
  const tmp39Result11 = applicationId(previewAppChannels[5]);
  const result1 = tmp39Result11.previewCapabilitiesFromSurfaces(previewSupportedSurfaces, obj5);
  closure_12 = tmp56;
  const obj6 = { installScope, hasFrame: result1.hasFrame || previewViews.length > 0, hasOverlay: flag2, ownerAuthorizationRevoked, testAppAuthorizationMissing };
  const previewModeAvailability = applicationId(previewAppChannels[5]).previewModeAvailability;
  applicationId(previewAppChannels[5]);
  let merged = Object.assign(result1);
  result2 = previewModeAvailability(obj6);
  const items2 = [previewSupportedSurfaces, previewViews];
  memo = obj.useMemo(() => {
    const obj = conjurePreviewFrameSurfaces;
    return obj.builderPreviewFrameSurfaceOptions(previewSupportedSurfaces, previewViews);
  }, items2);
  if (tmp22.appId === applicationId) {
    order = tmp22.order;
  }
  const items3 = [result2.modes, memo, previewAppChannels, previewViews, order];
  memo1 = obj.useMemo(() => {
    const orderPreviewTargets = conjurePreviewTargets.orderPreviewTargets;
    conjurePreviewTargets;
    const obj = conjurePreviewTargets;
    return orderPreviewTargets(obj.previewTargets(result2.modes, memo, previewAppChannels, previewViews), order);
  }, items3);
  const items4 = [result2, memo1];
  const memo2 = obj.useMemo(() => {
    const obj = { defaultMode: mode };
    const merged = Object.assign(result2);
    const first = memo1[0];
    mode = undefined;
    const tmp = result2;
    if (first != null) {
      mode = first.mode;
    }
    if (mode == null) {
      mode = tmp.defaultMode;
    }
    return obj;
  }, items4);
  const items5 = [memo1];
  const memo3 = obj.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.firstFramePreviewTarget(memo1);
  }, items5);
  const obj7 = { frameSurface: first1, appChannel: first2, view: first3 };
  const tmp39Result13 = applicationId(previewAppChannels[8]);
  const previewFrameTarget = tmp39Result13.resolvePreviewFrameTarget(obj7, memo, previewAppChannels, previewViews, memo3);
  frameSurface = previewFrameTarget.frameSurface;
  ({ view, appChannel } = previewFrameTarget);
  id1 = undefined;
  if (view != null) {
    id1 = view.id;
  }
  if (id1 == null) {
    id1 = appChannel;
  }
  const items6 = [id1];
  const items7 = [applicationId, frameSurface, id1];
  const memo4 = obj.useMemo(() => {
    let tmp2;
    if (null != id1) {
      tmp2 = { customId: tmp };
      const obj = { customId: tmp };
    }
    return tmp2;
  }, items6);
  const effect1 = obj.useEffect(() => {
    if (null != applicationId) {
      const obj = conjurePreviewSurface;
      const result = obj.setConjureBuilderPreviewShownFrame(tmp, frameSurface, id1);
    }
  }, items7);
  const items8 = [applicationId, previewViews.length > 0, previewViews, previewAppChannels, memo];
  const effect2 = obj.useEffect(() => {
    let hasItem;
    let mapped;
    if (null != mapped) {
      if (closure_12) {
        mapped = previewViews.map((id) => id.id);
      } else {
        mapped = hasItem;
        if (hasItem.length <= 1) {
          mapped = [];
        }
      }
      let obj = memo;
      let closure_1 = memo.map(applicationId(previewAppChannels[8]).previewFrameLaunchType);
      let tmp5 = !tmp12;
      if (tmp5) {
        hasItem = 0 === mapped.length || obj.includes(tmp3(tmp4[11]).EmbeddedSurfaceType.MAIN);
        tmp5 = hasItem;
      }
      hasItem = tmp5;
      function _loop(iter) {
        let closure_0 = iter;
        const obj = conjurePreviewSurface;
        const conjurePreviewFrameCustomId = obj.getConjurePreviewFrameCustomId(iter);
        if (null != conjurePreviewFrameCustomId) {
          hasItem = mapped.includes(conjurePreviewFrameCustomId);
        } else if (iter.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
          hasItem = !closure_12;
        }
        if (hasItem) {
          hasItem = closure_1.some((item) => item === surface.surface.type);
        }
        if (!hasItem) {
          const tmpResult = leaveFrame;
          tmpResult.leaveFrame(iter.id);
        }
      }
      const tmp3Result = applicationId(previewAppChannels[10]);
      const conjureBuilderPreviewFrames = tmp3Result.getConjureBuilderPreviewFrames(tmp);
      const iter = conjureBuilderPreviewFrames[Symbol.iterator]();
      while (iter !== undefined) {
        let _loopResult = _loop(iter.next());
        continue;
      }
    }
  }, items8);
  const obj8 = { availability: memo2, isResolving: null != applicationId && isLoading && null == data2, activeMode: previewMode, setMode: tmp5, frameSurface, frameSurfaceOptions: memo, setFrameSurface: tmp2Result[1], appChannel, setAppChannel: tmp2Result5[1], view, setView: tmp2Result6[1], frameLaunchParams: memo4, widgetApplicationId: tmp38 };
  previewMode = null;
  if (!(null != applicationId && isLoading && null == data2)) {
    const tmp39Result14 = applicationId(previewAppChannels[5]);
    previewMode = tmp39Result14.resolvePreviewMode(mode, memo2);
  }
  return obj8;
}
