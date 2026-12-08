// Module ID: 13909
// Function ID: 13910
// Name: TieredTenureBadgePerkCard
// Dependencies: [19, 17, 1389, 1071, 21, 5189, 13910, 13911, 13913, 504, 13915, 1258, 13940, 8723, 5620, 13975, 2124, 13975, 1113, 13978, 5711, 13976, 10298, 5907, 2]
// Exports: TieredTenureBadgePerkCard

// Module 13909 (TieredTenureBadgePerkCard)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import BadgeId from "BadgeId" /* 8723 */;
import openBadgeDetailsSheet2 from "openBadgeDetailsSheet" /* 13940 */;
import TieredTenureBadgeActionSheet from "TieredTenureBadgeActionSheet" /* 13975 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
const View = react_native.View;
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles({ badgeNameContainer: { flexDirection: "row" }, tenureRequirements: { marginStart: 4 }, image: { width: "100%", height: "100%" }, imageContainer: { height: 238, paddingVertical: 32 }, upcomingBadge: { opacity: 0.4 }, title: { marginTop: 0 } });
let result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/native/TieredTenureBadgePerkCard.tsx");

export function TieredTenureBadgePerkCard() {
  let currentUser;
  let date;
  let date1;
  let intl4;
  let intl6;
  let intl7;
  let intl8;
  let isNitroHomeBadgeDirectoryEnabled;
  let items2;
  let large;
  let obj15;
  let obj16;
  let obj17;
  let obj7;
  let stateFromStores;
  let tmp26Result;
  let tmp33;
  let tmpResult;
  let obj = isNitroHomeBadgeDirectoryEnabled(stateFromStores[6]);
  isNitroHomeBadgeDirectoryEnabled = obj.useIsNitroHomeBadgeDirectoryEnabled({ location: "TieredTenureBadgePerkCard" });
  let obj2 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]);
  const tieredTenureBadgeData = obj2.useTieredTenureBadgeData();
  let obj3 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]);
  const premiumSince = obj3.usePremiumSince();
  const obj4 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]);
  const timeUntilNextBadge = obj4.useTimeUntilNextBadge();
  const tmp7 = closure_9();
  const items = [UserStore];
  const obj5 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[9]);
  stateFromStores = obj5.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp9 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[10]);
  let id;
  const useMobileTenureBadgeImages = tmp9.useMobileTenureBadgeImages;
  if (tieredTenureBadgeData != null) {
    id = tieredTenureBadgeData.id;
  }
  const mobileTenureBadgeImages = useMobileTenureBadgeImages(id);
  if (mobileTenureBadgeImages != null) {
    large = mobileTenureBadgeImages.large;
  }
  const items1 = [stateFromStores, , ];
  let id1;
  if (tieredTenureBadgeData != null) {
    id1 = tieredTenureBadgeData.id;
  }
  items1[1] = id1;
  items1[2] = isNitroHomeBadgeDirectoryEnabled;
  if (null == tieredTenureBadgeData) {
    return null;
  } else {
    const intl9 = tmp(tmp2[18]).intl;
    let stringResult = intl9.string(tmp(tmp2[18]).t["jyYgZ+"]);
    if (tieredTenureBadgeData.status === isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).TieredTenureBadgeStatus.UPCOMING) {
      const intl2 = tmp(tmp2[18]).intl;
      stringResult = intl2.string(tmp(tmp2[18]).t.O9TBwQ);
    } else if (tieredTenureBadgeData.status === isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).TieredTenureBadgeStatus.WITHHELD) {
      const intl = tmp(tmp2[18]).intl;
      stringResult = intl.string(tmp(tmp2[18]).t.lHYDUu);
    }
    let formatResult = null;
    let tmp16 = large;
    if (null != premiumSince) {
      const status = tieredTenureBadgeData.status;
      if (isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).TieredTenureBadgeStatus.EARNED !== status) {
        if (isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).TieredTenureBadgeStatus.WITHHELD !== status) {
          formatResult = null;
          tmp16 = large;
          if (isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).TieredTenureBadgeStatus.UPCOMING === status) {
            formatResult = null;
            tmp16 = large;
            if (null != timeUntilNextBadge) {
              const intl3 = tmp(tmp2[18]).intl;
              const format = intl3.format;
              const obj6 = { timeFrame: intl4.formatToPlainString(isNitroHomeBadgeDirectoryEnabled(stateFromStores[18]).t["k2UNz+"], obj7), date };
              const vwLvec = tmp(tmp2[18]).t.vwLvec;
              intl4 = tmp(tmp2[18]).intl;
              let tmp17 = globalThis;
              const _Date = Date;
              const self = this;
              const self2 = this;
              obj7 = { days: timeUntilNextBadge.days };
              date = new Date(premiumSince);
              formatResult = format(vwLvec, obj6);
              tmp16 = tieredTenureBadgeData(tmp2[19]);
            }
          }
        }
      }
      const intl5 = tmp(tmp2[18]).intl;
      const format2 = intl5.format;
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      const obj8 = { date: date1 };
      const Hu4jfi = tmp(tmp2[18]).t.Hu4jfi;
      date1 = new Date(premiumSince);
      formatResult = format2(Hu4jfi, obj8);
      tmp16 = large;
    }
    const tmp27 = View;
    const obj9 = { style: tmp7.badgeNameContainer, children: items2 };
    const obj10 = { variant: "heading-sm/medium", color: "text-default", children: intl6.string(tieredTenureBadgeData.nameUnformatted) };
    const Text = tmp(tmp2[20]).Text;
    intl6 = tmp(tmp2[18]).intl;
    items2 = [closure_7(Text, obj10), ];
    const obj11 = { variant: "heading-sm/medium", color: "text-muted", style: tmp7.tenureRequirements, children: tmpResult.getTenureBadgeRequirementString(tieredTenureBadgeData.id, tieredTenureBadgeData.tenureReqNumMonths) };
    const Text2 = tmp(tmp2[20]).Text;
    tmpResult = isNitroHomeBadgeDirectoryEnabled(stateFromStores[21]);
    items2[1] = closure_7(Text2, obj11);
    const items3 = [closure_8(View, obj9), ];
    let tmp28Result = null != formatResult;
    const tmp26 = closure_8;
    if (tmp28Result) {
      const obj12 = { variant: "heading-xs/medium", color: "text-muted", children: formatResult };
      tmp28Result = tmp28(tmp(tmp2[20]).Text, obj12);
    }
    const obj13 = { children: items3 };
    items3[1] = tmp28Result;
    const obj14 = { title: intl7.string(isNitroHomeBadgeDirectoryEnabled(stateFromStores[18]).t.rnsqpa), titleStyle: tmp7.title, bodyComponent: tmp26Result, cta: intl8.string(isNitroHomeBadgeDirectoryEnabled(stateFromStores[18]).t.VsY8ZW), buttonOnPress: tmp13, headerComponent: closure_7(tmp27, obj15), pillText: stringResult };
    tmp26Result = tmp26(tmp27, obj13);
    const tmp32 = tieredTenureBadgeData(stateFromStores[22]);
    intl7 = tmp(tmp2[18]).intl;
    intl8 = tmp(tmp2[18]).intl;
    const items4 = [tmp7.image, ];
    obj15 = { style: tmp7.imageContainer, children: closure_7(tmp33, obj16) };
    tmp33 = tieredTenureBadgeData(stateFromStores[23]);
    const upcomingBadge = (tieredTenureBadgeData.status === tmp(tmp2[7]).TieredTenureBadgeStatus.UPCOMING || tieredTenureBadgeData.status === tmp(tmp2[7]).TieredTenureBadgeStatus.WITHHELD) && tmp7.upcomingBadge;
    obj16 = { resizeMode: "contain", style: items4, source: obj17 };
    items4[1] = upcomingBadge;
    obj17 = { uri: tmp16 };
    return closure_7(tmp32, obj14);
  }
}
