// Module ID: 15130
// Function ID: 15131
// Name: ChannelOverflowMenu
// Dependencies: [19, 1071, 21, 7905, 10251, 15131, 8090, 1114, 15132, 2]
// Exports: default, useHasChannelOverflowMenu

// Module 15130 (ChannelOverflowMenu)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import ConjureUtils from "ConjureUtils" /* 7905 */;
import MoreHorizontalIcon from "MoreHorizontalIcon" /* 8090 */;
import IconActionButtonDefault from "IconActionButton" /* 15131 */;
import useAppChannelOverflowMenuItemsDefault from "useAppChannelOverflowMenuItems" /* 15132 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function ChannelOverflowMenuButton(noMargin) {
  let flag = noMargin.noMargin;
  const items = noMargin.items;
  if (flag === undefined) {
    flag = true;
  }
  return jsx(flag(10251).ContextMenu, {
    items,
    children(onPress) {
      onPress = onPress.onPress;
      const merged = Object.assign(onPress, Object.assign({ onPress: 0 }));
      IconActionButtonDefault;
      const merged1 = Object.assign(merged);
      const intl = intl2.intl;
      return <tmp2 onPress={function onPress(arg0) {
        let tmpResult;
        if (onPress != null) {
          tmpResult = tmp(arg0);
        }
        return tmpResult;
      }} noMargin={flag} IconComponent={MoreHorizontalIcon.MoreHorizontalIcon} accessibilityLabel={intl.string(intl2.t.PdRCRg)} />;
    }
  });
}
function AppChannelOverflowMenu(arg0) {
  let channel;
  let noMargin;
  ({ channel, noMargin } = arg0);
  return <ChannelOverflowMenuButton items={useAppChannelOverflowMenuItemsDefault(channel)} noMargin={noMargin} />;
}
const ChannelTypes = Constants.ChannelTypes;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/ChannelOverflowMenu.tsx");

export default function ChannelOverflowMenu(arg0) {
  let channel;
  let noMargin;
  ({ channel, noMargin } = arg0);
  if (noMargin === undefined) {
    noMargin = true;
  }
  let tmp = null;
  if (channel.type === ChannelTypes.GUILD_APP) {
    tmp = <AppChannelOverflowMenu channel={channel} noMargin={noMargin} />;
  }
  return tmp;
};
export function useHasChannelOverflowMenu(channel, screenIndex) {
  let tmp = channel.type === ChannelTypes.GUILD_APP && null != channel.application_id && "channel-secondary-view-chat" !== screenIndex;
  let tmp5 = null;
  const useIsConjureChannelCandidate = ConjureUtils.useIsConjureChannelCandidate;
  ConjureUtils;
  if (tmp) {
    tmp5 = channel;
  }
  if (tmp) {
    tmp = !useIsConjureChannelCandidate(tmp5, "ChannelOverflowMenu");
  }
  return tmp;
}
