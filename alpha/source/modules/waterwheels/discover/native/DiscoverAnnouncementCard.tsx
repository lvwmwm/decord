// Module ID: 19059
// Function ID: 19060
// Name: DiscoverAnnouncementCard
// Dependencies: [19, 17, 1071, 21, 575, 5398, 18782, 5925, 1114, 5271, 2178, 2773, 6121, 9590, 6984, 2]
// Exports: default

// Module 19059 (DiscoverAnnouncementCard)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5271 */;
import Text_Text from "Text/Text" /* 5925 */;
import useRelativeTimestamp from "useRelativeTimestamp" /* 18782 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let set;

let StyleSheet;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
function AnnouncementTimestamp(timestamp) {
  timestamp = timestamp.timestamp;
  const obj = useRelativeTimestamp;
  const children = obj.useRelativeTimestamp({ timestamp });
  return metroImportDefault(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", children });
}
({ Pressable: closure_4, View: hasOwnProperty, StyleSheet } = react_native);
const GuildFeatures = Constants.GuildFeatures;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const diff = nativeDefault.radii.md - nativeDefault.space.PX_4 / 2;
let result = nativeDefault.space.PX_4 / 2;
let createStyles = createStyles_mod;
let obj = { row: obj2, header: { flexDirection: "row", alignItems: "stretch" }, identity: obj3, action: obj4, icon: size, copy: obj5, title: obj6, name: { flexShrink: 1, minWidth: 0 }, badgeContainer: { flexShrink: 0, marginLeft: -result }, badge: size1, subtitle: obj7, body: obj8, bodyText: obj9 };
obj2 = { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingTop: nativeDefault.space.PX_16, paddingStart: nativeDefault.space.PX_16, paddingEnd: nativeDefault.space.PX_12 };
obj4 = { paddingTop: nativeDefault.space.PX_16, paddingEnd: nativeDefault.space.PX_16, justifyContent: "center" };
size = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, borderRadius: diff, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { flex: 1, minWidth: 0, marginRight: nativeDefault.space.PX_4 };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size1 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, marginRight: 0 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj8 = { paddingStart: nativeDefault.space.PX_16, paddingEnd: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_12 };
obj9 = { marginStart: nativeDefault.space.PX_40 + nativeDefault.space.PX_12 };
let closure_9 = createStyles(obj);
size = size_mod;
const result1 = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverAnnouncementCard.tsx");

export default function DiscoverAnnouncementCard(announcement) {
  let body;
  let channelName;
  let found;
  let intl3;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj12;
  let obj19;
  let obj6;
  let timestamp;
  let tmp18;
  let tmp19;
  announcement = announcement.announcement;
  const onProfileOpen = announcement.onProfileOpen;
  const action = announcement.action;
  const tmp = closure_9();
  const title = announcement.title;
  ({ body, channelName, timestamp } = announcement);
  const items = [, , , ];
  ({ guildId: arr[0], guildVerified: arr[1], guildPartnered: arr[2] } = announcement);
  items[3] = title;
  const memo = react.useMemo(() => {
    set = new Set();
    if (announcement.guildVerified) {
      set.add(GuildFeatures.VERIFIED);
    }
    if (announcement.guildPartnered) {
      set.add(GuildFeatures.PARTNERED);
    }
    let result = null;
    if (0 !== set.size) {
      const obj = { id: announcement.guildId, name: title, icon: null, features: set };
      const obj2 = GuildRecordUtils;
      result = obj2.constructFromPartialGuildRecord(obj);
    }
    return result;
  }, items);
  let obj = { style: tmp.row, children: items7 };
  let obj2 = { style: tmp.header, children: items6 };
  const items1 = [title, , , , ];
  let tmp6 = null;
  const obj3 = { style: tmp.identity, accessibilityRole: "button", accessibilityLabel: found.join(", "), accessibilityHint: intl3.string(title(2773).nkweXX), onPress: onProfileOpen, children: items2 };
  if (null != memo) {
    let stringResult;
    const guildVerified = announcement.guildVerified;
    if (guildVerified) {
      if (announcement.guildPartnered) {
        const intl2 = announcement(1114).intl;
        stringResult = intl2.string(announcement(1114).t["TX+iFC"]);
      }
      tmp6 = stringResult;
    }
    const intl = announcement(1114).intl;
    const string = intl.string;
    const t = announcement(1114).t;
    if (guildVerified) {
      stringResult = string(t.iCehw9);
    } else {
      stringResult = string(t.hfYfEE);
    }
  }
  items1[1] = tmp6;
  items1[2] = channelName;
  let formatResult = null;
  if (null != channelName) {
    formatResult = null;
    if (null != timestamp) {
      const obj4 = title(2178)(timestamp);
      formatResult = obj4.format("LLL");
    }
  }
  items1[3] = formatResult;
  items1[4] = body;
  found = items1.filter((item) => null != item && "" !== item);
  intl3 = announcement(1114).intl;
  if (null != announcement.iconUrl) {
    const obj5 = { accessible: false, source: obj6, style: tmp.icon };
    obj6 = { uri: announcement.iconUrl };
    tmp19 = closure_7(tmp17(6121), obj5);
    tmp18 = closure_7;
  } else {
    tmp18 = closure_7;
    const obj7 = { style: tmp.icon };
    tmp19 = closure_7(tmp4, obj7);
  }
  items2 = [tmp19, ];
  const obj9 = { style: tmp.title, children: items3 };
  items3 = [, ];
  const obj10 = { variant: "heading-sm/semibold", color: "text-strong", lineClamp: 1, style: tmp.name, children: title };
  const obj8 = { style: tmp.copy, children: items4 };
  items3[0] = tmp18(announcement(5925).Heading, obj10);
  let tmp18Result = null;
  if (null != memo) {
    const obj11 = { accessible: false, style: tmp.badgeContainer, children: tmp18(title(9590), obj12) };
    obj12 = { guild: memo, style: tmp.badge };
    tmp18Result = tmp18(tmp4, obj11);
  }
  items3[1] = tmp18Result;
  items4 = [closure_8(tmp4, obj9), ];
  let tmp3Result = null;
  if (null != channelName) {
    const obj13 = { style: tmp.subtitle, children: items5 };
    const obj14 = { size: "xxs", color: title(575).colors.ICON_MUTED, accessible: false };
    const AnnouncementsIcon = tmp15(6984).AnnouncementsIcon;
    items5 = [tmp18(AnnouncementsIcon, obj14), , ];
    const obj15 = { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, style: tmp.name, children: channelName };
    items5[1] = tmp18(announcement(5925).Text, obj15);
    let tmp18Result2 = null;
    if (null != timestamp) {
      const obj16 = { timestamp };
      tmp18Result2 = tmp18(AnnouncementTimestamp, obj16);
    }
    items5[2] = tmp18Result2;
    tmp3Result = tmp3(tmp4, obj13);
  }
  items4[1] = tmp3Result;
  items2[1] = closure_8(closure_5, obj8);
  items6 = [closure_8(closure_4, obj3), ];
  const obj17 = { style: tmp.action, children: action };
  items6[1] = tmp18(closure_5, obj17);
  items7 = [closure_8(tmp4, obj2), ];
  const obj18 = { style: tmp.body, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", onPress: onProfileOpen, children: tmp18(announcement(5925).Text, obj19) };
  obj19 = { variant: "body-md/normal", color: "text-subtle", lineClamp: 3, style: tmp.bodyText, children: body };
  items7[1] = tmp18(closure_4, obj18);
  return closure_8(closure_5, obj);
};
