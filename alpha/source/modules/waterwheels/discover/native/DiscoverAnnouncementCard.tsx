// Module ID: 18862
// Function ID: 18863
// Name: DiscoverAnnouncementCard
// Dependencies: [32, 19, 17, 1071, 21, 575, 5327, 18588, 5855, 1114, 5200, 2177, 2708, 6051, 9499, 7815, 6914, 2]
// Exports: default

// Module 18862 (DiscoverAnnouncementCard)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import _modDef2708 from "module_2708" /* 2708 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5200 */;
import Text_Text from "Text/Text" /* 5855 */;
import useRelativeTimestamp from "useRelativeTimestamp" /* 18588 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

let set;

let StyleSheet;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let size;
let size1;
function AnnouncementTimestamp(timestamp) {
  timestamp = timestamp.timestamp;
  const obj = useRelativeTimestamp;
  const children = obj.useRelativeTimestamp({ timestamp });
  return metroImportAll(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", children });
}
function AnnouncementBody(arg0) {
  let body;
  let closure_129_0;
  let closure_2;
  let closure_3;
  let first;
  let first1;
  let obj2;
  let obj5;
  let string;
  let t;
  ({ body, onExpand: closure_129_0 } = arg0);
  first = undefined;
  closure_2 = undefined;
  closure_3 = undefined;
  const tmp = closure_10();
  [first, closure_2] = react.useState(false);
  [first1, closure_3] = react.useState(false);
  const Text = Text_Text.Text;
  const tmp6Result = metroImportAll(Text, { variant: "body-md/normal", color: "text-subtle", lineClamp: 3, children: body });
  const obj = { style: tmp.measurement, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: metroImportAll(Text_Text.Text, obj2) };
  obj2 = {
    variant: "body-md/normal",
    color: "text-subtle",
    onTextLayout(nativeEvent) {
      return closure_3(nativeEvent.nativeEvent.lines.length > 3);
    },
    children: body
  };
  const children = [metroImportAll(metroRequire, obj), ];
  let tmp6Result2 = tmp6Result;
  const tmp10 = React4;
  const tmp11 = metroRequire;
  if (first1) {
    const intl = tmp7(1114).intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj3 = { body, action: string(first ? t["6MwJo/"] : t.lBeKY2) };
    const P3IwIo = _modDef2708.P3IwIo;
    const intl2 = tmp7(1114).intl;
    string = intl2.string;
    t = tmp7(1114).t;
    const obj4 = {
      accessibilityRole: "button",
      accessibilityLabel: formatToPlainString(P3IwIo, obj3),
      accessibilityState: obj5,
      onPress: function handlePress() {
          if (!first) {
            closure_1_0();
          }
          closure_2(!first);
        },
      children: tmp6Result
    };
    obj5 = { expanded: first };
    tmp6Result2 = tmp6(hasOwnProperty, obj4);
  }
  children[1] = tmp6Result2;
  return tmp10(tmp11, { children });
}
({ Pressable: hasOwnProperty, View: metroRequire, StyleSheet } = react_native);
const GuildFeatures = Constants.GuildFeatures;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const diff = nativeDefault.radii.md - nativeDefault.space.PX_4 / 2;
let result = nativeDefault.space.PX_4 / 2;
let createStyles = createStyles_mod;
let obj = { row: obj2, header: obj3, identity: obj4, icon: size, copy: obj5, title: obj6, name: { flexShrink: 1, minWidth: 0 }, badgeContainer: { flexShrink: 0, marginLeft: -result }, badge: size1, subtitle: obj7, body: obj8, measurement: { position: "absolute", left: 0, right: 0, opacity: 0 } };
obj2 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj4 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
size = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, borderRadius: diff, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { flex: 1, minWidth: 0, marginRight: nativeDefault.space.PX_4 };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size1 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, marginRight: 0 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj8 = { marginLeft: nativeDefault.space.PX_40 + nativeDefault.space.PX_12, marginTop: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
size = size_mod;
const result1 = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverAnnouncementCard.tsx");

export default function DiscoverAnnouncementCard(announcement) {
  let action;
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
  let obj6;
  let onExpand;
  let onProfileOpen;
  let timestamp;
  let tmp18;
  let tmp19;
  announcement = announcement.announcement;
  ({ action, onProfileOpen, onExpand } = announcement);
  const tmp = closure_10();
  const title = announcement.title;
  ({ channelName, timestamp } = announcement);
  const items = [, , , ];
  ({ guildId: arr[0], guildVerified: arr[1], guildPartnered: arr[2] } = announcement);
  items[3] = title;
  const body = announcement.body;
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
  const items1 = [title, , , ];
  let tmp6 = null;
  const obj3 = { style: tmp.identity, accessibilityRole: "button", accessibilityLabel: found.join(", "), accessibilityHint: intl3.string(title(2708).nkweXX), onPress: onProfileOpen, children: items2 };
  const tmp5 = closure_5;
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
      const obj4 = title(2177)(timestamp);
      formatResult = obj4.format("LLL");
    }
  }
  items1[3] = formatResult;
  found = items1.filter((item) => null != item && "" !== item);
  intl3 = announcement(1114).intl;
  if (null != announcement.iconUrl) {
    const obj5 = { accessible: false, source: obj6, style: tmp.icon };
    obj6 = { uri: announcement.iconUrl };
    tmp19 = closure_8(tmp17(6051), obj5);
    tmp18 = closure_8;
  } else {
    tmp18 = closure_8;
    const obj7 = { style: tmp.icon };
    tmp19 = closure_8(tmp4, obj7);
  }
  items2 = [tmp19, ];
  const obj9 = { style: tmp.title, children: items3 };
  items3 = [, , ];
  const obj10 = { variant: "heading-sm/semibold", color: "text-strong", lineClamp: 1, style: tmp.name, children: title };
  const obj8 = { style: tmp.copy, children: items4 };
  items3[0] = tmp18(announcement(5855).Heading, obj10);
  let tmp18Result = null;
  if (null != memo) {
    const obj11 = { accessible: false, style: tmp.badgeContainer, children: tmp18(title(9499), obj12) };
    obj12 = { guild: memo, style: tmp.badge };
    tmp18Result = tmp18(tmp4, obj11);
  }
  items3[1] = tmp18Result;
  const obj13 = { size: "xxs", color: title(575).colors.ICON_SUBTLE, accessible: false };
  const ChevronSmallRightIcon = tmp15(7815).ChevronSmallRightIcon;
  items3[2] = tmp18(ChevronSmallRightIcon, obj13);
  items4 = [closure_9(tmp4, obj9), ];
  let tmp3Result = null;
  if (null != channelName) {
    const obj14 = { style: tmp.subtitle, children: items5 };
    const obj15 = { size: "xxs", color: title(575).colors.ICON_MUTED, accessible: false };
    const AnnouncementsIcon = tmp15(6914).AnnouncementsIcon;
    items5 = [tmp18(AnnouncementsIcon, obj15), , ];
    const obj16 = { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, style: tmp.name, children: channelName };
    items5[1] = tmp18(announcement(5855).Text, obj16);
    let tmp18Result2 = null;
    if (null != timestamp) {
      const obj17 = { timestamp };
      tmp18Result2 = tmp18(AnnouncementTimestamp, obj17);
    }
    items5[2] = tmp18Result2;
    tmp3Result = tmp3(tmp4, obj14);
  }
  items4[1] = tmp3Result;
  items2[1] = closure_9(closure_6, obj8);
  items6 = [closure_9(tmp5, obj3), action];
  items7 = [closure_9(tmp4, obj2), ];
  const obj18 = { style: tmp.body, children: tmp18(AnnouncementBody, { body, onExpand }) };
  items7[1] = tmp18(closure_6, obj18);
  return closure_9(closure_6, obj);
};
