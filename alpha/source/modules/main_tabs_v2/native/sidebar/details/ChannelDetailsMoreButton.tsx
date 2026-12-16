// Module ID: 19846
// Function ID: 19847
// Name: ChannelDetailsMoreButton
// Dependencies: [19, 21, 10761, 9178, 9168, 1114, 9373, 2]
// Exports: default

// Module 19846 (ChannelDetailsMoreButton)
import Fragment from "Fragment" /* 21 */;
import PressableNavigatorButtonWrapperDefault from "PressableNavigatorButtonWrapper" /* 9178 */;
import AssetRegistryDefault from "AssetRegistry" /* 9373 */;
import openChannelLongPressActionSheet from "openChannelLongPressActionSheet" /* 10761 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/sidebar/details/ChannelDetailsMoreButton.tsx");

export default function MoreButton(channel) {
  let intl;
  let tmp;
  channel = channel.channel;
  [][0] = channel;
  let tmp2 = null;
  if (null != channel) {
    if (channel.isDM()) {
      let obj2 = { accessibilityLabel: intl.string(channel(1114).t["UKOtz+"]), source: AssetRegistryDefault, onPress: tmp };
      PressableNavigatorButtonWrapperDefault;
      const HeaderIconButton = channel(9168).HeaderIconButton;
      intl = channel(1114).intl;
      tmp2 = <tmp6>{null}</tmp6>;
    } else {
      tmp2 = null;
    }
  }
  return tmp2;
};
