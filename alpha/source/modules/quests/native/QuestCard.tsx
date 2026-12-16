// Module ID: 17325
// Function ID: 17326
// Name: QuestCard
// Dependencies: [5, 32, 19, 17, 1390, 9781, 6176, 1082, 21, 575, 5310, 5318, 5307, 6179, 9789, 17278, 9814, 1508, 1501, 9930, 17326, 7697, 6067, 6072, 9831, 504, 9935, 9828, 9788, 9825, 9940, 6120, 11939, 5822, 17360, 9955, 9819, 9921, 6183, 9957, 5740, 17362, 2126, 14699, 8435, 9953, 1114, 9811, 9986, 17368, 9817, 9937, 9938, 5852, 5869, 9492, 1382, 8844, 5831, 17369, 6929, 17411, 6027, 5858, 1091, 5830, 17393, 6783, 17375, 14695, 17412, 5845, 17415, 8178, 11086, 17394, 2]

// Module 17325 (QuestCard)
import nativeDefault from "native" /* 575 */;
import intl16 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import ColorUtils from "ColorUtils" /* 5307 */;
import design_shared from "design/shared" /* 5318 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import MonitoringAgentDefault from "MonitoringAgent" /* 6067 */;
import MetricEvents from "MetricEvents" /* 6072 */;
import QuestConstants from "QuestConstants" /* 6176 */;
import AdCreativeType from "AdCreativeType" /* 6183 */;
import OrbsIcon from "OrbsIcon" /* 8844 */;
import QuestUtils from "QuestUtils" /* 9811 */;
import captureAdUserAction from "captureAdUserAction" /* 9819 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9831 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9921 */;
import AssetUtils from "AssetUtils" /* 9930 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 9957 */;
import openQuestAccessSuspendedBottomSheetDefault from "openQuestAccessSuspendedBottomSheet" /* 17360 */;
import openVideoQuestModalDefault from "openVideoQuestModal" /* 17368 */;
import VideoQuestModal from "VideoQuestModal" /* 17369 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1390 */;
import QuestStore_mod from "QuestStore" /* 9781 */;
import Constants from "Constants" /* 1082 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let authStore, c0, c1, id, theme;

let Fonts;
let StyleSheet;
let c10;
let closure_12;
let map1;
let metroRequire;
let obj10;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let size;
let size1;
let unpackModuleId;
let react = react_mod;
({ StyleSheet, View: metroRequire } = react_native);
let QuestStore = QuestStore_mod;
let QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
({ NOOP: c10, Fonts } = Constants);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
const BACKGROUND_SURFACE_HIGH = nativeDefault.colors.BACKGROUND_SURFACE_HIGH;
const BORDER_SUBTLE = nativeDefault.colors.BORDER_SUBTLE;
let PX_64 = nativeDefault.space.PX_64;
let createStyles = createStyles_mod;
let result = createStyles.experimental_createToken((theme) => {
  theme = theme.theme;
  const obj = design_shared;
  const isThemeDarkResult = obj.isThemeDark(theme);
  const internal = nativeDefault.internal;
  const resolveSemanticColor = internal.resolveSemanticColor;
  const colors = nativeDefault.colors;
  const semanticColor = resolveSemanticColor(theme, isThemeDarkResult ? colors.BACKGROUND_SURFACE_HIGH : colors.BLACK);
  const tmpResult = ColorUtils;
  return tmpResult.hexOpacityToRgba(semanticColor, 0);
});
createStyles = createStyles_mod;
let result1 = createStyles.experimental_createToken((theme) => {
  theme = theme.theme;
  const obj = design_shared;
  const isThemeDarkResult = obj.isThemeDark(theme);
  const internal = nativeDefault.internal;
  const resolveSemanticColor = internal.resolveSemanticColor;
  const colors = nativeDefault.colors;
  const semanticColor = resolveSemanticColor(theme, isThemeDarkResult ? colors.BACKGROUND_SURFACE_HIGH : colors.BLACK);
  let num = 0.5;
  const hexOpacityToRgba = ColorUtils.hexOpacityToRgba;
  ColorUtils;
  if (isThemeDarkResult) {
    num = 0.8;
  }
  return hexOpacityToRgba(semanticColor, num);
});
createStyles = createStyles_mod;
let result2 = createStyles.experimental_createToken((theme) => {
  theme = theme.theme;
  const obj = design_shared;
  const isThemeDarkResult = obj.isThemeDark(theme);
  const colors = nativeDefault.colors;
  return isThemeDarkResult ? colors.BACKGROUND_SURFACE_HIGH : colors.BLACK;
});
const PX_16 = nativeDefault.space.PX_16;
createStyles = createStyles_mod;
let obj = { container: obj2, heroContainer: obj3, heroImg: obj4, heroLinearGradientOverlay: StyleSheet.absoluteFillObject, previewBadge: rect, previewBadgeText: { textTransform: "uppercase" }, rewardImgContainer: size, heroFooterContainer: { display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end" }, heroFooterLeftContainer: { display: "flex", flexDirection: "column", alignItems: "flex-start", flexShrink: 1 }, gameLogoContainer: size1, promotedByRow: obj5, shrinkableText: { flexShrink: 1 }, detailsWrapper: obj6, detailsContainer: { display: "flex", flexDirection: "row" }, questName: obj7, bodyContainer: obj8, subtitleRow: obj9, rewardSubtitleRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", flexShrink: 1 }, orbWithAmountRow: { flexDirection: "row", alignItems: "center", flexShrink: 1 }, detailsTextContainer: { flex: 1, justifyContent: "center" }, buttonContainers: obj10, equalWidthContainer: { flexBasis: 0, flexGrow: 1, flexShrink: 1 } };
obj2 = { position: "relative", padding: 0, borderRadius: nativeDefault.radii.sm, backgroundColor: BACKGROUND_SURFACE_HIGH, marginBottom: nativeDefault.space.PX_16, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: nativeDefault.space.PX_12 };
obj4 = { resizeMode: "cover" };
let merged = Object.assign(StyleSheet.absoluteFillObject);
rect = { position: "absolute", top: nativeDefault.space.PX_8, right: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.sm };
let merged1 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
size = { height: 64, width: 64, marginRight: nativeDefault.space.PX_12 };
size1 = { width: 120, height: PX_64 + nativeDefault.space.PX_4 };
obj5 = { flexDirection: "row", alignItems: "center", flexWrap: "wrap", columnGap: nativeDefault.space.PX_4, rowGap: nativeDefault.space.PX_4 };
obj6 = { display: "flex", padding: nativeDefault.space.PX_12 };
obj7 = { marginBottom: nativeDefault.space.PX_4, fontSize: 12, lineHeight: 16, fontFamily: Fonts.PRIMARY_BOLD, letterSpacing: 0.2, textTransform: "uppercase" };
obj8 = { display: "flex", flexDirection: "column", gap: nativeDefault.space.PX_4 };
obj9 = { flexDirection: "row", alignItems: "center", rowGap: nativeDefault.space.PX_4, columnGap: nativeDefault.space.PX_8, flexWrap: "wrap" };
obj10 = { borderTopWidth: 1, borderTopColor: BORDER_SUBTLE, display: "flex", flexDirection: "row", alignItems: "center", padding: nativeDefault.space.PX_12 };
let closure_16 = createStyles(obj);
createStyles = createStyles_mod;
let closure_17 = createStyles.createStyleProperties({ gradientStart: result, gradientMid: result1, gradientEnd: result2 });
const memoResult = react.memo(function QuestCard(questContent) {
  let Button;
  let Button2;
  let Text;
  let confettiColors;
  let gradientEnd;
  let gradientMid;
  let gradientStart;
  let hasWatchVideoOnMobileTasks;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl8;
  let intl9;
  let isClaimingReward;
  let isFetchingRewardCode;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let items23;
  let items24;
  let items27;
  let items9;
  let obj14;
  let obj18;
  let obj23;
  let obj28;
  let obj32;
  let obj38;
  let obj40;
  let obj54;
  let obj56;
  let primaryCtaIcon;
  let product;
  let quest;
  let questContentPosition;
  let questEnrollmentBlockedUntil;
  let sourceQuestContent;
  let tmp110;
  let tmp13Result;
  let tmp4Result68;
  let tmp4Result69;
  let tmp4Result70;
  let tmp4Result82;
  let tmp97Result6;
  let videoQuestWatchCtaAccessibilityLabel;
  function showQuestBottomSheet() {
    const obj = ActionSheetActionCreatorsDefault;
    const obj2 = { questId: quest.id, questContentPosition: _asyncToGenerator, sourceQuestContent };
    obj.openLazy(asyncRequire(17362, dependencyMap.paths), "QuestBottomSheet", obj2);
  }
  function handleViewRequirements() {
    const VIEW_REQUIREMENTS = AnalyticsTypes.QuestContentCTA.VIEW_REQUIREMENTS;
    const obj = captureAdUserAction;
    const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: VIEW_REQUIREMENTS, surfaceId: QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() };
    obj.captureAdUserAction(obj2);
    const obj3 = ActionSheetActionCreatorsDefault;
    const obj4 = { questId: quest.id, questContentPosition: _asyncToGenerator, sourceQuestContent };
    obj3.openLazy(asyncRequire(17362, dependencyMap.paths), "QuestBottomSheet", obj4);
  }
  ({ onLayout: require, quest } = questContent);
  let QUEST_HOME_MOBILE = questContent.questContent;
  const containerPadding = questContent.containerPadding;
  if (undefined === QUEST_HOME_MOBILE) {
    let tmp = require;
    const tmp2 = QUEST_HOME_MOBILE;
    QUEST_HOME_MOBILE = require("QuestTypes").QuestContent.QUEST_HOME_MOBILE;
  }
  ({ questContentPosition: _asyncToGenerator, sourceQuestContent } = questContent);
  const isRewardVisible = questContent.isRewardVisible;
  const tmp3 = undefined === isRewardVisible || isRewardVisible;
  const tmp4 = require;
  let tmp5 = QUEST_HOME_MOBILE;
  let obj = require("getQuestLogger");
  let obj2 = { quest, location: QuestsExperimentLocations.QUEST_HOME_MOBILE };
  let tmp6 = QuestsExperimentLocations;
  react = obj.getQuestLogger(obj2);
  let obj3 = require("AnalyticsHooks");
  let closure_6 = obj3.useTrackQuestContentClickedWithImpression();
  let obj4 = require("hooks/QuestHooks");
  const questTaskDetails = obj4.useQuestTaskDetails(quest);
  let obj5 = require("hooks/QuestHooks");
  const userStatus = quest.userStatus;
  let enrolledAt;
  const completedRatio = obj5.useQuestCompletionDetails(quest).completedRatio;
  if (userStatus != null) {
    enrolledAt = userStatus.enrolledAt;
  }
  let tmp9 = null != enrolledAt;
  const tmp10 = closure_16();
  authStore = tmp10;
  const tmp4Result = tmp4(tmp5[17]);
  const isFocused = tmp4Result.useIsFocused();
  let tmp12 = !isFocused;
  if (isFocused) {
    tmp12 = !tmp3;
  }
  const diff = quest(tmp5[18])().width - 2 * hasWatchVideoOnMobileTasks;
  QuestStore = diff;
  let result = 0.2803030303030303 * diff;
  QuestsExperimentLocations = result;
  let obj7 = react;
  let items = [quest, diff, result];
  const memo = react.useMemo(() => {
    let tmp5;
    const obj = AssetUtils;
    const questAsset = obj.getQuestAsset(quest, AssetUtils.QuestAssetType.HERO);
    const obj2 = {};
    const isAnimated = questAsset.isAnimated;
    const merged = Object.assign(questAsset);
    const obj3 = AssetUtils;
    if (isAnimated) {
      size = { assetUrl: questAsset.url, width: QuestStore, height: QuestsExperimentLocations };
      let url = obj3.getScaledFirstFrameImageUrl(size);
      if (url == null) {
        url = questAsset.url;
      }
      obj2.url = url;
      tmp5 = obj2;
    } else {
      const size1 = { assetUrl: questAsset.url, width: QuestStore, height: QuestsExperimentLocations };
      obj2.url = obj3.getScaledImageUrl(size1);
      tmp5 = obj2;
    }
    return tmp5;
  }, items);
  const tmp4Result42 = tmp4(tmp5[20]);
  const questGameLogotypeAssetUrl = tmp4Result42.useQuestGameLogotypeAssetUrl(quest);
  ({ gradientEnd, gradientStart, gradientMid } = product());
  let items1 = [quest.id];
  const tmp19 = product();
  const tmp4Result43 = tmp4(tmp5[21]);
  const tmp20 = sourceQuestContent(tmp4Result43.useRecyclingState(null, items1), 2);
  const onPress = tmp20[0];
  let closure_11 = tmp22;
  let items2 = [tmp22];
  const callback = react.useCallback(() => {
    closure_11(false);
  }, items2);
  let items3 = [onPress, quest.id, QUEST_HOME_MOBILE];
  const effect = react.useEffect(() => {
    let items;
    if (false === first) {
      const obj = { name: MetricEvents.MetricEvents.QUEST_CONTENT_RENDERING_FAILURE, tags: items };
      const increment = MonitoringAgentDefault.increment;
      MonitoringAgentDefault;
      const _HermesInternal = HermesInternal;
      items = ["quest_id:" + quest.id, , ];
      const _HermesInternal2 = HermesInternal;
      const obj2 = AnalyticsTypes;
      items[1] = "quest_content:" + obj2.getQuestContentName(QUEST_HOME_MOBILE);
      items[2] = "reason:asset_loading_error";
      increment(obj);
    }
  }, items3);
  let tmp25 = authStore;
  const items4 = [authStore];
  const tmp4Result44 = tmp4(tmp5[25]);
  const stateFromStores = tmp4Result44.useStateFromStores(items4, () => authStore.getCurrentUser());
  const tmp4Result45 = tmp4(tmp5[26]);
  const defaultRewardNameWithArticle = tmp4Result45.getDefaultRewardNameWithArticle(quest.config, stateFromStores);
  const items5 = [QuestStore];
  const tmp4Result46 = tmp4(tmp5[25]);
  const stateFromStoresObject = tmp4Result46.useStateFromStoresObject(items5, () => {
    const obj = { reward: QuestStore.getRewards(quest.id), isFetchingRewardCode: QuestStore.isFetchingRewardCode(quest.id), isClaimingReward: QuestStore.isClaimingReward(quest.id), isEnrolling: QuestStore.isEnrolling(quest.id), questEnrollmentBlockedUntil: QuestStore.questEnrollmentBlockedUntil };
    return obj;
  });
  ({ isFetchingRewardCode, isClaimingReward, questEnrollmentBlockedUntil } = stateFromStoresObject);
  const isEnrolling = stateFromStoresObject.isEnrolling;
  const userStatus2 = quest.userStatus;
  let completedAt;
  const useQuestFormattedDate = tmp4(tmp5[16]).useQuestFormattedDate;
  tmp4(tmp5[16]);
  const tmp14 = hasWatchVideoOnMobileTasks;
  if (userStatus2 != null) {
    completedAt = userStatus2.completedAt;
  }
  const questFormattedDate = useQuestFormattedDate(completedAt, { year: "numeric", month: "long", day: "numeric" });
  const tmp4Result48 = tmp4(tmp5[27]);
  const hasWatchVideoTasksResult = tmp4Result48.hasWatchVideoTasks(quest);
  PX_64 = hasWatchVideoTasksResult;
  const tmp4Result49 = tmp4(tmp5[20]);
  hasWatchVideoOnMobileTasks = tmp4Result49.useHasWatchVideoOnMobileTasks(quest.config);
  const userStatus3 = quest.userStatus;
  let enrolledAt1;
  if (userStatus3 != null) {
    enrolledAt1 = userStatus3.enrolledAt;
  }
  let tmp35 = null != enrolledAt1;
  const userStatus4 = quest.userStatus;
  let completedAt1;
  if (userStatus4 != null) {
    completedAt1 = userStatus4.completedAt;
  }
  let tmp97Result10 = null != completedAt1;
  const userStatus5 = quest.userStatus;
  let claimedAt;
  if (userStatus5 != null) {
    claimedAt = userStatus5.claimedAt;
  }
  closure_16 = tmp39;
  const tmp4Result50 = tmp4(tmp5[28]);
  const isQuestExpiredResult = tmp4Result50.isQuestExpired(quest);
  const tmp4Result51 = tmp4(tmp5[29]);
  const isQuestExpiredButWithinThirtyDayLookback = tmp4Result51.getIsQuestExpiredButWithinThirtyDayLookback(quest);
  const tmp4Result52 = tmp4(tmp5[30]);
  const skuId = tmp4Result52.getDefaultReward(quest.config).skuId;
  const tmp42 = quest(tmp5[31])();
  const tmp4Result53 = tmp4(tmp5[11]);
  const isThemeDarkResult = tmp4Result53.isThemeDark(tmp42);
  const tmp4Result54 = tmp4(tmp5[26]);
  const result1 = tmp4Result54.hasCollectiblesQuestReward(quest.config);
  let tmp46 = null;
  const useFetchCollectiblesProduct = tmp4(tmp5[32]).useFetchCollectiblesProduct;
  tmp4(tmp5[32]);
  if (result1) {
    tmp46 = null;
    if (tmp97Result10) {
      tmp46 = skuId;
    }
  }
  const fetchCollectiblesProduct = useFetchCollectiblesProduct(tmp46);
  product = fetchCollectiblesProduct.product;
  const isFetching = fetchCollectiblesProduct.isFetching;
  const items6 = [tmp25];
  const tmp4Result56 = tmp4(tmp5[25]);
  const currentUserHasVerifiedEmailOrPhone = tmp4Result56.useStateFromStores(items6, () => {
    const currentUser = authStore.getCurrentUser();
    result = undefined;
    if (currentUser != null) {
      result = currentUser.hasVerifiedEmailOrPhone();
    }
    return result;
  });
  const items7 = [tmp25];
  const tmp4Result57 = tmp4(tmp5[25]);
  const currentUserHasVerifiedEmail = tmp4Result57.useStateFromStores(items7, () => {
    const currentUser = authStore.getCurrentUser();
    let verified;
    if (currentUser != null) {
      verified = currentUser.verified;
    }
    return verified;
  });
  const tmp4Result58 = tmp4(tmp5[20]);
  const mobileActivityQuest = tmp4Result58.useMobileActivityQuest(quest);
  const isMobileActivityQuest = mobileActivityQuest.isMobileActivityQuest;
  const launchMobileActivity = mobileActivityQuest.launchMobileActivity;
  const questApplication = mobileActivityQuest.questApplication;
  const tmp4Result59 = tmp4(tmp5[33]);
  const token = tmp4Result59.useToken(tmp13(tmp5[9]).colors.BACKGROUND_BASE_LOWER);
  const tmp4Result60 = tmp4(tmp5[33]);
  const token1 = tmp4Result60.useToken(tmp13(tmp5[9]).colors.BACKGROUND_BASE_LOW);
  let tmp52 = null != questEnrollmentBlockedUntil;
  const tmp4Result61 = tmp4(tmp5[33]);
  const token2 = tmp4Result61.useToken(tmp13(tmp5[9]).colors.BACKGROUND_BASE_LOWEST);
  if (tmp52) {
    tmp52 = !tmp35;
  }
  if (tmp52) {
    tmp52 = !tmp97Result10;
  }
  if (tmp52) {
    tmp52 = !tmp39;
  }
  const tmp4Result62 = tmp4(tmp5[16]);
  const isQuestAccessSuspended = tmp4Result62.useIsQuestAccessSuspended();
  let obj6 = {
    disabled: true,
    onPressDisabled() {
      const obj = { questId: quest.id, questContent: QUEST_HOME_MOBILE, questContentCTA: AnalyticsTypes.QuestContentCTA.QUEST_ACCESS_SUSPENDED, sourceQuestContent };
      closure_6(obj);
      openQuestAccessSuspendedBottomSheetDefault();
    }
  };
  const tmp4Result63 = tmp4(tmp5[16]);
  const questFormattedDate1 = tmp4Result63.useQuestFormattedDate(quest.config.expiresAt, { month: "numeric", day: "numeric" });
  const tmp4Result64 = tmp4(tmp5[35]);
  const getQuestImpressionId = tmp4Result64.useGetQuestImpressionId();
  const items8 = [quest, QUEST_HOME_MOBILE, getQuestImpressionId, sourceQuestContent];
  const callback1 = obj7.useCallback(() => {
    const obj = QuestPlatformUtils;
    const obj2 = { content: QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK, impressionId: getQuestImpressionId(), sourceQuestContent };
    obj.openGameLinkDirectly(quest, obj2);
  }, items8);
  const tmp4Result65 = tmp4(tmp5[43]);
  const primaryCtaCopy = tmp4Result65.usePrimaryCtaCopy({ quest, application: questApplication, shortText: true });
  let closure_0;
  const tmp4Result66 = tmp4(tmp5[30]);
  const ctaLink = tmp4Result66.getCtaLink(quest.config);
  if (null != product) {
    const styles2 = product.styles;
    let buttonColors;
    if (styles2 != null) {
      buttonColors = styles2.buttonColors;
    }
    if (buttonColors == null) {
      buttonColors = [];
    }
    let obj8 = { buttonColors, confettiColors, backgroundColors: items9 };
    const styles = product.styles;
    confettiColors = undefined;
    if (styles != null) {
      confettiColors = styles.confettiColors;
    }
    if (confettiColors == null) {
      confettiColors = [];
    }
    items9 = [tmp13(tmp5[44])(token1), tmp13(tmp5[44])(token), tmp13(tmp5[44])(token2)];
    product.styles = obj8;
  }
  let tmp97Result8 = "" !== ctaLink;
  if (null != claimedAt) {
    const MobileQuestRewardButtonToSecondaryButtonExperiment = tmp4(tmp5[45]).MobileQuestRewardButtonToSecondaryButtonExperiment;
    let obj9 = { location: tmp6.QUEST_HOME_MOBILE };
    if (MobileQuestRewardButtonToSecondaryButtonExperiment.getConfig(obj9).enabled) {
      let obj11;
      if (tmp97Result8) {
        let obj10 = {
          text: quest.config.ctaConfig.buttonLabel,
          variant: "secondary",
          onPress() {
                  callback1();
                }
        };
        obj11 = obj10;
      }
      obj18 = obj11;
    }
    obj11 = {
      text: intl5.string(tmp4(tmp5[46]).t.vTgCWx),
      loading: isFetching,
      onPress() {
          const SHOW_REWARD = AnalyticsTypes.QuestContentCTA.SHOW_REWARD;
          const obj = captureAdUserAction;
          const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: SHOW_REWARD, surfaceId: QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() };
          obj.captureAdUserAction(obj2);
          const obj3 = QuestUtils;
          const obj4 = { product, quest, questContent: QUEST_HOME_MOBILE, questContentPosition: _asyncToGenerator, sourceQuestContent };
          obj3.viewReward(obj4);
        }
    };
    intl5 = tmp4(tmp5[46]).intl;
  } else {
    if (tmp97Result10) {
      let obj12 = {
        text: intl4.string(tmp4(tmp5[46]).t.cfY4PE),
        loading: isClaimingReward,
        onPress() {
              const CLAIM_REWARD = AnalyticsTypes.QuestContentCTA.CLAIM_REWARD;
              const obj = captureAdUserAction;
              const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: CLAIM_REWARD, surfaceId: QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() };
              obj.captureAdUserAction(obj2);
              const obj3 = QuestUtils;
              const obj4 = { product, quest, questContent: QUEST_HOME_MOBILE, questContentPosition: _asyncToGenerator, currentUserHasVerifiedEmailOrPhone, currentUserHasVerifiedEmail, sourceQuestContent };
              result = obj3.handleRewardClaimThenView(obj4);
            }
      };
      intl4 = tmp4(tmp5[46]).intl;
      if (!isClaimingReward) {
        isClaimingReward = isFetchingRewardCode;
      }
      if (!isClaimingReward) {
        isClaimingReward = isFetching;
      }
      let tmp76 = null;
      if (isQuestAccessSuspended) {
        tmp76 = obj6;
      }
      let merged = Object.assign(tmp76);
      obj18 = obj12;
    }
    if (isQuestExpiredResult) {
      let obj13 = { text: intl3.formatToPlainString(tmp4(tmp5[46]).t["6p8BZx"], obj14), loading: isClaimingReward || isFetchingRewardCode || isFetching, disabled: true, variant: "secondary", onPress };
      intl3 = tmp4(tmp5[46]).intl;
      obj14 = { expiryDate: questFormattedDate1 };
      obj18 = obj13;
    } else {
      if (tmp35) {
        const tmp4Result67 = tmp4(tmp5[27]);
        if (tmp4Result67.hasAchievementInPlatformTask(quest)) {
          let obj15 = { text: intl2.string(tmp4(tmp5[46]).t.bnuYkB), onPress: handleViewRequirements };
          intl2 = tmp4(tmp5[46]).intl;
          obj18 = obj15;
        }
      }
      if (tmp35) {
        if (hasWatchVideoTasksResult) {
          let obj16 = {
            text: tmp4Result68.getVideoQuestWatchCtaText(questTaskDetails),
            accessibilityLabel: tmp4Result69.getVideoQuestWatchCtaAccessibilityLabel(questTaskDetails),
            disabled: false,
            onPress() {
                      logger.log("Navigating to video quest bottom sheet");
                      const WATCH_VIDEO = AnalyticsTypes.QuestContentCTA.WATCH_VIDEO;
                      const obj = captureAdUserAction;
                      const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: WATCH_VIDEO, surfaceId: QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() };
                      obj.captureAdUserAction(obj2);
                      const tmp5 = hasWatchVideoOnMobileTasks;
                      if (tmp5) {
                        const obj4 = { questId: quest.id, sourceQuestContent };
                        openVideoQuestModalDefault(obj4);
                      } else {
                        const obj5 = { questId: quest.id, questContentPosition: _asyncToGenerator, sourceQuestContent };
                        const obj3 = ActionSheetActionCreatorsDefault;
                        obj3.openLazy(asyncRequire(17362, dependencyMap.paths), "QuestBottomSheet", obj5);
                      }
                    }
          };
          tmp4Result68 = tmp4(tmp5[48]);
          let tmp71 = null;
          tmp4Result69 = tmp4(tmp5[48]);
          if (isQuestAccessSuspended) {
            tmp71 = obj6;
          }
          let merged1 = Object.assign(tmp71);
          obj18 = obj16;
        }
      }
      if (tmp35) {
        if (isMobileActivityQuest) {
          let obj17 = {
            text: primaryCtaCopy,
            icon: tmp4Result70.getPrimaryCtaIcon(quest),
            disabled: false,
            onPress() {
                      const LAUNCH_MOBILE_ACTIVITY = AnalyticsTypes.QuestContentCTA.LAUNCH_MOBILE_ACTIVITY;
                      const obj = captureAdUserAction;
                      const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: LAUNCH_MOBILE_ACTIVITY, surfaceId: QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() };
                      obj.captureAdUserAction(obj2);
                      callback3();
                    }
          };
          let tmp67 = null;
          tmp4Result70 = tmp4(tmp5[47]);
          if (isQuestAccessSuspended) {
            tmp67 = obj6;
          }
          let merged2 = Object.assign(tmp67);
          obj18 = obj17;
        }
      }
      if (tmp35) {
        if (!hasWatchVideoTasksResult) {
          if (!isMobileActivityQuest) {
            obj18 = {
              text: intl.string(tmp4(tmp5[46]).t.JiosAn),
              variant: "secondary",
              disabled: false,
              onPress() {
                          logger.log("Navigating to console connection action sheet");
                          handleViewRequirements();
                        }
            };
            intl = tmp4(tmp5[46]).intl;
          }
        }
      }
      let obj19 = {
        text: primaryCtaCopy,
        disabled: false,
        loading: isEnrolling,
        accessibilityLabel: videoQuestWatchCtaAccessibilityLabel,
        icon: primaryCtaIcon,
        onPress() {
              return closure_0(...arguments);
            }
      };
      videoQuestWatchCtaAccessibilityLabel = undefined;
      if (hasWatchVideoTasksResult) {
        const tmp4Result71 = tmp4(tmp5[48]);
        videoQuestWatchCtaAccessibilityLabel = tmp4Result71.getVideoQuestWatchCtaAccessibilityLabel(questTaskDetails);
      }
      primaryCtaIcon = undefined;
      if (isMobileActivityQuest) {
        const tmp4Result72 = tmp4(tmp5[47]);
        primaryCtaIcon = tmp4Result72.getPrimaryCtaIcon(quest);
      }
      closure_0 = _asyncToGenerator(async (arg0, value) => {
        if (questContent === 2) {
          questContent = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            questContent = 2;
            if (0 === id) {
              if (arg0 === 1) {
                questContent = 3;
                throw value;
              } else if (arg0 === 2) {
                questContent = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                logger.log("Enrolling in quest");
                tmp(QUEST_HOME_MOBILE[50]);
                const obj4 = { questContent, questContentCTA: null, sourceQuestContent: null };
                const tmp35 = isMobileActivityQuest;
                if (!tmp35) {
                  let START_QUEST;
                  const tmp16 = closure_1_14;
                  if (!tmp16) {
                    START_QUEST = tmp28(QUEST_HOME_MOBILE[24]).QuestContentCTA.ACCEPT_QUEST;
                  }
                  obj4.questContentCTA = START_QUEST;
                  obj4.sourceQuestContent = sourceQuestContent;
                  id = 1;
                  questContent = 1;
                  const obj5 = { value: tmp31(tmp33, obj4), done: false };
                  return obj5;
                }
                START_QUEST = tmp28(QUEST_HOME_MOBILE[24]).QuestContentCTA.START_QUEST;
              }
            } else if (arg0 === 1) {
              questContent = 3;
              throw value;
            } else if (arg0 === 2) {
              questContent = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              const tmp25 = closure_1_14;
              if (tmp25) {
                const tmp5 = hasWatchVideoOnMobileTasks;
                if (tmp5) {
                  const obj = { questId: id.id, sourceQuestContent };
                  quest(QUEST_HOME_MOBILE[49])(obj);
                }
                questContent = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
              const tmp6 = isMobileActivityQuest;
              if (tmp6) {
                callback3();
              } else {
                showQuestBottomSheet();
              }
            }
          } catch (tmp20) {
            questContent = 3;
            throw tmp20;
          }
        }
      });
      let tmp63 = null;
      if (isQuestAccessSuspended) {
        tmp63 = obj6;
      }
      let merged3 = Object.assign(tmp63);
      obj18 = obj19;
    }
  }
  const intl6 = tmp4(tmp5[46]).intl;
  let obj20 = { questName: quest.config.messages.questName };
  const formatToPlainStringResult = intl6.formatToPlainString(tmp4(tmp5[46]).t.EAYZAr, obj20);
  const tmp4Result73 = tmp4(tmp5[26]);
  const result2 = tmp4Result73.hasVirtualCurrencyReward(quest.config);
  const tmp4Result74 = tmp4(tmp5[51]);
  const questOrbMultiplierEligibility = tmp4Result74.useQuestOrbMultiplierEligibility();
  const tmp4Result75 = tmp4(tmp5[16]);
  let shouldShowBonusOrbsUX = tmp4Result75.useShouldShowBonusOrbsUX(quest, questOrbMultiplierEligibility);
  const userStatus6 = quest.userStatus;
  let orbQuantityClaimed;
  const tmp84 = shouldShowBonusOrbsUX && questOrbMultiplierEligibility === tmp4(tmp5[52]).QuestOrbMultiplierEligibilityType.NITRO;
  if (userStatus6 != null) {
    orbQuantityClaimed = userStatus6.orbQuantityClaimed;
  }
  if (orbQuantityClaimed == null) {
    const tmp4Result76 = tmp4(tmp5[26]);
    orbQuantityClaimed = tmp4Result76.getVirtualCurrencyRewardOrbQuantity(quest.config);
  }
  const tmp4Result77 = tmp4(tmp5[26]);
  const questOrbRewardQuantityForUser = tmp4Result77.getQuestOrbRewardQuantityForUser(quest.config, stateFromStores);
  const tmp4Result78 = tmp4(tmp5[26]);
  const defaultRewardName = tmp4Result78.getDefaultRewardName(quest.config, stateFromStores);
  const tmp4Result79 = tmp4(tmp5[53]);
  const fontScale = tmp4Result79.useFontScale();
  const tmp4Result80 = tmp4(tmp5[54]);
  const scaledTextLineHeight = tmp4Result80.useScaledTextLineHeight("body-md/semibold");
  const tmp4Result81 = tmp4(tmp5[43]);
  const questDescription = tmp4Result81.useQuestDescription(quest, sourceQuestContent, tmp6.QUEST_HOME_MOBILE, tmp4(tmp5[55]).GameProfileSources.QuestHome);
  const result3 = 16 * Math.min(fontScale, 1.3);
  const items10 = [null != claimedAt, result2, questOrbRewardQuantityForUser, orbQuantityClaimed, defaultRewardName, defaultRewardNameWithArticle, result3, scaledTextLineHeight, , , ];
  ({ orbWithAmountRow: arr13[8], rewardSubtitleRow: arr13[9], shrinkableText: arr13[10] } = tmp10);
  let tmp93 = isQuestExpiredResult;
  const memo1 = obj7.useMemo(() => {
    let format;
    let format2;
    let intl;
    let intl2;
    let items;
    let items1;
    let items2;
    let items3;
    let obj12;
    let obj16;
    let obj18;
    let obj20;
    let obj6;
    let obj8;
    let prop;
    let prop1;
    let tmp15Result;
    let num = 0;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      num = 16 / scaledTextLineHeight;
    }
    result = tmp / 8;
    const obj2 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", style: authStore.shrinkableText };
    size = { width: tmp, height: tmp, marginRight: result, marginTop: 0, transform: items };
    items = [{ translateY: num }];
    if (closure_16) {
      const tmp8 = result2;
      if (tmp8) {
        const obj3 = { style: authStore.orbWithAmountRow, children: items1 };
        const obj4 = { size: "custom", color: "mobile-text-heading-primary", style: size };
        items1 = [unpackModuleId(OrbsIcon.OrbsIcon, obj4), , ];
        const obj5 = { style: obj6 };
        obj6 = { width: result };
        items1[1] = unpackModuleId(metroRequire, obj5);
        const obj7 = { children: format2(prop, obj8) };
        const Text5 = tmp2(5831).Text;
        const merged = Object.assign(obj2);
        const intl4 = tmp2(1114).intl;
        format2 = intl4.format;
        let num4 = orbQuantityClaimed;
        prop = tmp2(1114).t["nLXlh+"];
        const tmp31 = authStore2;
        const tmp32 = metroRequire;
        const tmp33 = unpackModuleId;
        if (orbQuantityClaimed == null) {
          num4 = 0;
        }
        obj8 = { orbAmount: num4 };
        items1[2] = tmp33(Text5, obj7);
        tmp15Result = tmp31(tmp32, obj3);
      }
      return tmp15Result;
    }
    if (closure_16) {
      const obj9 = { children: defaultRewardName };
      const Text4 = tmp2(5831).Text;
      const merged1 = Object.assign(obj2);
      tmp15Result = unpackModuleId(Text4, obj9);
    } else {
      const tmp9 = result2;
      if (tmp9) {
        const obj10 = { style: authStore.rewardSubtitleRow, children: items2 };
        const obj11 = { children: intl2.format(intl16.t["0IUT4Y"], obj12) };
        const Text2 = tmp2(5831).Text;
        const merged2 = Object.assign(obj2);
        intl2 = tmp2(1114).intl;
        obj12 = {
          rewardWithArticleHook() {
                return null;
              }
        };
        items2 = [unpackModuleId(Text2, obj11), ];
        const obj13 = { style: authStore.orbWithAmountRow, children: items3 };
        const obj14 = { size: "custom", color: "mobile-text-heading-primary", style: size };
        items3 = [unpackModuleId(OrbsIcon.OrbsIcon, obj14), , ];
        const obj15 = { style: obj16 };
        obj16 = { width: result };
        items3[1] = unpackModuleId(metroRequire, obj15);
        const obj17 = { children: format(prop1, obj18) };
        const Text3 = tmp2(5831).Text;
        const merged3 = Object.assign(obj2);
        const intl3 = tmp2(1114).intl;
        format = intl3.format;
        let num3 = questOrbRewardQuantityForUser;
        prop1 = tmp2(1114).t["nLXlh+"];
        const tmp17 = unpackModuleId;
        if (questOrbRewardQuantityForUser == null) {
          num3 = 0;
        }
        obj18 = { orbAmount: num3 };
        items3[2] = tmp17(Text3, obj17);
        items2[1] = authStore2(metroRequire, obj13);
        tmp15Result = tmp15(tmp16, obj10);
      } else {
        const obj19 = { children: intl.format(intl16.t["0IUT4Y"], obj20) };
        const Text = tmp2(5831).Text;
        const merged4 = Object.assign(obj2);
        intl = tmp2(1114).intl;
        obj20 = {
          rewardWithArticleHook() {
                return defaultRewardNameWithArticle;
              }
        };
        tmp15Result = unpackModuleId(Text, obj19);
      }
    }
  }, items10);
  if (isQuestExpiredResult) {
    tmp93 = tmp97Result10;
  }
  if (tmp93) {
    tmp93 = !tmp39;
  }
  let formatToPlainStringResult1 = questDescription;
  if (tmp93) {
    const intl7 = tmp4(tmp5[46]).intl;
    const obj21 = { date: questFormattedDate };
    formatToPlainStringResult1 = intl7.formatToPlainString(tmp4(tmp5[46]).t["l1jCM/"], obj21);
  }
  const items11 = [quest.id, sourceQuestContent];
  const callback2 = obj7.useCallback(() => {
    const obj = { questId: quest.id, initialStep: VideoQuestModal.VideoQuestModalSteps.WATCH_VIDEO, sourceQuestContent };
    const tmp = openVideoQuestModalDefault;
    tmp(obj);
  }, items11);
  const items12 = [launchMobileActivity];
  const callback3 = obj7.useCallback(_asyncToGenerator(async (arg0, value) => {
    let v3;
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const obj2 = c0(QUEST_HOME_MOBILE[47]);
            result = obj2.dismissOverlayScreens();
            c1 = 1;
            c0 = 1;
            const obj5 = { value: launchMobileActivity(), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp8) {
        c0 = 3;
        throw tmp8;
      }
    }
  }), items12);
  const obj22 = {
    style: items13,
    onLayout(arg0) {
      if (require != null) {
        tmp(arg0, quest.id);
      }
    },
    children: defaultRewardNameWithArticle(tmp13Result, obj23)
  };
  items13 = [tmp10.container, { marginHorizontal: tmp14 - containerPadding }];
  const Card = tmp4(tmp5[60]).Card;
  const obj24 = { style: items14, children: items15 };
  items14 = [tmp10.heroContainer, { minHeight: result, backgroundColor: gradientEnd }];
  items15 = [, , , ];
  obj23 = { visible: tmp84, glow: true, children: items20 };
  const obj25 = { source: { uri: memo.url }, style: tmp10.heroImg, onError: callback, accessible: true, accessibilityRole: "image", accessibilityLabel: quest.config.messages.questName };
  tmp13Result = quest(tmp5[61]);
  items15[0] = closure_11(quest(tmp5[62]), obj25);
  const obj26 = { style: tmp10.heroLinearGradientOverlay, start: tmp4(tmp5[64]).VerticalGradient.START, end: tmp4(tmp5[64]).VerticalGradient.END, colors: items16 };
  items16 = [gradientStart, gradientMid, gradientEnd];
  const tmp13Result3 = quest(tmp5[63]);
  items15[1] = closure_11(tmp13Result3, obj26);
  let preview = quest.preview;
  if (preview) {
    const obj27 = { style: tmp10.previewBadge, children: closure_11(Text, obj28) };
    obj28 = { variant: "body-xs/semibold", color: "text-overlay-light", style: tmp10.previewBadgeText, children: intl8.string(tmp4(tmp5[46]).t.SKNnqq) };
    Text = tmp4(tmp5[58]).Text;
    intl8 = tmp4(tmp5[46]).intl;
    preview = tmp97(tmp100, obj27);
  }
  items15[2] = preview;
  const obj29 = { style: tmp10.heroFooterContainer, children: items19 };
  const obj30 = { style: tmp10.heroFooterLeftContainer, children: items17 };
  const obj31 = { style: tmp10.gameLogoContainer, align: "flex-start", justify: "flex-end", children: closure_11(quest(tmp5[66]), obj32) };
  const Stack = tmp4(tmp5[65]).Stack;
  obj32 = { assetUrl: questGameLogotypeAssetUrl, width: 120, maxHeight: PX_64, onError: callback };
  items17 = [closure_11(Stack, obj31), ];
  let str = "text-overlay-light";
  let str2 = "text-overlay-light";
  const obj33 = { style: tmp10.promotedByRow, children: items18 };
  let Text2 = tmp4(tmp5[58]).Text;
  if (isThemeDarkResult) {
    str2 = "text-muted";
  }
  const obj34 = { variant: "body-xs/medium", color: str2, style: tmp10.shrinkableText, children: intl9.string(tmp4(tmp5[46]).t.VAbKhK) };
  intl9 = tmp4(tmp5[46]).intl;
  items18 = [closure_11(Text2, obj34), , ];
  const obj35 = { source: quest(tmp5[67]), style: { height: 16, width: 16 }, accessible: true, accessibilityRole: "image", accessibilityLabel: intl10.string(tmp4(tmp5[46]).t.OfMjx9) };
  const tmp13Result4 = quest(tmp5[62]);
  intl10 = tmp4(tmp5[46]).intl;
  items18[1] = closure_11(tmp13Result4, obj35);
  const obj36 = { variant: "body-xs/medium", color: "text-overlay-light", style: tmp10.shrinkableText, children: quest.config.messages.gamePublisher };
  items18[2] = closure_11(tmp4(tmp5[58]).Text, obj36);
  items17[1] = defaultRewardNameWithArticle(closure_6, obj33);
  items19 = [defaultRewardNameWithArticle(closure_6, obj30), ];
  let tmp97Result = !isQuestExpiredResult && !tmp39;
  if (tmp97Result) {
    let Text3 = tmp4(tmp5[58]).Text;
    if (isThemeDarkResult) {
      str = "text-default";
    }
    const obj37 = { variant: "body-xs/medium", color: str, style: tmp10.shrinkableText, children: intl11.format(tmp4(tmp5[46]).t["7D8r4F"], obj38) };
    intl11 = tmp4(tmp5[46]).intl;
    obj38 = { expiryDate: questFormattedDate1 };
    tmp97Result = tmp97(Text3, obj37);
  }
  items19[1] = tmp97Result;
  items15[3] = defaultRewardNameWithArticle(closure_6, obj29);
  items20 = [defaultRewardNameWithArticle(closure_6, obj24), , ];
  const obj39 = { style: tmp10.detailsWrapper, children: defaultRewardNameWithArticle(closure_6, obj40) };
  obj40 = { style: tmp10.detailsContainer, children: items21 };
  const obj41 = { style: tmp10.rewardImgContainer, children: tmp97Result6 };
  if (tmp9) {
    const obj42 = { quest, progress: completedRatio, size: "sm", paused: tmp12 };
    tmp97Result6 = tmp97(tmp13(tmp5[68]), obj42);
  } else {
    size = { quest, height: 64, width: 64, paused: tmp12 };
    tmp97Result6 = tmp97(tmp13(tmp5[69]), size);
  }
  items21 = [closure_11(closure_6, obj41), ];
  const obj43 = { style: tmp10.detailsTextContainer, children: items22 };
  items22 = [, ];
  const obj44 = { variant: "body-sm/medium", color: "text-brand", style: tmp10.questName, accessibilityRole: "header", children: formatToPlainStringResult };
  items22[0] = closure_11(tmp4(tmp5[58]).Text, obj44);
  const obj46 = { style: tmp10.subtitleRow, children: items23 };
  items23 = [memo1, ];
  const obj45 = { style: tmp10.bodyContainer, children: items24 };
  if (shouldShowBonusOrbsUX) {
    const obj47 = { questId: quest.config.id, orbMultiplierEligibility: questOrbMultiplierEligibility };
    shouldShowBonusOrbsUX = tmp97(tmp4(tmp5[70]).QuestOrbMultiplierPerkPill, obj47);
  }
  items23[1] = shouldShowBonusOrbsUX;
  items24 = [defaultRewardNameWithArticle(closure_6, obj46), ];
  let tmp97Result7 = null != formatToPlainStringResult1;
  if (tmp97Result7) {
    const obj48 = { variant: "body-sm/medium", color: "text-muted", children: formatToPlainStringResult1 };
    tmp97Result7 = tmp97(tmp4(tmp5[58]).Text, obj48);
  }
  items24[1] = tmp97Result7;
  items22[1] = defaultRewardNameWithArticle(closure_6, obj45);
  items21[1] = defaultRewardNameWithArticle(closure_6, obj43);
  items20[1] = closure_11(closure_6, obj39);
  const obj49 = { direction: "horizontal", align: "center", spacing: quest(tmp5[9]).space.PX_8, style: tmp10.buttonContainers, children: items27 };
  const Stack2 = tmp4(tmp5[65]).Stack;
  const obj50 = { children: null };
  const tmp106 = questEnrollmentBlockedUntil;
  if (tmp52) {
    const obj51 = { grow: true, onPress, variant: "secondary", disabled: true, text: intl12.string(tmp4(tmp5[46]).t.V293qn) };
    const Button3 = tmp4(tmp5[71]).Button;
    intl12 = tmp4(tmp5[46]).intl;
    const items25 = [closure_11(Button3, obj51), ];
    const obj52 = {
      onPress: function showQuestEnrollmentBlockedBottomSheet() {
          const obj = ActionSheetActionCreatorsDefault;
          const obj2 = { questId: quest.id, questEnrollmentBlockedUntil, sourceQuestContent };
          obj.openLazy(asyncRequire(17415, dependencyMap.paths), "QuestEnrollmentBlockedBottomSheet", obj2);
        },
      variant: "tertiary",
      text: intl13.string(tmp4(tmp5[46]).t.vY9GgG)
    };
    const Button4 = tmp4(tmp5[71]).Button;
    intl13 = tmp4(tmp5[46]).intl;
    items25[1] = closure_11(Button4, obj52);
    obj50.children = items25;
    tmp110 = obj50;
  } else {
    if (tmp97Result8) {
      tmp97Result8 = !tmp52;
    }
    if (tmp97Result8) {
      tmp97Result8 = !isQuestExpiredResult;
    }
    if (tmp97Result8) {
      tmp97Result8 = !tmp39;
    }
    if (tmp97Result8) {
      tmp97Result8 = !tmp97Result10;
    }
    if (tmp97Result8) {
      const obj53 = { style: tmp10.equalWidthContainer, children: closure_11(Button, obj54) };
      obj54 = { grow: true, variant: "secondary", text: tmp4Result82.getExternalCtaLabel(quest), onPress: callback1 };
      Button = tmp4(tmp5[71]).Button;
      tmp4Result82 = tmp4(tmp5[30]);
      tmp97Result8 = tmp97(tmp100, obj53);
    }
    const items26 = [tmp97Result8, ];
    const obj55 = { style: tmp10.equalWidthContainer, children: closure_11(Button2, obj56) };
    obj56 = { grow: true };
    Button2 = tmp4(tmp5[71]).Button;
    let merged4 = Object.assign(obj18);
    items26[1] = closure_11(closure_6, obj55);
    obj50.children = items26;
    tmp110 = obj50;
  }
  items27 = [defaultRewardNameWithArticle(tmp106, tmp110), , , ];
  let tmp97Result9 = tmp97Result10 && hasWatchVideoTasksResult && hasWatchVideoOnMobileTasks;
  if (tmp97Result9) {
    const obj57 = { accessibilityLabel: intl14.string(tmp4(tmp5[46]).t.YsCuyF), icon: quest(tmp5[74]), onPress: callback2, variant: "secondary" };
    const IconButton = tmp4(tmp5[73]).IconButton;
    intl14 = tmp4(tmp5[46]).intl;
    tmp97Result9 = tmp97(IconButton, obj57);
  }
  items27[1] = tmp97Result9;
  if (tmp97Result10) {
    tmp97Result10 = isMobileActivityQuest;
  }
  if (tmp97Result10) {
    const obj58 = { accessibilityLabel: intl15.string(tmp4(tmp5[46]).t.CkUzLd), icon: quest(tmp5[74]), onPress: callback3, variant: "secondary" };
    const IconButton2 = tmp4(tmp5[73]).IconButton;
    intl15 = tmp4(tmp5[46]).intl;
    tmp97Result10 = tmp97(IconButton2, obj58);
  }
  items27[2] = tmp97Result10;
  const obj59 = { quest, showShareLink: !isQuestExpiredResult, location: tmp6.QUESTS_CARD, sourceQuestContent };
  items27[3] = closure_11(quest(tmp5[75]), obj59);
  items20[2] = defaultRewardNameWithArticle(Stack2, obj49);
  return closure_11(Card, obj22);
});
size = size_mod;
let result3 = size.fileFinishedImporting("modules/quests/native/QuestCard.tsx");

export const ESTIMATED_CARD_HEIGHT = 348;
export const QuestCard = memoResult;
