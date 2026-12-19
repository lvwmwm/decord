// Module ID: 20445
// Function ID: 20446
// Name: VoicePanelConnectButton
// Dependencies: [32, 19, 5151, 5495, 21, 5299, 575, 11953, 504, 11980, 1114, 3586, 19122, 20444, 5827, 2]
// Exports: default

// Module 20445 (VoicePanelConnectButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5827 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5495 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let obj2;
let _slicedToArray = _slicedToArray_mod;
const jsx = Fragment.jsx;
const obj = { connectButton: obj2, connectText: { textAlign: "center" } };
obj2 = { backgroundColor: nativeDefault.unsafe_rawColors.GREEN_360, paddingLeft: nativeDefault.space.PX_8, paddingRight: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelConnectButton.tsx");

export default function ConnectButton(props) {
  let _undefined;
  let c2;
  let children;
  let connectText;
  let stringResult;
  let tmp7;
  const f123289 = () => _undefined(true);
  let channelId;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  props = props.props;
  const tmp = closure_8();
  _require = tmp;
  channelId = react.useContext(channelId(11953)).channelId;
  const items = [ChannelStore];
  const obj2 = require("get initialized");
  const stateFromStores = obj2.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj4 = require("CallTransferDockedCall");
  const isHeldElsewhere = obj4.useIsHeldElsewhere(channelId);
  [tmp7, c2] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  const items1 = [RTCConnectionStore];
  require("get initialized");
  if (!isHeldElsewhere) {
    if (tmp7) {
      _slicedToArray = stringResult;
      const tmp2Result = channelId(19122);
      const items2 = [stringResult, tmp.connectText];
      tmp2Result(channelId, react.useCallback(f123289, []));
      channelId(20444);
      return <tmp2Result2 onPress={tmp2Result(channelId, react.useCallback(f123289, []))} props={props} accessibilityLabel={stringResult} style={tmp.connectButton}>{react.useMemo(() => jsx(Text_Text.Text, { variant: "body-sm/semibold", color: "text-overlay-light", style: connectText.connectText, children }), items2)}</tmp2Result2>;
    }
    const intl = tmp4(1114).intl;
    let isGuildStageVoiceResult;
    const string = intl.string;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    const t = tmp4(1114).t;
    stringResult = string(isGuildStageVoiceResult ? t["7vb2cc"] : t["96ANUN"]);
  }
  const intl2 = tmp4(1114).intl;
  stringResult = intl2.string(tmp2(3586)["4nIedb"]);
};
