// Module ID: 18028
// Function ID: 18029
// Name: ChannelBadge
// Dependencies: [19, 17, 2190, 21, 5101, 563, 18029, 13310, 5692, 2027, 2]
// Exports: default

// Module 18028 (ChannelBadge)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import useStateFromStores from "useStateFromStores" /* 563 */;
import NumberUtils from "NumberUtils" /* 2027 */;
import NewBadgeDefault from "NewBadge" /* 13310 */;
import react from "react" /* 19 */;
import LocaleStore from "LocaleStore" /* 2190 */;
import createStyles from "createStyles" /* 5101 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles(() => ({ channelInfoContainer: { paddingStart: 4 } }));
const result = size.fileFinishedImporting("modules/guild_sidebar/native/ChannelBadge.tsx");

export default function ChannelBadge(arg0) {
  let isMentionLowImportance;
  let isNewChannel;
  let locale;
  let mentionCount;
  let muted;
  let postsWithUnreadsCount;
  let tmp2Result;
  let tmp5;
  ({ mentionCount, postsWithUnreadsCount, muted } = arg0);
  ({ isMentionLowImportance, isNewChannel } = arg0);
  const tmp = closure_6();
  const items = [LocaleStore];
  const obj = useStateFromStores;
  const stateFromStores = obj.useStateFromStores(items, () => locale.locale);
  if (null != mentionCount) {
    if (mentionCount > 0) {
      tmp5 = <View style={tmp.channelInfoContainer}>{null}</View>;
    }
    return tmp5;
  }
  if (isNewChannel) {
    tmp5 = <View style={tmp.channelInfoContainer}>{jsx(NewBadgeDefault, {})}</View>;
  } else {
    tmp5 = null;
    if (null != muted) {
      tmp5 = null;
      if (!muted) {
        tmp5 = null;
        if (null != postsWithUnreadsCount) {
          tmp5 = null;
          if (postsWithUnreadsCount > 0) {
            ({ variant: "body-xs/semibold", color: "text-muted", children: tmp2Result.humanizeValue(postsWithUnreadsCount, stateFromStores) });
            const Text = tmp2(5692).Text;
            tmp5 = <View style={tmp.channelInfoContainer}>{null}</View>;
            tmp2Result = NumberUtils;
          }
        }
      }
    }
  }
};
