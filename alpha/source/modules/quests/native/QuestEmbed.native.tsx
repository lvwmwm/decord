// Module ID: 15359
// Function ID: 15360
// Name: QuestEmbed
// Dependencies: [1194, 9898, 6271, 1071, 6037, 15360, 15361, 1383, 1114, 9945, 15013, 6274, 5405, 10047, 1634, 7122, 9942, 9937, 9943, 8620, 2]
// Exports: createQuestsEmbed

// Module 15359 (QuestEmbed)
import Constants from "Constants" /* 1071 */;
import intl14 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import shared from "shared" /* 5405 */;
import Constants2 from "Constants" /* 6037 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import react_native from "react-native" /* 7122 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8620 */;
import AnalyticsActions from "AnalyticsActions" /* 9937 */;
import QuestDataUtils from "QuestDataUtils" /* 9942 */;
import utils_QuestUtils from "utils/QuestUtils" /* 9943 */;
import QuestTaskUtils from "QuestTaskUtils" /* 9945 */;
import AssetUtils from "AssetUtils" /* 10047 */;
import QuestCopyHooks from "QuestCopyHooks" /* 15013 */;
import _modDef15360 from "module_15360" /* 15360 */;
import _modDef15361 from "module_15361" /* 15361 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import QuestStore from "QuestStore" /* 9898 */;
import QuestConstants from "QuestConstants" /* 6271 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
({ QuestsExperimentLocations: hasOwnProperty, QuestEmbedFallbackReason: metroRequire } = QuestConstants);
const ThemeTypes = Constants.ThemeTypes;
const InviteTypes = Constants2.InviteTypes;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef15360 };
obj[1] = obj2;
let obj3 = { uri: _modDef15360 };
obj[2] = obj3;
let obj4 = { uri: _modDef15361 };
obj[3] = obj4;
let result = size.fileFinishedImporting("modules/quests/native/QuestEmbed.native.tsx");

export function createQuestsEmbed(questId) {
  let bodyText;
  let currentUser;
  let intl11;
  let theme;
  let themeColors;
  let thumbnailUrl;
  let titleText;
  let tmp20;
  let uri;
  let uri2;
  let uri3;
  let uri4;
  let url;
  questId = questId.questId;
  ({ theme, currentUser } = questId);
  const tmp2 = getEmbedThemeColorsDefault(theme);
  obj = MetaQuestUtils;
  if (obj.isMetaQuest()) {
    let tmp79;
    const intl9 = tmp3(1114).intl;
    const stringResult = intl9.string(intl14.t["6LxbQM"]);
    const intl10 = tmp3(1114).intl;
    const stringResult1 = intl10.string(intl14.t.CXEb9p);
    const colors6 = tmp2.colors;
    const obj2 = { headerColor: colors6.headerColor, titleText: stringResult, thumbnailUrl: uri3, embedCanBeTapped: true, canBeAccepted: true, type: InviteTypes.GUILD };
    const tmp3Result = react_native;
    uri3 = tmp3Result.getAssetSource(obj).uri;
    const merged = Object.assign(tmp2.baseColors);
    ({ titleColor: obj28.titleColor, bodyTextColor: obj28.subtitleColor, bodyTextColor: obj28.bodyTextColor } = colors6);
    const obj3 = {};
    const tmp3Result20 = PlatformUtils;
    const isAndroidResult = tmp3Result20.isAndroid();
    const merged1 = Object.assign(obj2);
    if (isAndroidResult) {
      obj3.headerText = null;
      obj3.subtitle = stringResult1;
      tmp79 = obj3;
    } else {
      obj3.headerText = undefined;
      obj3.subtitle = stringResult1;
      tmp79 = obj3;
    }
    const obj4 = { acceptLabelText: intl11.string(intl14.t.hvVgAZ), acceptLabelBackgroundColor: tmp2.colors.acceptBlurpleLabelBackgroundColor, acceptLabelColor: tmp2.colors.acceptLabelGreenColor };
    const merged2 = Object.assign(tmp79);
    intl11 = tmp3(1114).intl;
    tmp20 = obj4;
  } else {
    const tmp3Result21 = QuestDataUtils;
    const result = tmp3Result21.findQuestOrReplacement(questId, QuestStore.quests, QuestStore.excludedQuests);
    const excludedQuests = QuestStore.excludedQuests;
    const value = excludedQuests.get(questId);
    if (null == result) {
      if (QuestStore.isFetchingCurrentQuests) {
        let tmp68;
        const obj6 = { themeColors: tmp2 };
        ({ bodyText, themeColors } = obj6);
        const colors5 = themeColors.colors;
        const obj7 = { headerColor: colors5.headerColor, titleText, thumbnailUrl, embedCanBeTapped: true, canBeAccepted: true, type: InviteTypes.GUILD };
        ({ titleText, thumbnailUrl } = obj6);
        const merged3 = Object.assign(themeColors.baseColors);
        ({ titleColor: obj24.titleColor, bodyTextColor: obj24.subtitleColor, bodyTextColor: obj24.bodyTextColor } = colors5);
        const obj8 = {};
        const tmp3Result22 = PlatformUtils;
        const isAndroidResult1 = tmp3Result22.isAndroid();
        const merged4 = Object.assign(obj7);
        if (isAndroidResult1) {
          obj8.headerText = null;
          obj8.subtitle = bodyText;
          tmp68 = obj8;
        } else {
          obj8.headerText = undefined;
          obj8.subtitle = bodyText;
          tmp68 = obj8;
        }
        tmp20 = tmp68;
      }
    }
    if (null == result) {
      let tmp47;
      if (null != value) {
        let tmp60;
        const tmp3Result23 = AnalyticsActions;
        const result1 = tmp3Result23.trackQuestEmbedFallbackViewed(questId, metroRequire.EXCLUDED_QUEST);
        const intl7 = tmp3(1114).intl;
        const stringResult2 = intl7.string(intl14.t.Dd6Daw);
        const intl8 = tmp3(1114).intl;
        const stringResult3 = intl8.string(intl14.t.ii4mJo);
        const colors4 = tmp2.colors;
        const obj9 = { headerColor: colors4.headerColor, titleText: stringResult2, thumbnailUrl: uri2, embedCanBeTapped: true, canBeAccepted: true, type: InviteTypes.GUILD };
        const tmp3Result24 = react_native;
        uri2 = tmp3Result24.getAssetSource(obj).uri;
        const merged5 = Object.assign(tmp2.baseColors);
        ({ titleColor: obj20.titleColor, bodyTextColor: obj20.subtitleColor, bodyTextColor: obj20.bodyTextColor } = colors4);
        const obj10 = {};
        const tmp3Result25 = PlatformUtils;
        const isAndroidResult2 = tmp3Result25.isAndroid();
        const merged6 = Object.assign(obj9);
        if (isAndroidResult2) {
          obj10.headerText = null;
          obj10.subtitle = stringResult3;
          tmp60 = obj10;
        } else {
          obj10.headerText = undefined;
          obj10.subtitle = stringResult3;
          tmp60 = obj10;
        }
        tmp47 = tmp60;
      } else {
        const tmp3Result26 = AnalyticsActions;
        const result2 = tmp3Result26.trackQuestEmbedFallbackViewed(questId, metroRequire.UNKNOWN_QUEST);
        const intl12 = tmp3(1114).intl;
        const stringResult4 = intl12.string(intl14.t["rxf+nx"]);
        const intl13 = tmp3(1114).intl;
        const stringResult5 = intl13.string(intl14.t.Ow5AQI);
        const colors7 = tmp2.colors;
        const obj11 = { headerColor: colors7.headerColor, titleText: stringResult4, thumbnailUrl: uri4, embedCanBeTapped: true, canBeAccepted: true, type: InviteTypes.GUILD };
        const tmp3Result27 = react_native;
        uri4 = tmp3Result27.getAssetSource(obj).uri;
        const merged7 = Object.assign(tmp2.baseColors);
        ({ titleColor: obj38.titleColor, bodyTextColor: obj38.subtitleColor, bodyTextColor: obj38.bodyTextColor } = colors7);
        const obj12 = {};
        const tmp3Result28 = PlatformUtils;
        const isAndroidResult3 = tmp3Result28.isAndroid();
        const merged8 = Object.assign(obj11);
        if (isAndroidResult3) {
          obj12.headerText = null;
          obj12.subtitle = stringResult5;
          tmp47 = obj12;
        } else {
          obj12.headerText = undefined;
          obj12.subtitle = stringResult5;
          tmp47 = obj12;
        }
      }
      tmp20 = tmp47;
    } else {
      const tmp3Result29 = utils_QuestUtils;
      if (tmp3Result29.isShareableQuest(result.config)) {
        let formatToPlainStringResult1;
        let tmp41;
        let string2Result;
        const userStatus = result.userStatus;
        let enrolledAt;
        const colors2 = tmp2.colors;
        if (userStatus != null) {
          enrolledAt = userStatus.enrolledAt;
        }
        const _Date = Date;
        const self = this;
        const self2 = this;
        const expiresAt = result.config.expiresAt;
        const tmp22 = null != enrolledAt;
        const date = new Date();
        const tmp25 = expiresAt < date.toISOString();
        const theme2 = ThemeStore.getState().theme;
        const tmp3Result30 = shared;
        const tmp28 = tmp3Result30.isThemeDark(theme2) ? ThemeTypes.DARK : ThemeTypes.LIGHT;
        const tmp29 = null != QuestStore.questEnrollmentBlockedUntil;
        const intl3 = tmp3(1114).intl;
        const gamePublisher = result.config.messages.gamePublisher;
        const _Date2 = Date;
        const self3 = this;
        const self4 = this;
        const expiresAt2 = result.config.expiresAt;
        const obj13 = { questName: result.config.messages.questName };
        const formatToPlainStringResult = intl3.formatToPlainString(intl14.t.EAYZAr, obj13);
        const date1 = new Date();
        if (expiresAt2 < date1.toISOString()) {
          const intl4 = tmp3(1114).intl;
          const obj15 = { questName: result.config.messages.questName };
          formatToPlainStringResult1 = intl4.formatToPlainString(tmp3(1114).t["ge+AJp"], obj15);
        } else {
          const tmp3Result31 = QuestTaskUtils;
          const questTaskDetails = tmp3Result31.getQuestTaskDetails(result);
          const tmp3Result32 = QuestTaskUtils;
          const thirdPartyTaskDetails = tmp3Result32.getThirdPartyTaskDetails(result);
          const obj16 = { quest: result, taskDetails: questTaskDetails, location: hasOwnProperty.EMBED_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_EMBED_MOBILE, thirdPartyTaskDetails, withoutMarkdown: true, currentUser };
          const getQuestsInstructionsToWinReward = QuestCopyHooks.getQuestsInstructionsToWinReward;
          QuestCopyHooks;
          formatToPlainStringResult1 = getQuestsInstructionsToWinReward(obj16);
        }
        const colors3 = tmp2.colors;
        const obj17 = { headerColor: colors3.headerColor, titleText: formatToPlainStringResult, thumbnailUrl: url, embedCanBeTapped: true, canBeAccepted: true, type: InviteTypes.GUILD };
        const tmp3Result34 = AssetUtils;
        url = tmp3Result34.getQuestAsset(result, tmp3(10047).QuestAssetType.GAME_TILE, tmp28).url;
        const merged9 = Object.assign(tmp2.baseColors);
        ({ titleColor: obj14.titleColor, bodyTextColor: obj14.subtitleColor, bodyTextColor: obj14.bodyTextColor } = colors3);
        const obj18 = {};
        const tmp3Result35 = PlatformUtils;
        const isAndroidResult4 = tmp3Result35.isAndroid();
        const merged10 = Object.assign(obj17);
        if (isAndroidResult4) {
          obj18.headerText = null;
          obj18.subtitle = formatToPlainStringResult1;
          tmp41 = obj18;
        } else {
          obj18.headerText = undefined;
          obj18.subtitle = formatToPlainStringResult1;
          tmp41 = obj18;
        }
        const obj19 = {};
        const merged11 = Object.assign(tmp41);
        if (!tmp22) {
          let stringResult6;
          if (!tmp25) {
            const intl5 = tmp3(1114).intl;
            const string = intl5.string;
            const t = tmp3(1114).t;
            if (tmp29) {
              stringResult6 = string(t["th2+0j"]);
            } else {
              stringResult6 = string(t.kUQLMJ);
            }
          }
          obj19.acceptLabelText = stringResult6;
          obj19.acceptLabelBackgroundColor = colors2.acceptBlurpleLabelBackgroundColor;
          obj19.acceptLabelColor = tmp2.colors.acceptLabelGreenColor;
          obj19.thumbnailCornerRadius = 8;
          tmp20 = obj19;
        }
        const intl6 = tmp3(1114).intl;
        const string2 = intl6.string;
        const t2 = tmp3(1114).t;
        if (tmp25) {
          string2Result = string2(t2.hvVgAZ);
        } else {
          string2Result = string2(t2["th2+0j"]);
        }
        stringResult6 = string2Result;
      } else {
        const tmp3Result36 = AnalyticsActions;
        const result3 = tmp3Result36.trackQuestEmbedFallbackViewed(questId, metroRequire.NOT_SHAREABLE_QUEST);
        const intl = tmp3(1114).intl;
        const stringResult7 = intl.string(intl14.t.Dd6Daw);
        const intl2 = tmp3(1114).intl;
        const stringResult8 = intl2.string(intl14.t.NXrP3N);
        const colors = tmp2.colors;
        const obj21 = { headerColor: colors.headerColor, titleText: stringResult7, thumbnailUrl: uri, embedCanBeTapped: true, canBeAccepted: true, type: InviteTypes.GUILD };
        const tmp3Result37 = react_native;
        uri = tmp3Result37.getAssetSource(obj).uri;
        const merged12 = Object.assign(tmp2.baseColors);
        ({ titleColor: obj5.titleColor, bodyTextColor: obj5.subtitleColor, bodyTextColor: obj5.bodyTextColor } = colors);
        const obj22 = {};
        const tmp3Result38 = PlatformUtils;
        const isAndroidResult5 = tmp3Result38.isAndroid();
        const merged13 = Object.assign(obj21);
        if (isAndroidResult5) {
          obj22.headerText = null;
          obj22.subtitle = stringResult8;
          tmp20 = obj22;
        } else {
          obj22.headerText = undefined;
          obj22.subtitle = stringResult8;
          tmp20 = obj22;
        }
      }
    }
  }
  return tmp20;
}
