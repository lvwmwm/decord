// Module ID: 17547
// Function ID: 17548
// Name: QuestDockHooks
// Dependencies: [32, 19, 17548, 6173, 17550, 504, 17551, 17554, 12028, 17552, 17556, 1661, 10031, 1714, 17549, 1088, 6176, 9953, 9817, 9919, 17558, 9829, 5736, 17559, 2127, 5820, 1502, 9928, 9182, 5818, 575, 2]
// Exports: useActionSheetPressHandlerWithFocus, useBountyPreviewImageUrl, useIsQuestDockExpanded, useQuestDockAppThemedBackgroundColor, useQuestDockDismissalReset, useQuestDockExpandHandler, useQuestDockExternalOffset, useQuestDockModeAnimatedReaction

// Module 17547 (QuestDockHooks)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import _mod1661 from "module_1661" /* 1661 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import useToken from "useToken" /* 5818 */;
import react_native from "react-native" /* 5820 */;
import QuestTypes from "QuestTypes" /* 6176 */;
import ClientThemesOverrides from "ClientThemesOverrides" /* 9182 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9817 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9829 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9919 */;
import AssetUtils from "AssetUtils" /* 9928 */;
import useSafeAreaInsetsSharedValueDefault from "useSafeAreaInsetsSharedValue" /* 12028 */;
import QuestDockGestureContext from "QuestDockGestureContext" /* 17551 */;
import useYouBarMargins from "useYouBarMargins" /* 17552 */;
import QuestDockExternalCoordinationContext from "QuestDockExternalCoordinationContext" /* 17554 */;
import useYouBarTotalHeight from "useYouBarTotalHeight" /* 17556 */;
import AdCreativeUtils from "AdCreativeUtils" /* 17558 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import QuestDockStore from "QuestDockStore" /* 17548 */;
import QuestConstants from "QuestConstants" /* 6173 */;
import QuestDockConstants from "QuestDockConstants" /* 17550 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, maxHeight, merged1, merged2, minHeight, num, num2, num3, obj1, obj5, restingQuestDockMode1, restingQuestDockMode2, result1, result2, result3, set, set2, set2Result, set3, set3Result, tmp32, tmp35, tmp35Result, tmp36, tmp39, tmp4, tmp40, tmp41, tmp6, tmp7;

let c10;
let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp;
let unpackModuleId;
const _mod1714 = tmp(1714);
const cheapWorkletShallowEqual = tmp(10031);
const QuestDockUtils = tmp(17549);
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
    obj3.openLazy(asyncRequire(17559, dependencyMap.paths), "QuestDockContextMenuActionSheet", obj4, stack);
  }, items);
}
({ DEFAULT_PORTRAIT_ASPECT_RATIO: metroRequire, QuestDockMode: metroImportDefault } = QuestConstants);
({ QUEST_DOCK_CLOSED_HEIGHT: metroImportAll, QUEST_DOCK_COLLAPSED_HEIGHT: c9, QUEST_DOCK_EXTERNAL_OFFSET_CLOSED: c10, QUEST_DOCK_EXTERNAL_OFFSET_COLLAPSED_WITH_YOU_BAR: unpackModuleId, QUEST_DOCK_EXTERNAL_OFFSET_EXPANDED_WITH_YOU_BAR: closure_12, QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED: map1 } = QuestDockConstants);
let closure_14 = { code: "(function QuestDockHooksTsx1(){let[restingQuestDockMode,minExpandedContentHeight,windowDimensions,safeArea,youBarHorizontalMargin]=this.__closure;return{restingQuestDockMode:restingQuestDockMode.get(),minExpandedContentHeight:minExpandedContentHeight.get(),windowWidth:windowDimensions.get().width,windowHeight:windowDimensions.get().height,safeArea:safeArea.get(),youBarHorizontalMargin:youBarHorizontalMargin};})" };
let closure_15 = { code: "(function QuestDockHooksTsx2(props,previous){let[cheapWorkletShallowEqual,QuestDockMode,scheduleOnRN,setRestingQuestDockMode,questDockWrapperSpecs,getQuestDockCollapsedWidth,youBarHorizontalMargin,QUEST_DOCK_COLLAPSED_HEIGHT,activeQuestDockMode,getQuestDockClosedWidth,QUEST_DOCK_CLOSED_HEIGHT,getQuestDockExpandedHeightLimits,youBarHeight,QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,getQuestDockExpandedWidth]=this.__closure;var _previous$restingQues;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{restingQuestDockMode:restingQuestDockMode,minExpandedContentHeight:minExpandedContentHeight,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea}=props;switch(restingQuestDockMode){case QuestDockMode.RESET_TO_PREVIOUS:if((previous===null||previous===void 0?void 0:previous.restingQuestDockMode)===QuestDockMode.RESET_TO_PREVIOUS)return;scheduleOnRN(setRestingQuestDockMode,(_previous$restingQues=previous===null||previous===void 0?void 0:previous.restingQuestDockMode)!==null&&_previous$restingQues!==void 0?_previous$restingQues:QuestDockMode.COLLAPSED);return;case QuestDockMode.COLLAPSED:questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:0,width:getQuestDockCollapsedWidth(windowWidth,safeArea.left,safeArea.right,youBarHorizontalMargin),height:QUEST_DOCK_COLLAPSED_HEIGHT});activeQuestDockMode.set(QuestDockMode.COLLAPSED);break;case QuestDockMode.CLOSED:case QuestDockMode.SOFT_DISMISSED:questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:0,width:getQuestDockClosedWidth(windowWidth,safeArea.left,safeArea.right,youBarHorizontalMargin),height:QUEST_DOCK_CLOSED_HEIGHT});activeQuestDockMode.set(restingQuestDockMode);break;case QuestDockMode.EXPANDED:const minContentHeight=minExpandedContentHeight;const{minHeight:minHeight,maxHeight:maxHeight}=getQuestDockExpandedHeightLimits(windowHeight,safeArea.top,minContentHeight);const heightMidpoint=(maxHeight+minHeight)/2;let height;if(questDockWrapperSpecs.get().height<=QUEST_DOCK_COLLAPSED_HEIGHT){height=maxHeight;}else if(previous!=null&&questDockWrapperSpecs.get().height===getQuestDockExpandedHeightLimits(previous.windowHeight,previous.safeArea.top,minContentHeight).maxHeight){height=maxHeight;}else if(questDockWrapperSpecs.get().height>=heightMidpoint){height=maxHeight;}else{height=maxHeight;}questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:youBarHeight>0?youBarHeight:QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,width:getQuestDockExpandedWidth(windowWidth,safeArea.left,safeArea.right),height:height});activeQuestDockMode.set(QuestDockMode.EXPANDED);break;}})" };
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
  const items = [closure_14, restingQuestDockMode, minExpandedContentHeight, windowDimensions, tmp5, youBarHorizontalMargin];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  const tmp8 = _mod1661;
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
  const items2 = [closure_15, , , , , , , , , , , , , , , ];
  const useAnimatedReaction = tmp8.useAnimatedReaction;
  items2[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items2[2] = metroImportDefault;
  items2[3] = _mod1714.scheduleOnRN;
  items2[4] = setRestingQuestDockMode;
  items2[5] = questDockWrapperSpecs;
  items2[6] = QuestDockUtils.getQuestDockCollapsedWidth;
  items2[7] = youBarHorizontalMargin;
  items2[8] = React4;
  items2[9] = activeQuestDockMode;
  items2[10] = QuestDockUtils.getQuestDockClosedWidth;
  items2[11] = metroImportAll;
  items2[12] = QuestDockUtils.getQuestDockExpandedHeightLimits;
  items2[13] = youBarTotalHeight;
  items2[14] = map1;
  items2[15] = QuestDockUtils.getQuestDockExpandedWidth;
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
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items2;
  class QuestDockHooksTsx2 {
    constructor(arg0, arg1) {
      tmp2 = arg1;
      tmp = closure_0;
      if (!tmp(arg0, tmp2)) {
        ({ restingQuestDockMode, minExpandedContentHeight, windowWidth, safeArea } = arg0);
        tmp4 = closure_1;
        if (closure_1.RESET_TO_PREVIOUS === restingQuestDockMode) {
          restingQuestDockMode1 = undefined;
          if (arg1 != null) {
            restingQuestDockMode1 = arg1.restingQuestDockMode;
          }
          if (restingQuestDockMode1 === tmp4.RESET_TO_PREVIOUS) {
            return;
          } else {
            restingQuestDockMode2 = undefined;
            tmp35 = closure_2;
            tmp36 = closure_3;
            if (arg1 != null) {
              restingQuestDockMode2 = arg1.restingQuestDockMode;
            }
            if (restingQuestDockMode2 == null) {
              restingQuestDockMode2 = tmp4.COLLAPSED;
            }
            tmp35Result = tmp35(tmp36, restingQuestDockMode2);
            return;
          }
        } else if (tmp4.COLLAPSED === restingQuestDockMode) {
          tmp24 = closure_4;
          obj1 = {};
          set3 = closure_4.set;
          tmp25 = obj1;
          merged = Object.assign(closure_4.get());
          num3 = 0;
          obj1.x = 0;
          obj1.y = 0;
          tmp27 = closure_5;
          tmp28 = closure_6;
          tmp29 = windowWidth;
          obj1.width = closure_5(windowWidth, safeArea.left, safeArea.right, closure_6);
          tmp30 = closure_7;
          obj1.height = closure_7;
          set3Result = set3(obj1);
          tmp32 = closure_8;
          result = closure_8.set(tmp4.COLLAPSED);
        } else {
          if (tmp4.CLOSED !== restingQuestDockMode) {
            if (tmp4.SOFT_DISMISSED !== restingQuestDockMode) {
              if (tmp4.EXPANDED === restingQuestDockMode) {
                tmp39 = closure_11;
                tmp40 = closure_11(tmp3, safeArea.top, minExpandedContentHeight);
                minHeight = tmp40.minHeight;
                obj4 = closure_4;
                maxHeight = tmp40.maxHeight;
                tmp41 = closure_7;
                tmp6 = closure_4.get().height <= closure_7;
                if (!tmp6) {
                  tmp5 = null != arg1;
                  if (tmp5) {
                    tmp5 = obj4.get().height === tmp39(arg1.windowHeight, arg1.safeArea.top, minExpandedContentHeight).maxHeight;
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
                tmp9 = closure_12;
                if (closure_12 <= 0) {
                  tmp9 = closure_13;
                }
                obj.y = tmp9;
                tmp10 = closure_14;
                obj.width = closure_14(windowWidth, safeArea.left, safeArea.right);
                obj.height = maxHeight;
                result1 = set(obj);
                tmp12 = closure_8;
                result2 = closure_8.set(tmp4.EXPANDED);
              }
            }
          }
          tmp14 = closure_4;
          obj5 = {};
          set2 = closure_4.set;
          tmp15 = obj5;
          merged2 = Object.assign(closure_4.get());
          num2 = 0;
          obj5.x = 0;
          obj5.y = 0;
          tmp17 = closure_9;
          tmp18 = closure_6;
          tmp19 = windowWidth;
          obj5.width = closure_9(windowWidth, safeArea.left, safeArea.right, closure_6);
          tmp20 = closure_10;
          obj5.height = closure_10;
          set2Result = set2(obj5);
          tmp22 = closure_8;
          result3 = closure_8.set(restingQuestDockMode);
        }
      }
      return;
    }
  }
  const items3 = [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30];
  QuestDockHooksTsx2.__closure = items3;
  QuestDockHooksTsx2.__workletHash = 14570820956228;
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
      if (metroImportDefault.COLLAPSED === first) {
        return unpackModuleId;
      } else if (metroImportDefault.EXPANDED === first) {
        return authStore2;
      } else {
        if (metroImportDefault.CLOSED !== first) {
          if (metroImportDefault.SOFT_DISMISSED !== first) {
            return 0;
          }
        }
        return c10;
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
