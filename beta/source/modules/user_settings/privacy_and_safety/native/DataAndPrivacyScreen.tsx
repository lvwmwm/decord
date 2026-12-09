// Module ID: 17996
// Function ID: 17997
// Name: DataAndPrivacyScreen
// Dependencies: [19, 5860, 8419, 1071, 21, 17988, 16742, 1113, 2194, 16740, 9275, 1505, 16782, 16785, 11778, 16738, 16608, 2]
// Exports: default

// Module 17996 (DataAndPrivacyScreen)
import intl8 from "intl" /* 1113 */;
import SettingsConstants from "SettingsConstants" /* 8419 */;
import SecureFramesUtils from "SecureFramesUtils" /* 9275 */;
import SettingBuilders from "SettingBuilders" /* 11778 */;
import react from "react" /* 19 */;
import ConsentStore from "ConsentStore" /* 5860 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
const MobileUserSettings = SettingsConstants.MobileUserSettings;
({ HelpdeskArticles: metroRequire, UserSettingsSections: metroImportDefault } = Constants);
({ jsx: metroImportAll, Fragment: c9, jsxs: c10 } = Fragment);
const result = size.fileFinishedImporting("modules/user_settings/privacy_and_safety/native/DataAndPrivacyScreen.tsx");

export default function DataAndPrivacySettings() {
  let P3kNfr;
  let cf9mvV;
  let fetchedConsents;
  let format;
  let format2;
  let format3;
  let format4;
  let format5;
  let intl5;
  let intl7;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items9;
  let obj11;
  let obj12;
  let obj14;
  let obj15;
  let obj17;
  let obj18;
  let obj20;
  let obj5;
  let obj6;
  let obj8;
  let obj9;
  let prop;
  let prop1;
  let prop2;
  let stackNavigation;
  const tmp2 = stackNavigation;
  const tmp3 = dependencyMap;
  let obj = stackNavigation(1505);
  stackNavigation = obj.useStackNavigation();
  let obj2 = stackNavigation(17988);
  const pinotDataPrivacySections = obj2.usePinotDataPrivacySections();
  let obj3 = stackNavigation(16742);
  let obj4 = { settings: items, subLabel: format(prop, obj5) };
  items = [MobileUserSettings.USE_DATA_TO_IMPROVE_DISCORD];
  const isProfilePrivacyLocked = obj3.useIsProfilePrivacyLocked();
  let intl = stackNavigation(1113).intl;
  format = intl.format;
  obj5 = { helpdeskArticle: obj6.getArticleURL(constants.DATA_PRIVACY_CONTROLS) };
  prop = stackNavigation(1113).t["igTSG/"];
  obj6 = items1(2194);
  items1 = [obj4, , , ];
  const obj7 = { settings: items2, subLabel: format2(prop1, obj8) };
  items2 = [MobileUserSettings.USE_DATA_TO_CUSTOMIZE_DISCORD];
  let intl2 = stackNavigation(1113).intl;
  format2 = intl2.format;
  obj8 = { helpdeskArticle: obj9.getArticleURL(constants.DATA_USED_FOR_RECOMMENDED) };
  prop1 = stackNavigation(1113).t["eQL/Mr"];
  items1[1] = obj7;
  obj9 = items1(2194);
  const obj10 = { settings: items3, subLabel: format3(cf9mvV, obj11) };
  items3 = [MobileUserSettings.USE_DATA_FOR_QUESTS];
  let intl3 = stackNavigation(1113).intl;
  format3 = intl3.format;
  obj11 = { helpdeskArticle: obj12.getArticleURL(constants.QUESTS_PRIVACY_CONTROLS) };
  cf9mvV = stackNavigation(1113).t.cf9mvV;
  items1[2] = obj10;
  obj12 = items1(2194);
  const obj13 = { settings: items4, subLabel: format4(prop2, obj14) };
  items4 = [MobileUserSettings.USE_DATA_FOR_QUESTS_3P];
  let intl4 = stackNavigation(1113).intl;
  format4 = intl4.format;
  obj14 = { helpdeskArticle: obj15.getArticleURL(constants.QUESTS_PRIVACY_CONTROLS) };
  prop2 = stackNavigation(1113).t["2QFDU/"];
  items1[3] = obj13;
  obj15 = items1(2194);
  HermesBuiltin.arraySpread(items1, pinotDataPrivacySections, 4);
  const push = items1.push;
  const obj16 = { label: intl5.string(stackNavigation(1113).t.BG7QsQ), settings: items5, subLabel: format5(P3kNfr, obj17) };
  intl5 = stackNavigation(1113).intl;
  items5 = [MobileUserSettings.REQUEST_YOUR_DATA];
  const intl6 = stackNavigation(1113).intl;
  format5 = intl6.format;
  obj17 = { helpdeskArticle: obj18.getArticleURL(constants.GDPR_REQUEST_DATA) };
  P3kNfr = stackNavigation(1113).t.P3kNfr;
  obj18 = items1(2194);
  push(obj16);
  let tmp14;
  const push2 = items1.push;
  if (isProfilePrivacyLocked) {
    tmp14 = closure_8(tmp2(16740).ProfilePrivacyNotice, {});
  }
  const obj19 = { label: tmp14, settings: items6, subLabel: intl7.format(tmp2(1113).t.N1P5gE, obj20) };
  items6 = [MobileUserSettings.PROFILE_PRIVACY];
  intl7 = tmp2(1113).intl;
  obj20 = {
    onClick() {
      return stackNavigation.navigate(constants.CONTENT_AND_SOCIAL);
    }
  };
  push2(obj19);
  const obj21 = { settings: items7 };
  items7 = [MobileUserSettings.NOTIFY_FRIENDS_ON_PROFILE_UPDATE];
  const arr2 = items1.push(obj21);
  const effect = react.useEffect(() => {
    if (!fetchedConsents.fetchedConsents) {
      const obj = stackNavigation(dependencyMap[12]);
      const consents = obj.fetchConsents();
    }
    const obj2 = stackNavigation(dependencyMap[13]);
    const harvestStatus = obj2.fetchHarvestStatus();
  }, []);
  const items8 = [stackNavigation, items1];
  const obj22 = { children: items9 };
  const memo = react.useMemo(() => {
    let format;
    let intl;
    let intl3;
    let intl4;
    let items;
    let items2;
    let obj3;
    let obj4;
    let obj6;
    let prop;
    const obj = { sections: items };
    items = [...items1];
    const createList = SettingBuilders.createList;
    const obj2 = { label: intl.string(intl8.t.Me5lVK), settings: items1, subLabel: format(prop, obj3) };
    SettingBuilders;
    intl = intl8.intl;
    items1 = [, ];
    ({ DATA_AND_PRIVACY_SECURE_FRAMES_PERSISTENT_CODES: arr2[0], ENCRYPTION_VERIFIED_DEVICES: arr2[1] } = MobileUserSettings);
    const intl2 = intl8.intl;
    format = intl2.format;
    obj3 = { helpArticle: obj4.getSecureFramesHelpdeskArticle() };
    prop = intl8.t["/6sFWa"];
    items[tmp3] = obj2;
    let closure_0 = stackNavigation;
    obj4 = SecureFramesUtils;
    const obj5 = { label: intl3.string(intl8.t["+uHbqE"]), settings: items2, subLabel: intl4.format(intl8.t.R5N31P, obj6) };
    intl3 = intl8.intl;
    items2 = [, ];
    ({ SAFETY_TERMS_OF_SERVICE: arr3[0], SAFETY_PRIVACY_POLICY: arr3[1] } = MobileUserSettings);
    intl4 = intl8.intl;
    const items3 = [obj5];
    obj6 = {
      onClick() {
        return navigation.navigate(constants.ACCOUNT);
      }
    };
    HermesBuiltin.arraySpread(items, items3, tmp3 + 1);
    return createList(obj);
  }, items8);
  const obj23 = { screen: tmp2(16738).SettingsScreen.DATA_AND_PRIVACY };
  const tmp9Result = items1(16738);
  items9 = [closure_8(tmp9Result, obj23), closure_8(items1(16608), { node: memo })];
  return closure_10(closure_9, obj22);
};
