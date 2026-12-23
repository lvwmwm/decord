// Module ID: 18945
// Function ID: 18946
// Name: ConjureChannelRow
// Dependencies: [19, 17, 1071, 5256, 5962, 21, 5398, 575, 1100, 18946, 13792, 1114, 18947, 4499, 11143, 18950, 2]
// Exports: default

// Module 18945 (ConjureChannelRow)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5962 */;
import BaseChannelItemDefault from "BaseChannelItem" /* 13792 */;
import useConjureGuildUnreadSummaryDefault from "useConjureGuildUnreadSummary" /* 18946 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
let obj3;
const View = react_native.View;
const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const CHANNEL_MARGIN_VERTICAL = RedesignChannelListConstants.CHANNEL_MARGIN_VERTICAL;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { container: obj2, badge: obj3 };
obj2 = { marginVertical: CHANNEL_MARGIN_VERTICAL, marginHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md };
createStyles = createStyles.createStyles;
obj3 = { paddingStart: nativeDefault.space.PX_4 };
let closure_8 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelRow.tsx");

export default function ConjureChannelRow(arg0) {
  let DEFAULT;
  let badgeCount;
  let guild;
  let hasUnread;
  let selected;
  let tmp7;
  ({ guild, selected } = arg0);
  const tmp = closure_8();
  const id = guild.id;
  const items = [id];
  const callback = react.useCallback(() => {
    const obj = router_utils;
    obj.transitionTo(Routes.CHANNEL(id, StaticChannelRoute.CONJURE_PROJECT));
  }, items);
  ({ hasUnread, badgeCount } = useConjureGuildUnreadSummaryDefault(id));
  useConjureGuildUnreadSummaryDefault(id);
  if (true === selected) {
    DEFAULT = id(13792).ChannelModes.SELECTED;
    tmp7 = id;
  } else {
    const ChannelModes = id(13792).ChannelModes;
    if (hasUnread) {
      DEFAULT = ChannelModes.UNREAD_IMPORTANT;
      tmp7 = tmp6;
    } else {
      DEFAULT = ChannelModes.DEFAULT;
      tmp7 = tmp6;
    }
  }
  const intl = tmp7(1114).intl;
  const string = intl.string;
  const tmp7Result = tmp7(18947);
  const result = tmp7Result.isConjureStaffOnlyServer(guild);
  const tmp3Result = _modDef4499;
  const stringResult = string(result ? tmp3Result["4orqSc"] : tmp3Result.uk6jhJ);
  BaseChannelItemDefault;
  ({ mode: DEFAULT, IconComponent: tmp7(11143).MagicWandIcon });
  const BaseChannelIcon = tmp7(13792).BaseChannelIcon;
  let tmp12Result = null;
  if (badgeCount > 0) {
    const obj3 = { style: tmp.badge, children: null };
    tmp12Result = tmp12(View, obj3);
  }
  return <tmp3Result2 onPress={callback} style={tmp.container} accessible accessibilityRole="button" accessibilityLabel={stringResult} accessibilityState={{ selected }} mode={DEFAULT} unread={hasUnread} name={null} icon={null} channelInfo={tmp12Result} />;
};
