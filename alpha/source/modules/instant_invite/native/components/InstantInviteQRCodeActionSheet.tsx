// Module ID: 10866
// Function ID: 10867
// Name: InstantInviteQRCodeActionSheet
// Dependencies: [19, 17, 5191, 1391, 1071, 21, 575, 5327, 6803, 504, 1114, 572, 8978, 12, 6045, 7804, 7747, 10867, 10868, 5855, 2]
// Exports: default

// Module 10866 (InstantInviteQRCodeActionSheet)
import react_native from "react-native" /* 17 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import GuildIconDefault from "GuildIcon" /* 6803 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 8978 */;
import StackOrSideBySideDefault from "StackOrSideBySide" /* 10867 */;
import components_native_QRCodeDefault from "components_native/QRCode" /* 10868 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5191 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
const View = react_native.View;
({ InstantInviteSources: metroImportDefault, RelationshipTypes: metroImportAll } = Constants);
({ jsx: c9, jsxs: c10 } = Fragment);
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { container: obj2, codeColumn: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center" }, description: { flex: 1 }, iconContainer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, justifyContent: "center", alignItems: "center" }, icon: obj3, code: { alignSelf: "center", padding: PX_8 } };
obj2 = { padding: nativeDefault.space.PX_12, display: "flex", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg + nativeDefault.space.PX_4, backgroundColor: nativeDefault.colors.WHITE };
let closure_12 = createStyles(obj);
const result = size.fileFinishedImporting("modules/instant_invite/native/components/InstantInviteQRCodeActionSheet.tsx");

export default function InstantInviteQRCodeActionSheet(link) {
  let _location;
  let channel;
  let currentUser;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items3;
  let obj12;
  let obj13;
  let obj16;
  let obj17;
  let obj2;
  let obj3;
  let obj6;
  let obj7;
  let onLayout;
  let plainText;
  let presentFriendRequestAcceptedToast;
  let ref;
  let stringResult;
  let tmp12;
  let tmp17Result;
  let tmp6;
  link = link.link;
  const tmp = closure_12();
  const tmp2 = constants;
  if (link.location === constants.ADD_FRIENDS_MODAL) {
    const intl2 = presentFriendRequestAcceptedToast(1114).intl;
    stringResult = intl2.string(presentFriendRequestAcceptedToast(1114).t.VUNqoc);
    tmp6 = presentFriendRequestAcceptedToast;
  } else {
    const intl = presentFriendRequestAcceptedToast(1114).intl;
    stringResult = intl.string(presentFriendRequestAcceptedToast(1114).t.DqE26p);
    tmp6 = presentFriendRequestAcceptedToast;
  }
  ({ channel, location: _location } = link);
  const items = [UserStore];
  const tmp6Result = tmp6(504);
  const stateFromStores = tmp6Result.useStateFromStores(items, () => currentUser.getCurrentUser());
  if (null != channel) {
    const guild = GuildStore.getGuild(channel.guild_id);
    if (null != guild) {
      let obj = { visible: intl5.format(tmp6(1114).t.VK3zyF, obj2), plainText: intl6.formatToPlainString(tmp6(1114).t.VK3zyF, obj3) };
      intl5 = tmp6(1114).intl;
      obj2 = { name: guild.name };
      intl6 = tmp6(1114).intl;
      tmp12 = obj;
      obj3 = { name: guild.name };
    }
    const channel2 = link.channel;
    let tmp13 = null;
    if (null != channel2) {
      tmp13 = null;
      const obj8 = GuildStore;
      if (null != GuildStore.getGuild(channel2.guild_id)) {
        const obj4 = { guild: obj8.getGuild(channel2.guild_id), size: tmp6(6803).GuildIconSizes.LARGE };
        const tmp16 = GuildIconDefault;
        tmp13 = closure_9(tmp16, obj4);
      }
    }
    const tmp18 = useMeasuredLayoutDefault();
    const width = tmp18.width;
    let num2 = 240;
    ({ ref, onLayout } = tmp18);
    if (null != width) {
      const tmp6Result2 = tmp6(12);
      num2 = tmp6Result2.clamp(width - 2 * PX_8, 0, 240);
    }
    presentFriendRequestAcceptedToast = tmp6(6045).presentFriendRequestAcceptedToast;
    const items1 = [presentFriendRequestAcceptedToast];
    const effect = react.useEffect(() => {
      function handleRelationshipAdd(relationship) {
        relationship = relationship.relationship;
        if (relationship.type === constants.FRIEND) {
          handleRelationshipAdd(relationship.user);
        }
      }
      let obj = DispatcherDefault;
      const subscription = obj.subscribe("RELATIONSHIP_ADD", handleRelationshipAdd);
      return () => {
        const obj = DispatcherDefault;
        obj.unsubscribe("RELATIONSHIP_ADD", handleRelationshipAdd);
      };
    }, items1);
    const obj5 = { header: closure_9(tmp6(7747).BottomSheetTitleHeader, obj6), children: closure_10(tmp17Result, obj7) };
    const ActionSheet = tmp6(7804).ActionSheet;
    obj6 = { title: stringResult };
    obj7 = { style: tmp.container, children: items3 };
    const obj10 = { text: link, size: num2, style: tmp.code, accessibilityLabel: plainText };
    plainText = undefined;
    const obj9 = { ref, onLayout, style: tmp.codeColumn, children: closure_10(View, obj13) };
    tmp17Result = StackOrSideBySideDefault;
    const tmp17Result2 = components_native_QRCodeDefault;
    if (tmp12 != null) {
      plainText = tmp12.plainText;
    }
    const items2 = [closure_9(tmp17Result2, obj10), ];
    let tmp22Result = null != tmp13;
    if (tmp22Result) {
      const obj11 = { style: tmp.iconContainer, children: closure_9(View, obj12) };
      obj12 = { style: tmp.icon, children: tmp13 };
      tmp22Result = tmp22(tmp25, obj11);
    }
    obj13 = { children: items2 };
    items2[1] = tmp22Result;
    items3 = [closure_9(View, obj9), ];
    let tmp22Result2 = null != tmp12;
    if (tmp22Result2) {
      const obj14 = { variant: "body-md/normal", style: tmp.description, children: tmp12.visible };
      tmp22Result2 = tmp22(tmp6(5855).Text, obj14);
    }
    items3[1] = tmp22Result2;
    return closure_9(ActionSheet, obj5);
  }
  tmp12 = null;
  if (_location === tmp2.ADD_FRIENDS_MODAL) {
    tmp12 = null;
    if (null != stateFromStores) {
      const obj15 = { visible: intl3.format(tmp6(1114).t.zDGAfl, obj16), plainText: intl4.formatToPlainString(tmp6(1114).t.zDGAfl, obj17) };
      intl3 = tmp6(1114).intl;
      obj16 = { name: stateFromStores.username };
      intl4 = tmp6(1114).intl;
      tmp12 = obj15;
      obj17 = { name: stateFromStores.username };
    }
  }
};
