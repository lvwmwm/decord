// Module ID: 14857
// Function ID: 14858
// Name: JoinVoiceChannelButton
// Dependencies: [19, 17, 5259, 1071, 21, 5327, 14608, 504, 1114, 2026, 6169, 5869, 2]
// Exports: default

// Module 14857 (JoinVoiceChannelButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import KeyboardManagerUtilsAll from "KeyboardManagerUtils" /* 2026 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6169 */;
import useIsVoiceChannelFullDefault from "useIsVoiceChannelFull" /* 14608 */;
import react from "react" /* 19 */;
import PermissionStore from "PermissionStore" /* 5259 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const Permissions = Constants.Permissions;
const jsx = Fragment.jsx;
let closure_9 = createStyles.createStyles({ container: { flexDirection: "row" } });
let result = size.fileFinishedImporting("modules/voice_calls/native/action_sheet/JoinVoiceChannelButton.tsx");

export default function JoinVoiceChannelButton(channel) {
  channel = channel.channel;
  const style = channel.style;
  const tmp = closure_9();
  const tmp3 = useIsVoiceChannelFullDefault(channel);
  let obj = channel(504);
  const items = [PermissionStore];
  const stateFromStores = obj.useStateFromStores(items, () => !PermissionStore.can(Permissions.CONNECT, channel));
  const intl = channel(1114).intl;
  intl.string(channel(1114).t.eIi3Om);
  if (tmp3) {
    const intl3 = tmp4(1114).intl;
    intl3.string(tmp4(1114).t.rZfiNq);
  } else if (stateFromStores) {
    const intl2 = tmp4(1114).intl;
    intl2.string(tmp4(1114).t.TVBCKZ);
  }
  const items1 = [channel.id];
  const items2 = [tmp.container, style];
  const callback = react.useCallback(() => {
    const obj = KeyboardManagerUtilsAll;
    const result = obj.dismissGlobalKeyboard();
    const obj2 = SelectedChannelActionCreatorsDefault;
    const voiceChannel = obj2.selectVoiceChannel(channel.id);
  }, items1);
  return <View style={items2}>{null}</View>;
};
