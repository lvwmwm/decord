// Module ID: 19035
// Function ID: 19036
// Name: ConjureChannelRow
// Dependencies: [19, 17, 1071, 5256, 5963, 21, 5398, 575, 1100, 19036, 19037, 13888, 1114, 19038, 4499, 15163, 11168, 19040, 19047, 2]
// Exports: default

// Module 19035 (ConjureChannelRow)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5963 */;
import BaseChannelItemDefault from "BaseChannelItem" /* 13888 */;
import useConjureGuildUnreadSummaryDefault from "useConjureGuildUnreadSummary" /* 19036 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
const View = react_native.View;
const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const CHANNEL_MARGIN_VERTICAL = RedesignChannelListConstants.CHANNEL_MARGIN_VERTICAL;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, trailing: obj3 };
obj2 = { marginVertical: CHANNEL_MARGIN_VERTICAL, marginHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, paddingStart: nativeDefault.space.PX_4 };
let closure_9 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelRow.tsx");

export default function ConjureChannelRow(arg0) {
  let BaseChannelIcon;
  let SELECTED;
  let badgeCount;
  let guild;
  let hasUnread;
  let items1;
  let obj3;
  let selected;
  let tmp16Result;
  ({ guild, selected } = arg0);
  const tmp = closure_9();
  const id = guild.id;
  const items = [id];
  const callback = react.useCallback(() => {
    const obj = router_utils;
    obj.transitionTo(Routes.CHANNEL(id, StaticChannelRoute.CONJURE_PROJECT));
  }, items);
  ({ hasUnread, badgeCount } = useConjureGuildUnreadSummaryDefault(id));
  useConjureGuildUnreadSummaryDefault(id);
  let obj = id(19037);
  const conjureServerOtherActiveUsers = obj.useConjureServerOtherActiveUsers(id);
  if (true === selected) {
    SELECTED = tmp6(13888).ChannelModes.SELECTED;
  } else {
    const ChannelModes = tmp6(13888).ChannelModes;
    SELECTED = hasUnread ? ChannelModes.UNREAD_IMPORTANT : ChannelModes.DEFAULT;
  }
  const intl = tmp6(1114).intl;
  const string = intl.string;
  const tmp6Result = id(19038);
  const result = tmp6Result.isConjureStaffOnlyServer(guild);
  const tmp3Result = _modDef4499;
  const stringResult = string(result ? tmp3Result["4orqSc"] : tmp3Result.uk6jhJ);
  const tmp6Result2 = id(15163);
  const result1 = tmp6Result2.formatConjureActiveUsersAriaLabel(conjureServerOtherActiveUsers);
  let combined = stringResult;
  if (null != result1) {
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + ", " + result1;
  }
  const obj2 = { onPress: callback, style: tmp.container, accessible: true, accessibilityRole: "button", accessibilityLabel: combined, accessibilityState: { selected }, mode: SELECTED, unread: hasUnread, name: closure_7(id(13888).BaseChannelName, { name: stringResult, mode: SELECTED }), icon: closure_7(BaseChannelIcon, obj3), channelInfo: tmp16Result };
  const tmp3Result2 = BaseChannelItemDefault;
  obj3 = { mode: SELECTED, IconComponent: id(11168).MagicWandIcon };
  BaseChannelIcon = tmp6(13888).BaseChannelIcon;
  if (conjureServerOtherActiveUsers.length > 0) {
    const obj4 = { style: tmp.trailing, children: items1 };
    const obj5 = { users: conjureServerOtherActiveUsers, guildId: id, size: "sm", maxAvatars: 3, accessible: false };
    items1 = [closure_7(id(19040).ConjureBouncingAvatarPile, obj5), ];
    let tmp13Result = null;
    const tmp16 = closure_8;
    const tmp17 = View;
    if (badgeCount > 0) {
      const obj6 = { value: badgeCount };
      tmp13Result = tmp13(tmp3(19047), obj6);
    }
    items1[1] = tmp13Result;
    tmp16Result = tmp16(tmp17, obj4);
  } else {
    tmp16Result = null;
  }
  return closure_7(tmp3Result2, obj2);
};
