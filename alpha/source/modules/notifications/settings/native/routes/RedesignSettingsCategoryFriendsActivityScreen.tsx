// Module ID: 18168
// Function ID: 18169
// Name: RedesignSettingsCategoryFriendsActivityScreen
// Dependencies: [19, 8480, 21, 18158, 1113, 11869, 3279, 5771, 17634, 18159, 2]

// Module 18168 (RedesignSettingsCategoryFriendsActivityScreen)
import Fragment from "Fragment" /* 21 */;
import intl5 from "intl" /* 1113 */;
import _modDef3279 from "module_3279" /* 3279 */;
import useMountEffectDefault from "useMountEffect" /* 5771 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
import FamilyCenterAgeGroupPrefetch from "FamilyCenterAgeGroupPrefetch" /* 17634 */;
import MobileNotifSettingsRouteBuilders from "MobileNotifSettingsRouteBuilders" /* 18158 */;
import SystemNotifPermissionLayoutDefault from "SystemNotifPermissionLayout" /* 18159 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const memoResult = react.memo(function RedesignSettingsCategoryFriendsActivityScreen() {
  let constants;
  let node;
  let unavailableNode;
  const memo = react.useMemo(() => {
    let createList;
    let createList2;
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items1;
    let items2;
    let items3;
    let items4;
    let obj5;
    let obj8;
    const obj = MobileNotifSettingsRouteBuilders;
    const friendActivityTitleSettingsSection = obj.buildFriendActivityTitleSettingsSection();
    const obj2 = MobileNotifSettingsRouteBuilders;
    const categoryFriendsActivitySettingsSection = obj2.buildCategoryFriendsActivitySettingsSection();
    const items = [constants.REDESIGN_FRIEND_ANNIVERSARY_NOTIFICATIONS];
    const obj3 = { label: intl.string(intl5.t["0YtG+k"]), settings: items1 };
    intl = intl5.intl;
    items1 = [, ];
    ({ REDESIGN_SCREEN_DOWNTIME_SCHEDULE_NOTIFICATIONS: arr2[0], REDESIGN_SCREEN_DOWNTIME_REMINDER_NOTIFICATIONS: arr2[1] } = constants);
    const obj4 = { node: createList(obj5), unavailableNode: createList2(obj8) };
    obj5 = { sections: items3 };
    const obj6 = { label: intl2.string(_modDef3279.B0OBFd), settings: items2 };
    createList = SettingBuilders.createList;
    SettingBuilders;
    const merged = Object.assign(friendActivityTitleSettingsSection);
    intl2 = intl5.intl;
    items2 = [...items];
    items3 = [obj6, , ];
    const obj7 = { label: intl3.string(_modDef3279.wB1ASV) };
    const merged1 = Object.assign(categoryFriendsActivitySettingsSection);
    intl3 = intl5.intl;
    items3[1] = obj7;
    items3[2] = obj3;
    obj8 = { sections: items4 };
    const obj9 = { label: intl4.string(_modDef3279.B0OBFd), settings: items };
    createList2 = SettingBuilders.createList;
    SettingBuilders;
    intl4 = intl5.intl;
    items4 = [obj9, obj3];
    return obj4;
  }, []);
  ({ node, unavailableNode } = memo);
  const tmp2 = useMountEffectDefault;
  tmp2(FamilyCenterAgeGroupPrefetch.prefetchFamilyCenterAgeGroup);
  return jsx(SystemNotifPermissionLayoutDefault, { node, unavailableNode, category: "222_social" });
});
const result = size.fileFinishedImporting("modules/notifications/settings/native/routes/RedesignSettingsCategoryFriendsActivityScreen.tsx");

export default memoResult;
