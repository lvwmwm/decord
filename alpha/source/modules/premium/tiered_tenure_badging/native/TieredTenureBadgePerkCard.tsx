// Module ID: 14312
// Function ID: 14313
// Name: TieredTenureBadgePerkCard
// Dependencies: [19, 17, 1391, 1071, 21, 5299, 14313, 14315, 504, 14317, 1259, 14276, 8864, 1114, 14342, 5827, 14343, 10443, 6023, 2]
// Exports: TieredTenureBadgePerkCard

// Module 14312 (TieredTenureBadgePerkCard)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import BadgeId from "BadgeId" /* 8864 */;
import openBadgeDetailsSheet2 from "openBadgeDetailsSheet" /* 14276 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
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
  let items2;
  let large;
  let obj14;
  let obj15;
  let obj16;
  let obj6;
  let tieredTenureBadgeData;
  let tmp25Result;
  let tmp32;
  let tmpResult;
  const tmp = tieredTenureBadgeData;
  let obj = tieredTenureBadgeData(14313);
  tieredTenureBadgeData = obj.useTieredTenureBadgeData();
  let obj2 = tieredTenureBadgeData(14313);
  const premiumSince = obj2.usePremiumSince();
  const obj3 = tieredTenureBadgeData(14315);
  const timeUntilNextBadge = obj3.useTimeUntilNextBadge();
  const tmp6 = closure_9();
  const items = [UserStore];
  const obj4 = tieredTenureBadgeData(504);
  const stateFromStores = obj4.useStateFromStores(items, () => currentUser.getCurrentUser());
  let id;
  const useMobileTenureBadgeImages = tieredTenureBadgeData(14317).useMobileTenureBadgeImages;
  tieredTenureBadgeData(14317);
  if (tieredTenureBadgeData != null) {
    id = tieredTenureBadgeData.id;
  }
  const mobileTenureBadgeImages = useMobileTenureBadgeImages(id);
  if (mobileTenureBadgeImages != null) {
    large = mobileTenureBadgeImages.large;
  }
  const items1 = [stateFromStores, ];
  let id1;
  if (tieredTenureBadgeData != null) {
    id1 = tieredTenureBadgeData.id;
  }
  items1[1] = id1;
  if (null == tieredTenureBadgeData) {
    return null;
  } else {
    const intl9 = tmp(1114).intl;
    let stringResult = intl9.string(tmp(1114).t["jyYgZ+"]);
    if (tieredTenureBadgeData.status === tmp(14313).TieredTenureBadgeStatus.UPCOMING) {
      const intl2 = tmp(1114).intl;
      stringResult = intl2.string(tmp(1114).t.O9TBwQ);
    } else if (tieredTenureBadgeData.status === tmp(14313).TieredTenureBadgeStatus.WITHHELD) {
      const intl = tmp(1114).intl;
      stringResult = intl.string(tmp(1114).t.lHYDUu);
    }
    let formatResult = null;
    let tmp15 = large;
    if (null != premiumSince) {
      const status = tieredTenureBadgeData.status;
      if (tmp(14313).TieredTenureBadgeStatus.EARNED !== status) {
        if (tmp(14313).TieredTenureBadgeStatus.WITHHELD !== status) {
          formatResult = null;
          tmp15 = large;
          if (tmp(14313).TieredTenureBadgeStatus.UPCOMING === status) {
            formatResult = null;
            tmp15 = large;
            if (null != timeUntilNextBadge) {
              const intl3 = tmp(1114).intl;
              const format = intl3.format;
              const obj5 = { timeFrame: intl4.formatToPlainString(tmp(1114).t["k2UNz+"], obj6), date };
              const vwLvec = tmp(1114).t.vwLvec;
              intl4 = tmp(1114).intl;
              const _Date = Date;
              const self = this;
              const self2 = this;
              obj6 = { days: timeUntilNextBadge.days };
              date = new Date(premiumSince);
              formatResult = format(vwLvec, obj5);
              tmp15 = stateFromStores(14342);
            }
          }
        }
      }
      const intl5 = tmp(1114).intl;
      const format2 = intl5.format;
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      const obj7 = { date: date1 };
      const Hu4jfi = tmp(1114).t.Hu4jfi;
      date1 = new Date(premiumSince);
      formatResult = format2(Hu4jfi, obj7);
      tmp15 = large;
    }
    const obj8 = { style: tmp6.badgeNameContainer, children: items2 };
    const obj9 = { variant: "heading-sm/medium", color: "text-default", children: intl6.string(tieredTenureBadgeData.nameUnformatted) };
    const Text = tmp(5827).Text;
    intl6 = tmp(1114).intl;
    items2 = [closure_7(Text, obj9), ];
    const obj10 = { variant: "heading-sm/medium", color: "text-muted", style: tmp6.tenureRequirements, children: tmpResult.getTenureBadgeRequirementString(tieredTenureBadgeData.id, tieredTenureBadgeData.tenureReqNumMonths) };
    const Text2 = tmp(5827).Text;
    tmpResult = tmp(14343);
    items2[1] = closure_7(Text2, obj10);
    const items3 = [closure_8(View, obj8), ];
    let tmp27Result = null != formatResult;
    const tmp25 = closure_8;
    if (tmp27Result) {
      const obj11 = { variant: "heading-xs/medium", color: "text-muted", children: formatResult };
      tmp27Result = tmp27(tmp(5827).Text, obj11);
    }
    const obj12 = { children: items3 };
    items3[1] = tmp27Result;
    const obj13 = { title: intl7.string(tmp(1114).t.rnsqpa), titleStyle: tmp6.title, bodyComponent: tmp25Result, cta: intl8.string(tmp(1114).t.VsY8ZW), buttonOnPress: tmp12, headerComponent: closure_7(View, obj14), pillText: stringResult };
    tmp25Result = tmp25(View, obj12);
    const tmp31 = stateFromStores(10443);
    intl7 = tmp(1114).intl;
    intl8 = tmp(1114).intl;
    const items4 = [tmp6.image, ];
    obj14 = { style: tmp6.imageContainer, children: closure_7(tmp32, obj15) };
    tmp32 = stateFromStores(6023);
    const upcomingBadge = (tieredTenureBadgeData.status === tmp(14313).TieredTenureBadgeStatus.UPCOMING || tieredTenureBadgeData.status === tmp(14313).TieredTenureBadgeStatus.WITHHELD) && tmp6.upcomingBadge;
    obj15 = { resizeMode: "contain", style: items4, source: obj16 };
    items4[1] = upcomingBadge;
    obj16 = { uri: tmp15 };
    return closure_7(tmp31, obj13);
  }
}
