// Module ID: 13725
// Function ID: 13726
// Name: TieredTenureBadgePerkCard
// Dependencies: [19, 17, 1388, 1071, 21, 5154, 13726, 13727, 13728, 13732, 504, 13734, 1257, 13759, 8678, 5581, 13794, 2123, 13794, 1112, 13797, 5672, 13795, 10168, 5866, 2]
// Exports: TieredTenureBadgePerkCard

// Module 13725 (TieredTenureBadgePerkCard)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1257 */;
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import BadgeId from "BadgeId" /* 8678 */;
import openBadgeDetailsSheet2 from "openBadgeDetailsSheet" /* 13759 */;
import TieredTenureBadgeActionSheet from "TieredTenureBadgeActionSheet" /* 13794 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1388 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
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
  let obj12;
  let obj13;
  let obj14;
  let obj4;
  let stateFromStores;
  let tmp26Result;
  let tmp33;
  let tmpResult10;
  let obj = isNitroHomeBadgeDirectoryEnabled(stateFromStores[6]);
  isNitroHomeBadgeDirectoryEnabled = obj.useIsNitroHomeBadgeDirectoryEnabled({ location: "TieredTenureBadgePerkCard" });
  let obj2 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]);
  if (isNitroHomeBadgeDirectoryEnabled) {
    isNitroHomeBadgeDirectoryEnabled = obj2.useIsBadgeManagementEnabled({ location: "TieredTenureBadgePerkCard" });
  }
  const tmpResult = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]);
  const tieredTenureBadgeData = tmpResult.useTieredTenureBadgeData();
  const tmpResult6 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]);
  const premiumSince = tmpResult6.usePremiumSince();
  const tmpResult7 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[9]);
  const timeUntilNextBadge = tmpResult7.useTimeUntilNextBadge();
  const tmp7 = closure_9();
  const items = [UserStore];
  const tmpResult8 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[10]);
  stateFromStores = tmpResult8.useStateFromStores(items, () => currentUser.getCurrentUser());
  let id;
  const useMobileTenureBadgeImages = tmp(stateFromStores[11]).useMobileTenureBadgeImages;
  isNitroHomeBadgeDirectoryEnabled(stateFromStores[11]);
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
    const intl9 = tmp(tmp2[19]).intl;
    let stringResult = intl9.string(tmp(tmp2[19]).t["jyYgZ+"]);
    if (tieredTenureBadgeData.status === isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).TieredTenureBadgeStatus.UPCOMING) {
      const intl2 = tmp(tmp2[19]).intl;
      stringResult = intl2.string(tmp(tmp2[19]).t.O9TBwQ);
    } else if (tieredTenureBadgeData.status === isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).TieredTenureBadgeStatus.WITHHELD) {
      const intl = tmp(tmp2[19]).intl;
      stringResult = intl.string(tmp(tmp2[19]).t.lHYDUu);
    }
    let formatResult = null;
    let tmp16 = large;
    if (null != premiumSince) {
      const status = tieredTenureBadgeData.status;
      if (isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).TieredTenureBadgeStatus.EARNED !== status) {
        if (isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).TieredTenureBadgeStatus.WITHHELD !== status) {
          formatResult = null;
          tmp16 = large;
          if (isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).TieredTenureBadgeStatus.UPCOMING === status) {
            formatResult = null;
            tmp16 = large;
            if (null != timeUntilNextBadge) {
              const intl3 = tmp(tmp2[19]).intl;
              const format = intl3.format;
              let obj3 = { timeFrame: intl4.formatToPlainString(tmp(stateFromStores[19]).t["k2UNz+"], obj4), date };
              const vwLvec = tmp(tmp2[19]).t.vwLvec;
              intl4 = tmp(tmp2[19]).intl;
              let tmp17 = globalThis;
              const _Date = Date;
              const self = this;
              const self2 = this;
              obj4 = { days: timeUntilNextBadge.days };
              date = new Date(premiumSince);
              formatResult = format(vwLvec, obj3);
              tmp16 = tieredTenureBadgeData(tmp2[20]);
            }
          }
        }
      }
      const intl5 = tmp(tmp2[19]).intl;
      const format2 = intl5.format;
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      const obj5 = { date: date1 };
      const Hu4jfi = tmp(tmp2[19]).t.Hu4jfi;
      date1 = new Date(premiumSince);
      formatResult = format2(Hu4jfi, obj5);
      tmp16 = large;
    }
    const tmp27 = View;
    const obj6 = { style: tmp7.badgeNameContainer, children: items2 };
    const obj7 = { variant: "heading-sm/medium", color: "text-default", children: intl6.string(tieredTenureBadgeData.nameUnformatted) };
    const Text = tmp(tmp2[21]).Text;
    intl6 = tmp(tmp2[19]).intl;
    items2 = [closure_7(Text, obj7), ];
    const obj8 = { variant: "heading-sm/medium", color: "text-muted", style: tmp7.tenureRequirements, children: tmpResult10.getTenureBadgeRequirementString(tieredTenureBadgeData.id, tieredTenureBadgeData.tenureReqNumMonths) };
    const Text2 = tmp(tmp2[21]).Text;
    tmpResult10 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[22]);
    items2[1] = closure_7(Text2, obj8);
    const items3 = [closure_8(View, obj6), ];
    let tmp28Result = null != formatResult;
    const tmp26 = closure_8;
    if (tmp28Result) {
      const obj9 = { variant: "heading-xs/medium", color: "text-muted", children: formatResult };
      tmp28Result = tmp28(tmp(tmp2[21]).Text, obj9);
    }
    const obj10 = { children: items3 };
    items3[1] = tmp28Result;
    const obj11 = { title: intl7.string(isNitroHomeBadgeDirectoryEnabled(stateFromStores[19]).t.rnsqpa), titleStyle: tmp7.title, bodyComponent: tmp26Result, cta: intl8.string(isNitroHomeBadgeDirectoryEnabled(stateFromStores[19]).t.VsY8ZW), buttonOnPress: tmp13, headerComponent: closure_7(tmp27, obj12), pillText: stringResult };
    tmp26Result = tmp26(tmp27, obj10);
    const tmp32 = tieredTenureBadgeData(stateFromStores[23]);
    intl7 = tmp(tmp2[19]).intl;
    intl8 = tmp(tmp2[19]).intl;
    const items4 = [tmp7.image, ];
    obj12 = { style: tmp7.imageContainer, children: closure_7(tmp33, obj13) };
    tmp33 = tieredTenureBadgeData(stateFromStores[24]);
    const upcomingBadge = (tieredTenureBadgeData.status === tmp(tmp2[8]).TieredTenureBadgeStatus.UPCOMING || tieredTenureBadgeData.status === tmp(tmp2[8]).TieredTenureBadgeStatus.WITHHELD) && tmp7.upcomingBadge;
    obj13 = { resizeMode: "contain", style: items4, source: obj14 };
    items4[1] = upcomingBadge;
    obj14 = { uri: tmp16 };
    return closure_7(tmp32, obj11);
  }
}
