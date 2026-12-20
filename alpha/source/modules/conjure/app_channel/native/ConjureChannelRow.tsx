// Module ID: 18823
// Function ID: 18824
// Name: ConjureChannelRow
// Dependencies: [19, 17, 1071, 5157, 5864, 21, 5299, 575, 1100, 18824, 13628, 1114, 4434, 10984, 18825, 2]
// Exports: default

// Module 18823 (ConjureChannelRow)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ChannelConstants from "ChannelConstants" /* 5157 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5864 */;
import BaseChannelItemDefault from "BaseChannelItem" /* 13628 */;
import useConjureGuildUnreadSummaryDefault from "useConjureGuildUnreadSummary" /* 18824 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5299 */;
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
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelRow.tsx");

export default function ConjureChannelRow(selected) {
  let DEFAULT;
  let badgeCount;
  let hasUnread;
  let intl2;
  let tmp7;
  selected = selected.selected;
  const guild = selected.guild;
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
    DEFAULT = id(13628).ChannelModes.SELECTED;
    tmp7 = id;
  } else {
    const ChannelModes = id(13628).ChannelModes;
    if (hasUnread) {
      DEFAULT = ChannelModes.UNREAD_IMPORTANT;
      tmp7 = tmp6;
    } else {
      DEFAULT = ChannelModes.DEFAULT;
      tmp7 = tmp6;
    }
  }
  BaseChannelItemDefault;
  const intl = tmp7(1114).intl;
  ({ name: intl2.string(_modDef4434.uk6jhJ), mode: DEFAULT });
  const BaseChannelName = tmp7(13628).BaseChannelName;
  intl2 = tmp7(1114).intl;
  ({ mode: DEFAULT, IconComponent: tmp7(10984).MagicWandIcon });
  const BaseChannelIcon = tmp7(13628).BaseChannelIcon;
  let tmp9Result = null;
  if (badgeCount > 0) {
    const obj4 = { style: tmp.badge, children: null };
    tmp9Result = tmp9(View, obj4);
  }
  return <tmp3Result onPress={callback} style={tmp.container} accessible accessibilityRole="button" accessibilityLabel={intl.string(_modDef4434.uk6jhJ)} accessibilityState={{ selected }} mode={DEFAULT} unread={hasUnread} name={null} icon={null} channelInfo={tmp9Result} />;
};
