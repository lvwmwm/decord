// Module ID: 17676
// Function ID: 17677
// Name: QuestDockHooks
// Dependencies: [32, 19, 17677, 6271, 17679, 504, 17680, 17683, 12150, 17681, 17685, 1662, 10150, 1715, 17678, 1088, 6274, 10072, 9936, 10038, 17687, 9948, 5834, 17688, 2128, 5918, 1503, 10047, 9301, 5916, 575, 2]
// Exports: useActionSheetPressHandlerWithFocus, useBountyPreviewImageUrl, useIsQuestDockExpanded, useQuestDockAppThemedBackgroundColor, useQuestDockDismissalReset, useQuestDockExpandHandler, useQuestDockExternalOffset, useQuestDockModeAnimatedReaction

// Module 17676 (QuestDockHooks)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import _mod1662 from "module_1662" /* 1662 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import useToken from "useToken" /* 5916 */;
import react_native from "react-native" /* 5918 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import ClientThemesOverrides from "ClientThemesOverrides" /* 9301 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9936 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9948 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 10038 */;
import AssetUtils from "AssetUtils" /* 10047 */;
import useSafeAreaInsetsSharedValueDefault from "useSafeAreaInsetsSharedValue" /* 12150 */;
import QuestDockGestureContext from "QuestDockGestureContext" /* 17680 */;
import useYouBarMargins from "useYouBarMargins" /* 17681 */;
import QuestDockExternalCoordinationContext from "QuestDockExternalCoordinationContext" /* 17683 */;
import useYouBarTotalHeight from "useYouBarTotalHeight" /* 17685 */;
import AdCreativeUtils from "AdCreativeUtils" /* 17687 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import QuestDockStore from "QuestDockStore" /* 17677 */;
import QuestConstants from "QuestConstants" /* 6271 */;
import QuestDockConstants from "QuestDockConstants" /* 17679 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, maxHeight, merged1, merged2, minHeight, num, num2, num3, obj1, obj5, restingQuestDockMode1, restingQuestDockMode2, result1, result2, result3, set, set2, set2Result, set3, set3Result, tmp35, tmp35Result, tmp36, tmp40, tmp41, tmp43, tmp44, tmp45, tmp6, tmp7;

let QuestDockMode;
let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let map1;
let metroImportAll;
let metroRequire;
let tmp;
let unpackModuleId;
const _mod1715 = tmp(1715);
const cheapWorkletShallowEqual = tmp(10150);
const QuestDockUtils = tmp(17678);
function useActionSheetPressHandler(bountyCreative, stack, arg2) {
  let creative;
  _require = bountyCreative;
  let closure_1 = stack;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let QUEST_BAR_MOBILE = obj.surfaceId;
  if (QUEST_BAR_MOBILE === undefined) {
    let tmp = _require;
    QUEST_BAR_MOBILE = require("QuestTypes").QuestContent.QUEST_BAR_MOBILE;
  }
  let QUEST_BAR_MOBILE2 = obj.sourceQuestContent;
  if (QUEST_BAR_MOBILE2 === undefined) {
    QUEST_BAR_MOBILE2 = require("QuestTypes").QuestContent.QUEST_BAR_MOBILE;
  }
  const onClose = obj.onClose;
  const onNavigateAway = obj.onNavigateAway;
  let obj2 = require("ContentImpressionTrackerHooks");
  const questImpressionId = obj2.useQuestImpressionId();
  const items = [bountyCreative, questImpressionId, stack, QUEST_BAR_MOBILE, QUEST_BAR_MOBILE2, onClose, onNavigateAway];
  return onClose.useCallback(() => {
    const tmp = captureAdUserAction2;
    const captureAdUserAction = tmp.captureAdUserAction;
    const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, questContentCTA: AnalyticsTypes.QuestContentCTA.OPEN_CONTEXT_MENU, surfaceId: QUEST_BAR_MOBILE, sourceQuestContent: QUEST_BAR_MOBILE2, impressionId: questImpressionId };
    const obj2 = AdCreativeUtils;
    const merged = Object.assign(obj2.getCreativeAnalyticsParams(creative));
    captureAdUserAction(obj);
    const obj3 = ActionSheetActionCreatorsDefault;
    const obj4 = { creative, impressionId: questImpressionId, onClose, onNavigateAway };
    obj3.openLazy(asyncRequire(17688, dependencyMap.paths), "QuestDockContextMenuActionSheet", obj4, stack);
  }, items);
}
({ DEFAULT_PORTRAIT_ASPECT_RATIO: metroRequire, QuestDockMode } = QuestConstants);
({ QUEST_DOCK_CLOSED_HEIGHT: metroImportAll, QUEST_DOCK_COLLAPSED_HEIGHT: c9, QUEST_DOCK_EXTERNAL_OFFSET_CLOSED: c10, QUEST_DOCK_EXTERNAL_OFFSET_COLLAPSED_WITH_YOU_BAR: unpackModuleId, QUEST_DOCK_EXTERNAL_OFFSET_EXPANDED_WITH_YOU_BAR: closure_12, QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED: map1 } = QuestDockConstants);
({ CLOSED: closure_14, COLLAPSED: closure_15, EXPANDED: closure_16, RESET_TO_PREVIOUS: closure_17, SOFT_DISMISSED: closure_18 } = QuestDockMode);
let closure_19 = { code: "(function QuestDockHooksTsx1(){let[restingQuestDockMode,minExpandedContentHeight,windowDimensions,safeArea,youBarHorizontalMargin]=this.__closure;return{restingQuestDockMode:restingQuestDockMode.get(),minExpandedContentHeight:minExpandedContentHeight.get(),windowWidth:windowDimensions.get().width,windowHeight:windowDimensions.get().height,safeArea:safeArea.get(),youBarHorizontalMargin:youBarHorizontalMargin};})" };
let closure_20 = { code: "(function QuestDockHooksTsx2(props,previous){let[cheapWorkletShallowEqual,QUEST_DOCK_MODE_RESET_TO_PREVIOUS,scheduleOnRN,setRestingQuestDockMode,QUEST_DOCK_MODE_COLLAPSED,questDockWrapperSpecs,getQuestDockCollapsedWidth,youBarHorizontalMargin,QUEST_DOCK_COLLAPSED_HEIGHT,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,getQuestDockClosedWidth,QUEST_DOCK_CLOSED_HEIGHT,QUEST_DOCK_MODE_EXPANDED,getQuestDockExpandedHeightLimits,youBarHeight,QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,getQuestDockExpandedWidth]=this.__closure;var _previous$restingQues;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{restingQuestDockMode:restingQuestDockMode,minExpandedContentHeight:minExpandedContentHeight,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea}=props;switch(restingQuestDockMode){case QUEST_DOCK_MODE_RESET_TO_PREVIOUS:if((previous===null||previous===void 0?void 0:previous.restingQuestDockMode)===QUEST_DOCK_MODE_RESET_TO_PREVIOUS)return;scheduleOnRN(setRestingQuestDockMode,(_previous$restingQues=previous===null||previous===void 0?void 0:previous.restingQuestDockMode)!==null&&_previous$restingQues!==void 0?_previous$restingQues:QUEST_DOCK_MODE_COLLAPSED);return;case QUEST_DOCK_MODE_COLLAPSED:questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:0,width:getQuestDockCollapsedWidth(windowWidth,safeArea.left,safeArea.right,youBarHorizontalMargin),height:QUEST_DOCK_COLLAPSED_HEIGHT});activeQuestDockMode.set(QUEST_DOCK_MODE_COLLAPSED);break;case QUEST_DOCK_MODE_CLOSED:case QUEST_DOCK_MODE_SOFT_DISMISSED:questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:0,width:getQuestDockClosedWidth(windowWidth,safeArea.left,safeArea.right,youBarHorizontalMargin),height:QUEST_DOCK_CLOSED_HEIGHT});activeQuestDockMode.set(restingQuestDockMode);break;case QUEST_DOCK_MODE_EXPANDED:const minContentHeight=minExpandedContentHeight;const{minHeight:minHeight,maxHeight:maxHeight}=getQuestDockExpandedHeightLimits(windowHeight,safeArea.top,minContentHeight);const heightMidpoint=(maxHeight+minHeight)/2;let height;if(questDockWrapperSpecs.get().height<=QUEST_DOCK_COLLAPSED_HEIGHT){height=maxHeight;}else if(previous!=null&&questDockWrapperSpecs.get().height===getQuestDockExpandedHeightLimits(previous.windowHeight,previous.safeArea.top,minContentHeight).maxHeight){height=maxHeight;}else if(questDockWrapperSpecs.get().height>=heightMidpoint){height=maxHeight;}else{height=maxHeight;}questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:youBarHeight>0?youBarHeight:QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,width:getQuestDockExpandedWidth(windowWidth,safeArea.left,safeArea.right),height:height});activeQuestDockMode.set(QUEST_DOCK_MODE_EXPANDED);break;}})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockHooks.tsx");

export function useIsQuestDockExpanded() {
  let constants;
  const items = [QuestDockStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => QuestDockStore.prevRestingQuestDockMode === constants.EXPANDED);
}
export function useQuestDockModeAnimatedReaction() {
  let activeQuestDockMode;
  let minExpandedContentHeight;
  let questDockWrapperSpecs;
  let restingQuestDockMode;
  let setRestingQuestDockMode;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp9;
  let windowDimensions;
  let tmp = require;
  let tmp2 = dependencyMap;
  const context = react.useContext(QuestDockGestureContext.QuestDockGestureContext);
  ({ questDockWrapperSpecs, windowDimensions, activeQuestDockMode, minExpandedContentHeight } = context);
  const context1 = react.useContext(QuestDockExternalCoordinationContext.QuestDockExternalCoordinationContext);
  ({ restingQuestDockMode, setRestingQuestDockMode } = context1);
  let tmp5 = useSafeAreaInsetsSharedValueDefault();
  let obj = useYouBarMargins;
  youBarHorizontalMargin = obj.useYouBarHorizontalMargin();
  let obj2 = useYouBarTotalHeight;
  const youBarTotalHeight = obj2.useYouBarTotalHeight();
  const items = [closure_19, restingQuestDockMode, minExpandedContentHeight, windowDimensions, tmp5, youBarHorizontalMargin];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  const tmp8 = _mod1662;
  class QuestDockHooksTsx1 {
    constructor() {
      obj = { restingQuestDockMode: closure_0.get(), minExpandedContentHeight: closure_1.get(), windowWidth: closure_2.get().width, windowHeight: closure_2.get().height, safeArea: closure_3.get(), youBarHorizontalMargin: closure_4 };
      return obj;
    }
  }
  const items1 = [tmp10, tmp11, tmp12, tmp13, tmp14];
  QuestDockHooksTsx1.__closure = items1;
  QuestDockHooksTsx1.__workletHash = 11315308449480;
  QuestDockHooksTsx1.__initData = tmp9;
  const items2 = [closure_20, , , , , , , , , , , , , , , , , , , ];
  const useAnimatedReaction = tmp8.useAnimatedReaction;
  items2[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items2[2] = authStore4;
  items2[3] = _mod1715.scheduleOnRN;
  items2[4] = setRestingQuestDockMode;
  items2[5] = closure_15;
  items2[6] = questDockWrapperSpecs;
  items2[7] = QuestDockUtils.getQuestDockCollapsedWidth;
  items2[8] = youBarHorizontalMargin;
  items2[9] = React4;
  items2[10] = activeQuestDockMode;
  items2[11] = gesture;
  items2[12] = closure_18;
  items2[13] = QuestDockUtils.getQuestDockClosedWidth;
  items2[14] = metroImportAll;
  items2[15] = authStore3;
  items2[16] = QuestDockUtils.getQuestDockExpandedHeightLimits;
  items2[17] = youBarTotalHeight;
  items2[18] = map1;
  items2[19] = QuestDockUtils.getQuestDockExpandedWidth;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  let c14;
  let c15;
  let c16;
  let c17;
  let c18;
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items2;
  class QuestDockHooksTsx2 {
    constructor(arg0, arg1) {
      tmp2 = arg1;
      tmp = closure_0;
      if (!tmp(arg0, tmp2)) {
        ({ restingQuestDockMode, minExpandedContentHeight, windowWidth, safeArea } = arg0);
        if (closure_1 === restingQuestDockMode) {
          restingQuestDockMode1 = undefined;
          if (arg1 != null) {
            restingQuestDockMode1 = arg1.restingQuestDockMode;
          }
          if (restingQuestDockMode1 === tmp4) {
            return;
          } else {
            restingQuestDockMode2 = undefined;
            tmp35 = closure_2;
            tmp36 = closure_3;
            if (arg1 != null) {
              restingQuestDockMode2 = arg1.restingQuestDockMode;
            }
            if (restingQuestDockMode2 == null) {
              restingQuestDockMode2 = closure_4;
            }
            tmp35Result = tmp35(tmp36, restingQuestDockMode2);
            return;
          }
        } else if (closure_4 === restingQuestDockMode) {
          tmp24 = closure_5;
          obj1 = {};
          set3 = closure_5.set;
          tmp25 = obj1;
          merged = Object.assign(closure_5.get());
          num3 = 0;
          obj1.x = 0;
          obj1.y = 0;
          tmp27 = closure_6;
          tmp28 = closure_7;
          tmp29 = windowWidth;
          obj1.width = closure_6(windowWidth, safeArea.left, safeArea.right, closure_7);
          tmp30 = closure_8;
          obj1.height = closure_8;
          set3Result = set3(obj1);
          tmp32 = closure_9;
          result = closure_9.set(tmp39);
        } else {
          tmp40 = closure_10;
          if (closure_10 !== restingQuestDockMode) {
            tmp41 = closure_11;
            if (closure_11 !== restingQuestDockMode) {
              if (closure_14 === restingQuestDockMode) {
                tmp43 = closure_15;
                tmp44 = closure_15(tmp3, safeArea.top, minExpandedContentHeight);
                minHeight = tmp44.minHeight;
                obj4 = closure_5;
                maxHeight = tmp44.maxHeight;
                tmp45 = closure_8;
                tmp6 = closure_5.get().height <= closure_8;
                if (!tmp6) {
                  tmp5 = null != arg1;
                  if (tmp5) {
                    tmp5 = obj4.get().height === tmp43(arg1.windowHeight, arg1.safeArea.top, minExpandedContentHeight).maxHeight;
                  }
                  tmp6 = tmp5;
                }
                if (!tmp6) {
                  height = obj4.get().height;
                }
                obj = {};
                set = obj4.set;
                tmp7 = obj;
                merged1 = Object.assign(obj4.get());
                num = 0;
                obj.x = 0;
                tmp9 = closure_16;
                if (closure_16 <= 0) {
                  tmp9 = closure_17;
                }
                obj.y = tmp9;
                tmp10 = closure_18;
                obj.width = closure_18(windowWidth, safeArea.left, safeArea.right);
                obj.height = maxHeight;
                result1 = set(obj);
                tmp12 = closure_9;
                result2 = closure_9.set(tmp42);
              }
            }
          }
          tmp14 = closure_5;
          obj5 = {};
          set2 = closure_5.set;
          tmp15 = obj5;
          merged2 = Object.assign(closure_5.get());
          num2 = 0;
          obj5.x = 0;
          obj5.y = 0;
          tmp17 = closure_12;
          tmp18 = closure_7;
          tmp19 = windowWidth;
          obj5.width = closure_12(windowWidth, safeArea.left, safeArea.right, closure_7);
          tmp20 = closure_13;
          obj5.height = closure_13;
          set2Result = set2(obj5);
          tmp22 = closure_9;
          result3 = closure_9.set(restingQuestDockMode);
        }
      }
      return;
    }
  }
  const items3 = [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  QuestDockHooksTsx2.__closure = items3;
  QuestDockHooksTsx2.__workletHash = 3169369818757;
  QuestDockHooksTsx2.__initData = tmp15;
  const animatedReaction = useAnimatedReaction(QuestDockHooksTsx1, QuestDockHooksTsx2);
}
export function useQuestDockExternalOffset() {
  let first;
  let tmp3;
  let items = [QuestDockStore];
  const obj = first(504);
  [first, tmp3] = obj.useStateFromStoresArray(items, () => {
    const items = [, ];
    ({ prevRestingQuestDockMode: arr[0], isEligibleToBeVisible: arr[1] } = QuestDockStore);
    return items;
  });
  let closure_1 = tmp3;
  const items1 = [tmp3, first];
  return react.useMemo(() => {
    const tmp = closure_1;
    if (tmp) {
      if (QuestDockMode.COLLAPSED === first) {
        return unpackModuleId;
      } else if (QuestDockMode.EXPANDED === first) {
        return authStore2;
      } else {
        if (QuestDockMode.CLOSED !== first) {
          if (QuestDockMode.SOFT_DISMISSED !== first) {
            return 0;
          }
        }
        return authStore;
      }
    } else {
      return 0;
    }
  }, items1);
}
export function useQuestDockDismissalReset(autoCloseEnabled) {
  let constants;
  let questDockSoftDismissedAt;
  autoCloseEnabled = autoCloseEnabled.autoCloseEnabled;
  const creativeId = autoCloseEnabled.creativeId;
  let restingQuestDockMode;
  let activeQuestDockMode;
  const context = activeQuestDockMode.useContext(autoCloseEnabled(restingQuestDockMode[7]).QuestDockExternalCoordinationContext);
  restingQuestDockMode = context.restingQuestDockMode;
  const setRestingQuestDockMode = context.setRestingQuestDockMode;
  activeQuestDockMode = activeQuestDockMode.useContext(autoCloseEnabled(restingQuestDockMode[6]).QuestDockGestureContext).activeQuestDockMode;
  const items = [setRestingQuestDockMode, restingQuestDockMode, activeQuestDockMode, autoCloseEnabled, creativeId];
  const effect = activeQuestDockMode.useEffect(() => {
    let closure_0;
    function maybeReset() {
      const obj = autoCloseEnabled(restingQuestDockMode[14]);
      if (obj.isSoftDismissed(questDockSoftDismissedAt.getQuestDockSoftDismissedAt(creativeId))) {
        if (closure_1_2.get() !== constants.SOFT_DISMISSED) {
          setRestingQuestDockMode(tmp13.SOFT_DISMISSED, creativeId);
        }
      } else {
        let tmp3 = !closure_0 && closure_1_2.get() === constants.CLOSED;
        const tmp8 = activeQuestDockMode.get() === constants.SOFT_DISMISSED || closure_1_2.get() === tmp7.SOFT_DISMISSED;
        if (!tmp3) {
          tmp3 = tmp8;
        }
        if (tmp3) {
          setRestingQuestDockMode(constants.COLLAPSED, creativeId);
        }
      }
    }
    maybeReset();
    const interval = setInterval(maybeReset, 5 * creativeId(restingQuestDockMode[15]).Millis.MINUTE);
    return () => {
      clearInterval(closure_0);
    };
  }, items);
}
export { useActionSheetPressHandler };
export function useActionSheetPressHandlerWithFocus(questCreative, stack, arg2) {
  let obj3;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const ref = react.useRef(null);
  let obj2 = { onPress: useActionSheetPressHandler(questCreative, stack, obj3), menuButtonRef: ref };
  obj3 = {
    onClose: react.useCallback(() => {
      const obj = react_native;
      const obj2 = { ref, delay: 300 };
      const result = obj.setAccessibilityFocus(obj2);
    }, [])
  };
  const merged = Object.assign(obj);
  return obj2;
}
export function useQuestDockExpandHandler(questDockCreative) {
  _require = questDockCreative;
  let obj = require("ContentImpressionTrackerHooks");
  const getQuestImpressionId = obj.useGetQuestImpressionId();
  const items = [questDockCreative, getQuestImpressionId];
  return react.useCallback(() => {
    const tmp = captureAdUserAction2;
    const captureAdUserAction = tmp.captureAdUserAction;
    const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, questContentCTA: AnalyticsTypes.QuestContentCTA.EXPAND, surfaceId: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, impressionId: getQuestImpressionId() };
    const obj2 = AdCreativeUtils;
    const merged = Object.assign(obj2.getCreativeAnalyticsParams(questDockCreative));
    captureAdUserAction(obj);
  }, items);
}
export function useBountyPreviewImageUrl(bounty) {
  let scaledImageUrl;
  const width = useWindowDimensionsDefault().width;
  const result = width / metroRequire;
  if (null != bounty.imagePreview) {
    size = { assetUrl: bounty.imagePreview, width, height: result };
    const obj3 = AssetUtils;
    scaledImageUrl = obj3.getScaledImageUrl(size);
  } else {
    scaledImageUrl = null;
    if (null != bounty.videoPreview) {
      const size1 = { assetUrl: bounty.videoPreview, width, height: result };
      const obj = AssetUtils;
      scaledImageUrl = obj.getScaledFirstFrameImageUrl(size1);
    }
  }
  return scaledImageUrl;
}
export function useQuestDockAppThemedBackgroundColor() {
  const obj = ClientThemesOverrides;
  const gradientBottom = obj.useGradientBottom();
  let backgroundColor;
  const obj2 = useToken;
  const token = obj2.useToken(nativeDefault.colors.BACKGROUND_SURFACE_HIGH);
  if (gradientBottom != null) {
    backgroundColor = gradientBottom.backgroundColor;
  }
  if (backgroundColor == null) {
    backgroundColor = token;
  }
  return backgroundColor;
}
