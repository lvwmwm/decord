// Module ID: 19518
// Function ID: 19519
// Name: useConjurePreviewMode
// Dependencies: [32, 19, 502, 504, 19519, 11086, 7835, 13610, 8003, 8002, 5581, 8027, 2]
// Exports: useConjurePreviewMode

// Module 19518 (useConjurePreviewMode)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 8003 */;
import leaveFrame from "leaveFrame" /* 8027 */;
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
  let first1;
  let first2;
  let initialSelection;
  let installScope;
  let isLoading;
  let onSelectionChange;
  let ownerAuthorizationRevoked;
  let previewApplicationId;
  let previewMode;
  let previewSupportedSurfaces;
  let testAppAuthorizationMissing;
  let view;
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
    previewAppChannels = first1;
  }
  let previewViews = applicationId.previewViews;
  if (previewViews === undefined) {
    previewViews = first2;
  }
  ({ initialSelection, onSelectionChange } = applicationId);
  first1 = undefined;
  first2 = undefined;
  let first3;
  let ref;
  let closure_10;
  let memo;
  let frameSurface;
  let id1;
  let obj = onSelectionChange;
  let mode;
  const useState = onSelectionChange.useState;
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
  const tmp2Result4 = tmp2(useState3(appChannel1), 2);
  first2 = tmp2Result4[0];
  let view1;
  const useState4 = obj.useState;
  if (initialSelection != null) {
    view1 = initialSelection.view;
  }
  if (view1 == null) {
    view1 = null;
  }
  const tmp2Result5 = tmp2(useState4(view1), 2);
  first3 = tmp2Result5[0];
  const tmp2Result6 = tmp2(obj.useState(applicationId), 2);
  const first4 = tmp2Result6[0];
  if (first4 !== applicationId) {
    tmp2Result6[1](applicationId);
    if (null != first4) {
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
      tmp2Result4[1](appChannel2);
      let view2;
      if (initialSelection != null) {
        view2 = initialSelection.view;
      }
      if (view2 == null) {
        view2 = null;
      }
      tmp2Result5[1](view2);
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
  let tmp31 = null;
  if (null != previewApplicationId) {
    tmp31 = null;
    if (previewApplicationId === applicationId) {
      tmp31 = previewApplicationId;
    }
  }
  const items1 = [mode];
  const obj2 = applicationId(previewAppChannels[3]);
  const stateFromStores = obj2.useStateFromStores(items1, () => first.getId());
  const tmp35 = previewSupportedSurfaces(previewAppChannels[4]);
  const applicationWidgetConfig = tmp35(stateFromStores, tmp31).applicationWidgetConfig;
  let surfaces;
  if (applicationWidgetConfig != null) {
    surfaces = applicationWidgetConfig.surfaces;
  }
  const tmp32Result = applicationId(previewAppChannels[5]);
  let result = tmp32Result.profileSurfaceAvailability(surfaces);
  const tmp39 = null != tmp31 && (flag ? result.hasMainCard : result.hasAny);
  const useApplication = applicationId(previewAppChannels[6]).useApplication;
  applicationId(previewAppChannels[6]);
  const data = useApplication(previewApplicationId).data;
  let tmp42 = null != previewApplicationId;
  if (tmp42) {
    let id;
    if (data != null) {
      const bot = data.bot;
      if (bot != null) {
        id = bot.id;
      }
    }
    tmp42 = null != id;
  }
  const useApplication2 = applicationId(previewAppChannels[6]).useApplication;
  applicationId(previewAppChannels[6]);
  const application2 = useApplication2(applicationId);
  ({ data: data2, isLoading } = application2);
  if (!declaredActivity) {
    const tmp32Result10 = applicationId(previewAppChannels[7]);
    declaredActivity = tmp32Result10.canLaunchContextlessFrame(data2);
  }
  const obj3 = { legacy: { hasFrame: declaredActivity, hasProfileWidget: tmp39, hasBotDm: tmp42 }, widgetResolvable: null != tmp31, botDmResolvable: tmp42 };
  const tmp32Result11 = applicationId(previewAppChannels[5]);
  const result1 = tmp32Result11.previewCapabilitiesFromSurfaces(previewSupportedSurfaces, obj3);
  closure_10 = tmp49;
  const obj4 = { installScope, hasFrame: result1.hasFrame || previewViews.length > 0, hasOverlay: flag2, ownerAuthorizationRevoked, testAppAuthorizationMissing };
  const previewModeAvailability = applicationId(previewAppChannels[5]).previewModeAvailability;
  applicationId(previewAppChannels[5]);
  const merged = Object.assign(result1);
  const result2 = previewModeAvailability(obj4);
  const items2 = [previewSupportedSurfaces, previewViews];
  memo = obj.useMemo(() => {
    const obj = conjurePreviewFrameSurfaces;
    return obj.builderPreviewFrameSurfaceOptions(previewSupportedSurfaces, previewViews);
  }, items2);
  const obj5 = { frameSurface: first1, appChannel: first2, view: first3 };
  const tmp32Result13 = applicationId(previewAppChannels[8]);
  const previewFrameTarget = tmp32Result13.resolvePreviewFrameTarget(obj5, memo, previewAppChannels, previewViews);
  frameSurface = previewFrameTarget.frameSurface;
  ({ view, appChannel } = previewFrameTarget);
  id1 = undefined;
  if (view != null) {
    id1 = view.id;
  }
  if (id1 == null) {
    id1 = appChannel;
  }
  const items3 = [id1];
  const items4 = [applicationId, frameSurface, id1];
  const memo1 = obj.useMemo(() => {
    let tmp2;
    if (null != id1) {
      tmp2 = { customId: tmp };
      const obj = { customId: tmp };
    }
    return tmp2;
  }, items3);
  const effect1 = obj.useEffect(() => {
    if (null != applicationId) {
      const obj = conjurePreviewSurface;
      const result = obj.setConjureBuilderPreviewShownFrame(tmp, frameSurface, id1);
    }
  }, items4);
  const items5 = [applicationId, previewViews.length > 0, previewViews, previewAppChannels, memo];
  const effect2 = obj.useEffect(() => {
    let hasItem;
    let mapped;
    if (null != mapped) {
      if (closure_10) {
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
        hasItem = 0 === mapped.length || obj.includes(tmp3(tmp4[10]).EmbeddedSurfaceType.MAIN);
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
          hasItem = !closure_10;
        }
        if (hasItem) {
          hasItem = closure_1.some((item) => item === surface.surface.type);
        }
        if (!hasItem) {
          const tmpResult = leaveFrame;
          tmpResult.leaveFrame(iter.id);
        }
      }
      const tmp3Result = applicationId(previewAppChannels[9]);
      const conjureBuilderPreviewFrames = tmp3Result.getConjureBuilderPreviewFrames(tmp);
      const iter = conjureBuilderPreviewFrames[Symbol.iterator]();
      while (iter !== undefined) {
        let _loopResult = _loop(iter.next());
        continue;
      }
    }
  }, items5);
  const obj6 = { availability: result2, isResolving: null != applicationId && isLoading && null == data2, activeMode: previewMode, setMode: tmp5, frameSurface, frameSurfaceOptions: memo, setFrameSurface: tmp2Result[1], appChannel, setAppChannel: tmp2Result4[1], view, setView: tmp2Result5[1], frameLaunchParams: memo1, widgetApplicationId: tmp31 };
  previewMode = null;
  if (!(null != applicationId && isLoading && null == data2)) {
    const tmp32Result14 = applicationId(previewAppChannels[5]);
    previewMode = tmp32Result14.resolvePreviewMode(mode, result2);
  }
  return obj6;
}
