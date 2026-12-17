// Module ID: 17231
// Function ID: 17232
// Name: QuestHome
// Dependencies: [32, 19, 17, 5316, 9822, 9791, 9837, 6191, 1071, 21, 5315, 575, 504, 1508, 17232, 572, 5689, 5698, 17292, 5860, 1114, 5894, 8354, 9824, 17296, 5846, 17318, 17361, 6194, 9816, 1636, 17452, 9798, 9827, 6198, 9835, 6037, 1259, 5853, 1267, 17453, 6073, 14729, 17221, 17220, 1509, 17234, 9836, 17315, 14741, 17454, 7712, 2]

// Module 17231 (QuestHome)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useNavigation from "useNavigation" /* 1508 */;
import Text_Text from "Text/Text" /* 5846 */;
import components_Button_Button from "components/Button/Button" /* 5860 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6037 */;
import QuestConstants from "QuestConstants" /* 6191 */;
import QuestTypes from "QuestTypes" /* 6194 */;
import AdCreativeType from "AdCreativeType" /* 6198 */;
import openUserSettings from "openUserSettings" /* 8354 */;
import QuestHomeNavigationStore2 from "QuestHomeNavigationStore" /* 9822 */;
import hooks_QuestHooks from "hooks/QuestHooks" /* 9824 */;
import QuestActionCreators from "QuestActionCreators" /* 9827 */;
import QuestDataUtils from "QuestDataUtils" /* 9835 */;
import BountiesModalActionCreatorsDefault from "BountiesModalActionCreators" /* 17232 */;
import BountiesModalTypes from "BountiesModalTypes" /* 17234 */;
import QuestHomeEmptyStateDefault from "QuestHomeEmptyState" /* 17292 */;
import QuestHomeBountiesDefault from "QuestHomeBounties" /* 17296 */;
import OrbsArcadeQuestHomeSectionDefault from "OrbsArcadeQuestHomeSection" /* 17318 */;
import QuestCard2 from "QuestCard" /* 17361 */;
import QuestHomeOpenTriggerPoint2 from "QuestHomeOpenTriggerPoint" /* 17453 */;
import QuestHomeRoundtripTrackerDefault from "QuestHomeRoundtripTracker" /* 17454 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5316 */;
import QuestStore from "QuestStore" /* 9791 */;
import QuestUtmStore from "QuestUtmStore" /* 9837 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let item, navigation, set, viewableItems;

let StyleSheet;
let closure_14;
let closure_15;
let closure_16;
let hasOwnProperty;
let map1;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
function EmptyStateNoQuestsAvailable() {
  let Button;
  let intl;
  let obj3;
  const obj = useNavigation;
  navigation = obj.useNavigation();
  const items = [navigation];
  const callback = react.useCallback(() => navigation.goBack(), items);
  const obj2 = { action: closure_15(Button, obj3) };
  obj3 = { variant: "secondary", text: intl.string(intl4.t["/g10LC"]), onPress: callback };
  const tmp3 = QuestHomeEmptyStateDefault;
  Button = components_Button_Button.Button;
  intl = intl4.intl;
  return closure_15(tmp3, obj2);
}
function EmptyStateFiltered(onClearFilters) {
  let Button;
  let intl;
  let intl2;
  let intl3;
  let obj2;
  onClearFilters = onClearFilters.onClearFilters;
  const obj = { action: closure_15(Button, obj2), title: intl2.string(intl4.t.PBfFnx), subtitle: intl3.string(intl4.t.nwdKFC) };
  obj2 = { variant: "secondary", text: intl.string(intl4.t.urZl31), onPress: onClearFilters };
  const tmp = QuestHomeEmptyStateDefault;
  Button = components_Button_Button.Button;
  intl = intl4.intl;
  intl2 = intl4.intl;
  intl3 = intl4.intl;
  return closure_15(tmp, obj);
}
function HeaderPreviewButton() {
  let Button;
  let QUEST_PREVIEW_TOOL_2;
  let intl;
  let obj3;
  const tmp = closure_17();
  const callback = react.useCallback(() => {
    const obj = ModalActionCreatorsDefault;
    obj.popAll();
    const obj2 = openUserSettings;
    const obj3 = { screen: QUEST_PREVIEW_TOOL_2.QUEST_PREVIEW_TOOL_2 };
    obj2.openUserSettings(obj3);
  }, []);
  let obj = hooks_QuestHooks;
  let tmp5 = null;
  if (obj.useShouldShowPreviewToolTab()) {
    let obj2 = { style: tmp.previewButton, children: closure_15(Button, obj3) };
    obj3 = { grow: true, onPress: callback, variant: "primary", text: intl.string(intl4.t.tx5Ax5) };
    Button = tmp3(5860).Button;
    intl = tmp3(1114).intl;
    tmp5 = closure_15(hasOwnProperty, obj2);
  }
  return tmp5;
}
function HeaderWithBounties(arg0) {
  let obtainableOrbRewards;
  let orbShopProducts;
  let showOrbShopPlaceholderCarousel;
  ({ orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel } = arg0);
  return closure_15(QuestHomeBountiesDefault, { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel });
}
function QuestsSectionHeader(onLayout) {
  let Text;
  let intl;
  let items;
  let obj2;
  onLayout = onLayout.onLayout;
  const obj = { style: items, onLayout, children: closure_15(Text, obj2) };
  items = [, ];
  ({ sectionHeader: arr[0], sectionHeaderWithTag: arr[1] } = closure_17());
  obj2 = { variant: "body-lg/semibold", color: "text-strong", children: intl.string(intl4.t.JALI2K) };
  closure_17();
  Text = Text_Text.Text;
  intl = intl4.intl;
  return closure_15(hasOwnProperty, obj);
}
({ View: hasOwnProperty, ActivityIndicator: metroRequire, StyleSheet } = react_native);
const QuestHomeSection = QuestHomeNavigationStore2.QuestHomeSection;
const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
({ AnalyticEvents: map1, UserSettingsSections: closure_14 } = Constants);
({ jsx: closure_15, jsxs: closure_16 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, loadingContainer: obj2, sectionHeader: obj3, previewButton: obj4, sectionHeaderWithTag: obj5 };
obj2 = { justifyContent: "center", alignItems: "center" };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { marginBottom: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { marginBottom: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16, backgroundColor: "transparent" };
obj5 = { gap: nativeDefault.space.PX_4 };
let closure_17 = createStyles(obj);
let closure_23 = react.memo(function MeasuredHeader(onLayout) {
  let items;
  let obtainableOrbRewards;
  let onOrbsArcadeSectionLayout;
  let onQuestsSectionHeaderLayout;
  let orbShopProducts;
  let shouldShowBounties;
  let shouldShowOrbsArcade;
  let showOrbShopPlaceholderCarousel;
  const obj = { onLayout: onLayout.onLayout, children: items };
  ({ shouldShowBounties, shouldShowOrbsArcade, onQuestsSectionHeaderLayout, onOrbsArcadeSectionLayout, orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel } = onLayout);
  items = [closure_15(HeaderPreviewButton, {}), , , ];
  let tmp3Result = null;
  const tmp = authStore3;
  const tmp2 = hasOwnProperty;
  if (shouldShowBounties) {
    const obj2 = { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel };
    tmp3Result = tmp3(HeaderWithBounties, obj2);
  }
  items[1] = tmp3Result;
  let tmp3Result2 = null;
  if (shouldShowOrbsArcade) {
    const obj3 = { location: QuestsExperimentLocations.QUEST_HOME_MOBILE, onLayout: onOrbsArcadeSectionLayout };
    tmp3Result2 = tmp3(OrbsArcadeQuestHomeSectionDefault, obj3);
  }
  items[2] = tmp3Result2;
  items[3] = closure_15(QuestsSectionHeader, { onLayout: onQuestsSectionHeaderLayout });
  return tmp(tmp2, obj);
});
let closure_24 = react.memo(function QuestHomeRewardCard(quest) {
  quest = quest.quest;
  const rewardVisibilityRef = quest.rewardVisibilityRef;
  const items = [rewardVisibilityRef];
  const questContentPosition = quest.questContentPosition;
  const items1 = [quest.id, rewardVisibilityRef];
  const callback = react.useCallback((arg0) => {
    let closure_0 = arg0;
    let listeners = rewardVisibilityRef.current.listeners;
    listeners.add(arg0);
    return () => {
      const listeners = rewardVisibilityRef.current.listeners;
      listeners.delete(closure_0);
    };
  }, items);
  const syncExternalStore = react.useSyncExternalStore(callback, react.useCallback(() => {
    const questIds = rewardVisibilityRef.current.questIds;
    return questIds.has(quest.id);
  }, items1));
  const obj = { quest, questContentPosition, containerPadding: 0, isRewardVisible: syncExternalStore, sourceQuestContent: QuestTypes.QuestContent.QUEST_HOME_MOBILE };
  const QuestCard = QuestCard2.QuestCard;
  return closure_15(QuestCard, obj);
});
const memoResult = react.memo(function QuestHome(filters) {
  let _undefined;
  let containerStyle;
  let intl;
  let isNavigationComplete;
  let items26;
  let items27;
  let items28;
  let obj19;
  let scrollToQuestId;
  let tmp65Result;
  ({ containerStyle, isNavigationComplete, scrollToQuestId } = filters);
  filters = filters.filters;
  const sortMethod = filters.sortMethod;
  let excludedQuests;
  let ref;
  let previewAdCreativeIds;
  let isLoading;
  let questHomeBounties;
  let c20;
  let products;
  let obtainableOrbRewards;
  let showPlaceholderCarousel;
  let ref2;
  let ref3;
  let tmp = scrollToQuestId;
  let tmp2 = sortMethod;
  const onClearFilters = filters.onClearFilters;
  let obj = scrollToQuestId(sortMethod[29]);
  const isEligibleForQuests = obj.getIsEligibleForQuests();
  let tmp4 = previewAdCreativeIds();
  let tmp5 = filters;
  const bottom = filters(sortMethod[30])().bottom;
  let tmp6 = scrollToQuestId(sortMethod[23]);
  const useFilteredQuests = tmp6.useFilteredQuests;
  let obj2 = excludedQuests;
  let items = [filters, sortMethod];
  const filteredQuests = useFilteredQuests(scrollToQuestId(sortMethod[23]).QuestTabs.ALL, excludedQuests.useMemo(() => ({ filters, sortMethod }), items));
  excludedQuests = filteredQuests.excludedQuests;
  let isFetchingCurrentQuests = filteredQuests.isFetchingCurrentQuests;
  const hasFetched = filteredQuests.hasFetched;
  const arr3 = filters(sortMethod[31])(filteredQuests.quests);
  let obj3 = scrollToQuestId(sortMethod[12]);
  const items1 = [ref];
  const stateFromStoresArray = obj3.useStateFromStoresArray(items1, () => {
    const quests = ref.quests;
    const arr = Array.from(quests.values());
    const found = arr.filter((item) => {
      const obj = scrollToQuestId(sortMethod[32]);
      return !obj.isQuestExpired(item);
    });
    const mapped = found.map((id) => id.id);
    return mapped.sort();
  }, []);
  const items2 = [stateFromStoresArray];
  const effect = excludedQuests.useEffect(() => {
    if (stateFromStoresArray.length > 0) {
      const obj = QuestActionCreators;
      obj.markAdContentSeen(AdCreativeType.AdCreativeType.QUEST, tmp);
    }
  }, items2);
  excludedQuests.useRef(null);
  const items3 = [scrollToQuestId, arr3, excludedQuests];
  const memo = excludedQuests.useMemo(() => {
    if (null == scrollToQuestId) {
      return null;
    } else {
      const obj = QuestDataUtils;
      const result = obj.findQuestOrReplacement(tmp, arr3, excludedQuests);
      let findIndexResult = null;
      const obj2 = arr3;
      if (null != result) {
        findIndexResult = obj2.findIndex((id) => id.id === result.id);
      }
      return findIndexResult;
    }
  }, items3);
  const items4 = [scrollToQuestId, arr3, excludedQuests, hasFetched, isFetchingCurrentQuests];
  const effect1 = excludedQuests.useEffect(() => {
    let intl;
    const tmp2 = null != scrollToQuestId && "" !== tmp && hasFetched && !isFetchingCurrentQuests;
    if (tmp2) {
      const obj = QuestDataUtils;
      const tmp8 = null == obj.findQuestOrReplacement(tmp, arr3, excludedQuests) && ref.current !== tmp;
      if (tmp8) {
        const obj2 = { text: intl.string(intl4.t.sIyHuY), variant: "critical", duration: 5000 };
        const open = ToastActionCreatorsDefault.open;
        ToastActionCreatorsDefault;
        intl = tmp4(1114).intl;
        open("QUEST_HOME_MOBILE_DEEP_LINK_QUEST_NOT_FOUND", obj2);
        const obj4 = { quest_id: scrollToQuestId };
        const obj3 = AnalyticsUtilsDefault;
        obj3.track(map1.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, obj4);
        ref.current = scrollToQuestId;
      }
    }
  }, items4);
  let closure_1 = tmp12;
  let obj4 = scrollToQuestId(sortMethod[12]);
  const items5 = [arr3];
  const stateFromStores = obj4.useStateFromStores(items5, () => arr3.useReducedMotion);
  excludedQuests.useRef(null);
  const ref1 = excludedQuests.useRef({ parent: { scrollY: 0 }, children: {} });
  const callback = excludedQuests.useCallback((arg0) => {
    const keys = Object.keys(ref1.current.children);
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let tmp4 = null != arg0;
      if (tmp4) {
        tmp4 = tmp3 !== arg0;
      }
      if (!tmp4) {
        let tmp8 = ref1.current.children[tmp3];
        if (tmp8 != null) {
          let calculateVisibility = tmp8.calculateVisibility;
          if (calculateVisibility != null) {
            let calculateVisibilityResult = calculateVisibility();
          }
        }
      }
      continue;
    }
  }, []);
  const items6 = [callback];
  const items7 = [callback];
  const callback1 = excludedQuests.useCallback((nativeEvent) => {
    ref1.current.parent.scrollY = nativeEvent.nativeEvent.contentOffset.y;
    callback();
  }, items6);
  const callback2 = excludedQuests.useCallback((nativeEvent) => {
    ref1.current.parent.layout = nativeEvent.nativeEvent.layout;
    callback();
  }, items7);
  const tmp19 = isEligibleForQuests(excludedQuests.useState(false), 2);
  const first = tmp19[0];
  let closure_7 = tmp19[1];
  const items8 = [callback];
  const callback3 = excludedQuests.useCallback(() => {
    closure_7(true);
  }, []);
  const callback4 = excludedQuests.useCallback((nativeEvent, arg1) => {
    const children = ref1.current.children;
    const obj = { layout: nativeEvent.nativeEvent.layout };
    const merged = Object.assign(ref1.current.children[arg1]);
    children[arg1] = obj;
    callback(arg1);
  }, items8);
  const items9 = [stateFromStores];
  const callback5 = excludedQuests.useCallback((index) => {
    let num = arg1;
    if (arg1 === undefined) {
      num = 0;
    }
    if (null != ref.current) {
      const current = tmp.current;
      const scrollToIndex = current.scrollToIndex;
      const obj = { index, animated: !stateFromStores, viewOffset: -num + filters(sortMethod[11]).space.PX_8 };
      scrollToIndex(obj);
    }
  }, items9);
  const items10 = [callback];
  const callback6 = excludedQuests.useCallback((nativeEvent) => {
    ref1.current.parent.firstItemOffset = nativeEvent.nativeEvent.layout.height;
    callback();
  }, items10);
  const items11 = [first, stateFromStores, memo, callback5];
  const effect2 = excludedQuests.useEffect(() => {
    const tmp2 = null != memo && -1 !== tmp && first;
    if (tmp2) {
      callback5(memo);
      stateFromStoresArray.setState({ scrollToQuestId: null });
    }
  }, items11);
  ref = excludedQuests.useRef(0);
  const callback7 = excludedQuests.useCallback((nativeEvent) => {
    closure_9.current = nativeEvent.nativeEvent.layout.y;
  }, []);
  let closure_10 = excludedQuests.useRef(null);
  const callback8 = excludedQuests.useCallback((nativeEvent) => {
    closure_10.current = nativeEvent.nativeEvent.layout.y;
  }, []);
  const callback9 = excludedQuests.useCallback(() => {
    closure_10.current = null;
  }, []);
  const items12 = [first, tmp12, stateFromStores, callback5];
  const effect3 = excludedQuests.useEffect(() => {
    let ref4;
    if (first) {
      let obj = { equalityFn: Object.is, fireImmediately: true };
      let tmp2 = globalThis;
      const _Object = Object;
      return stateFromStoresArray.subscribe((scrollToSection) => scrollToSection.scrollToSection, (arg0) => {
        if (null != arg0) {
          callback5.setState({ scrollToSection: null });
          if (null != ref.current) {
            let num = ref2.current.parent.firstItemOffset;
            if (num == null) {
              num = 0;
            }
            if (arg0 === ref3.ORBS_ARCADE) {
              if (null != ref4.current) {
                closure_1_8(0, num - tmp8.current);
              }
            } else {
              const tmp2 = closure_1_1;
              if (tmp2) {
                closure_1_8(0, num - ref3.current);
              } else {
                const current = tmp13.current;
                const obj = { animated: !stateFromStores };
                current.scrollToEnd(obj);
              }
            }
          }
        }
      }, obj);
    }
  }, items12);
  const tmp30 = callback4((getUtmCurrentContext) => getUtmCurrentContext.getUtmCurrentContext());
  const obj5 = { name: scrollToQuestId(sortMethod[39]).ImpressionNames.QUEST_HOME, type: scrollToQuestId(sortMethod[39]).ImpressionTypes.VIEW, properties: { utm_source_current: tmp30.utmSourceCurrent, utm_medium_current: tmp30.utmMediumCurrent, utm_campaign_current: tmp30.utmCampaignCurrent, utm_content_current: tmp30.utmContentCurrent, tab: scrollToQuestId(sortMethod[23]).QuestTabs.ALL } };
  const tmp31 = filters(sortMethod[38]);
  ({ utm_source_current: tmp30.utmSourceCurrent, utm_medium_current: tmp30.utmMediumCurrent, utm_campaign_current: tmp30.utmCampaignCurrent, utm_content_current: tmp30.utmContentCurrent, tab: scrollToQuestId(sortMethod[23]).QuestTabs.ALL });
  tmp31(obj5);
  const items13 = [isEligibleForQuests];
  const effect4 = excludedQuests.useEffect(() => {
    const tmp = isEligibleForQuests;
    if (tmp) {
      const QuestHomeOpenTriggerPoint = QuestHomeOpenTriggerPoint2.QuestHomeOpenTriggerPoint;
      QuestHomeOpenTriggerPoint.trigger();
    }
  }, items13);
  const items14 = [filters, sortMethod, hasFetched, ref];
  const effect5 = excludedQuests.useEffect(() => {
    let tmp2 = null != ref.current;
    const tmp = ref;
    if (tmp2) {
      tmp2 = hasFetched;
    }
    if (tmp2) {
      const current = tmp.current;
      current.scrollToOffset({ offset: 0, animated: false });
    }
  }, items14);
  const obj7 = scrollToQuestId(sortMethod[23]);
  const obj8 = { selectedSortMethod: sortMethod, selectedFilters: filters, numQuestsVisible: arr3.length };
  const questHomeSortingFilteringAnalytics = obj7.useQuestHomeSortingFilteringAnalytics(obj8);
  const obj9 = scrollToQuestId(sortMethod[41]);
  const enabled = obj9.useVirtualCurrencyMobileEnabled().enabled;
  const QuestHomeBountiesFeatureGateExperiment = scrollToQuestId(sortMethod[42]).QuestHomeBountiesFeatureGateExperiment;
  const obj10 = { location: callback6.QUEST_HOME_MOBILE };
  const enabled2 = QuestHomeBountiesFeatureGateExperiment.useConfig(obj10).enabled;
  const OrbsHoldoutExperiment = scrollToQuestId(sortMethod[43]).OrbsHoldoutExperiment;
  const obj11 = { location: callback6.QUEST_HOME_MOBILE };
  const enabled3 = OrbsHoldoutExperiment.useConfig(obj11).enabled;
  const OrbsArcadeExperiment = scrollToQuestId(sortMethod[44]).OrbsArcadeExperiment;
  const obj12 = { location: callback6.QUEST_HOME_MOBILE };
  let enabled4 = OrbsArcadeExperiment.useConfig(obj12).enabled;
  const obj13 = scrollToQuestId(sortMethod[45]);
  const params = obj13.useRoute().params;
  previewAdCreativeIds = undefined;
  if (params != null) {
    previewAdCreativeIds = params.previewAdCreativeIds;
  }
  const tmpResult = tmp(tmp2[23]);
  const fetchQuestHomeBounties = tmpResult.useFetchQuestHomeBounties({ previewAdCreativeIds });
  isLoading = fetchQuestHomeBounties.isLoading;
  questHomeBounties = fetchQuestHomeBounties.questHomeBounties;
  const items15 = [previewAdCreativeIds, isLoading, questHomeBounties];
  const effect6 = obj2.useEffect(() => {
    if (null != previewAdCreativeIds) {
      if (0 !== previewAdCreativeIds.length) {
        const tmp8 = isLoading;
        if (!tmp8) {
          const found = questHomeBounties.find((id) => previewAdCreativeIds.includes(id.id));
          if (null != found) {
            const obj = { bountyId: found.id, sourceQuestContent: QuestTypes.QuestContent.VIDEO_MODAL_MOBILE, variant: BountiesModalTypes.BountiesModalVariant.VERTICAL_SCROLL };
            const showModal = BountiesModalActionCreatorsDefault.showModal;
            BountiesModalActionCreatorsDefault;
            showModal(obj);
          }
        }
      }
    }
  }, items15);
  let result = enabled && enabled2 && !enabled3;
  if (result) {
    const tmpResult5 = tmp(tmp2[47]);
    result = tmpResult5.shouldShowBountiesGivenFilters(filters);
  }
  c20 = result;
  const tmpResult6 = tmp(tmp2[48]);
  const questHomeOrbShopCarouselData = tmpResult6.useQuestHomeOrbShopCarouselData({ enabled: result });
  products = questHomeOrbShopCarouselData.products;
  obtainableOrbRewards = questHomeOrbShopCarouselData.obtainableOrbRewards;
  showPlaceholderCarousel = questHomeOrbShopCarouselData.showPlaceholderCarousel;
  if (enabled4) {
    enabled4 = enabled;
  }
  if (enabled4) {
    enabled4 = !enabled3;
  }
  if (enabled4) {
    enabled4 = 0 === filters.length;
  }
  const items16 = [enabled4, callback9];
  const effect7 = obj2.useEffect(() => {
    const tmp = enabled4;
    if (!tmp) {
      callback9();
    }
  }, items16);
  let closure_0 = tmp42;
  const tmpResult7 = tmp(tmp2[13]);
  navigation = tmpResult7.useNavigation();
  let closure_2 = obj2.useRef(false);
  let closure_3 = obj2.useRef(false);
  let closure_4 = obj2.useRef(false);
  const items17 = [result && !isLoading && questHomeBounties.length > 0];
  const effect8 = obj2.useEffect(() => {
    const tmp = closure_0;
    if (tmp) {
      closure_2.current = true;
    }
  }, items17);
  const effect9 = obj2.useEffect(() => {
    function handleBountiesModalPush(key) {
      if (key.key === handleBountiesModalPush(closure_2[14]).BOUNTIES_MODAL_KEY) {
        closure_1_3.current = true;
      }
    }
    let obj = navigation(closure_2[15]);
    const subscription = obj.subscribe("MODAL_PUSH", handleBountiesModalPush);
    return () => {
      const obj = filters(sortMethod[15]);
      obj.unsubscribe("MODAL_PUSH", handleBountiesModalPush);
    };
  }, []);
  const effect10 = obj2.useEffect(() => {
    function handleClaimSuccess() {
      closure_1_4.current = true;
    }
    let obj = navigation(closure_2[15]);
    const subscription = obj.subscribe("BOUNTIES_CLAIM_REWARD_SUCCESS", handleClaimSuccess);
    return () => {
      const obj = filters(sortMethod[15]);
      obj.unsubscribe("BOUNTIES_CLAIM_REWARD_SUCCESS", handleClaimSuccess);
    };
  }, []);
  const items18 = [navigation];
  const effect11 = obj2.useEffect(() => navigation.addListener("beforeRemove", () => {
    if (ref.current) {
      if (ref3.current) {
        const obj = closure_0(ref[16]);
        obj.fireSurveyAction(closure_0(ref[17]).SurveyActionTypes.BOUNTY_SESSION_COMPLETED);
      } else {
        const current = ref2.current;
        const fireSurveyAction = closure_0(ref[16]).fireSurveyAction;
        closure_0(ref[16]);
        const SurveyActionTypes = closure_0(ref[17]).SurveyActionTypes;
        if (current) {
          fireSurveyAction(SurveyActionTypes.BOUNTY_ABANDONED);
        } else {
          fireSurveyAction(SurveyActionTypes.BOUNTY_IMMEDIATE_DISMISSAL);
        }
      }
    }
  }), items18);
  const items19 = [result, enabled4, callback6, callback7, callback8, products, obtainableOrbRewards, showPlaceholderCarousel];
  const obj14 = { questIds: set, listeners: new Set() };
  const callback10 = obj2.useCallback(() => {
    const obj = { shouldShowBounties: _undefined, shouldShowOrbsArcade: enabled4, onLayout: callback6, onQuestsSectionHeaderLayout: callback7, onOrbsArcadeSectionLayout: callback8, orbShopProducts: products, obtainableOrbRewards, showOrbShopPlaceholderCarousel: showPlaceholderCarousel };
    return callback9(closure_23, obj);
  }, items19);
  const useRef = obj2.useRef;
  set = new Set();
  new Set();
  ref2 = useRef(obj14);
  const memo1 = obj2.useMemo(() => ({ itemVisiblePercentThreshold: 1, minimumViewTime: 0 }), []);
  const callback11 = obj2.useCallback((viewableItems) => {
    viewableItems = viewableItems.viewableItems;
    set = new Set(viewableItems.map((item) => item.item.id));
    const questIds = ref2.current.questIds;
    if (questIds.size !== set.size) {
      ref2.current.questIds = set;
      const listeners = tmp3.current.listeners;
      for (const item10031 of listeners) {
        let item10031Result = item10031();
        continue;
      }
    } else {
      const items = [];
      HermesBuiltin.arraySpread(items, tmp2, 0);
    }
  }, []);
  let mapped = arr3.map((id) => id.id);
  const items20 = [mapped.join(","), ref];
  const effect12 = obj2.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      const result = current.recomputeViewableItems();
    }
  }, items20);
  const items21 = [ref1];
  const items22 = [arr3, callback4];
  const callback12 = obj2.useCallback((item) => {
    let rewardVisibilityRef;
    item = item.item;
    const index = item.index;
    let obj = {
      questOrQuests: item,
      questContent: scrollToQuestId(sortMethod[28]).QuestContent.QUEST_HOME_MOBILE,
      questContentPosition: index,
      trackGuildAndChannelMetadata: false,
      visibilityRef: ref1,
      skipRemountKey: true,
      sourceQuestContent: scrollToQuestId(sortMethod[28]).QuestContent.QUEST_HOME_MOBILE,
      children() {
        const obj = { quest: item, questContentPosition: index, rewardVisibilityRef };
        return closure_15(closure_24, obj);
      }
    };
    const QuestContentImpressionTrackerNative = scrollToQuestId(sortMethod[49]).QuestContentImpressionTrackerNative;
    return callback9(QuestContentImpressionTrackerNative, obj);
  }, items21);
  let tmp56 = !isNavigationComplete;
  const callback13 = obj2.useCallback((arg0) => {
    const index = arg0;
    let obj = {
      onLayout(arg0) {
        const obj = index;
        if (null != arr3[index.index]) {
          callback4(arg0, arr3[index.index].id);
        }
        obj.onLayout(arg0);
      }
    };
    const merged = Object.assign(arg0);
    return callback9(isFetchingCurrentQuests, obj);
  }, items22);
  if (isNavigationComplete) {
    tmp56 = result && isLoading;
  }
  if (!tmp56) {
    if (isFetchingCurrentQuests) {
      isFetchingCurrentQuests = 0 === arr3.length;
    }
    tmp56 = isFetchingCurrentQuests;
  }
  isFetchingCurrentQuests = tmp56;
  ref3 = obj2.useRef(result);
  const items23 = [result];
  const effect13 = obj2.useEffect(() => {
    ref3.current = _undefined;
  }, items23);
  const items24 = [isEligibleForQuests];
  const effect14 = obj2.useEffect(() => {
    if (isEligibleForQuests) {
      let obj = QuestHomeRoundtripTrackerDefault;
      const obj2 = { includesBounties: ref3.current };
      obj.startTracking(obj2);
      return () => {
        const obj = filters(sortMethod[50]);
        obj.clearTracking();
      };
    }
  }, items24);
  const items25 = [isEligibleForQuests, tmp56];
  const effect15 = obj2.useEffect(() => {
    const tmp = isEligibleForQuests && !isFetchingCurrentQuests;
    if (tmp) {
      const obj2 = { includesBounties: ref3.current };
      const obj = QuestHomeRoundtripTrackerDefault;
      obj.stopTracking(obj2);
    }
  }, items25);
  tmp(tmp2[23]);
  let tmp63 = null;
  if (isEligibleForQuests) {
    let tmp65Result2;
    if (tmp56) {
      const obj15 = { style: items26, children: callback9(hasFetched, { animating: true }) };
      items26 = [tmp4.loadingContainer, containerStyle];
      tmp65Result2 = callback9(isFetchingCurrentQuests, obj15);
    } else if (0 === arr3.length) {
      const obj16 = { style: items27, children: tmp65Result };
      items27 = [tmp4.container, containerStyle];
      const tmp66 = isFetchingCurrentQuests;
      if (0 === filters.length) {
        tmp65Result = tmp65(isLoading, {});
      } else {
        const obj17 = { onClearFilters };
        tmp65Result = tmp65(questHomeBounties, obj17);
      }
      tmp65Result2 = tmp65(tmp66, obj16);
    } else {
      let num;
      const obj18 = { ref, contentContainerStyle: obj19, style: items28, accessibilityLabel: intl.string(tmp(tmp2[20]).t.JALI2K), data: arr3, renderItem: callback12, viewabilityConfig: memo1, onViewableItemsChanged: callback11, showsHorizontalScrollIndicator: false, ListHeaderComponent: callback10, CellRendererComponent: callback13, onLayout: callback2, onScroll: callback1, onLoad: callback3, scrollEventThrottle: 16 };
      const FlashList = tmp(tmp2[51]).FlashList;
      const tmp73 = callback9;
      if (!result) {
        num = tmp5(tmp2[11]).space.PX_16;
      } else {
        num = 0;
      }
      items28 = [tmp4.container, containerStyle];
      obj19 = { paddingTop: num, paddingBottom: bottom };
      intl = tmp(tmp2[20]).intl;
      tmp65Result2 = tmp73(FlashList, obj18);
    }
    tmp63 = tmp65Result2;
  }
  return tmp63;
});
let result = size.fileFinishedImporting("modules/quests/native/QuestHome.tsx");

export default memoResult;
