// Module ID: 20488
// Function ID: 20489
// Name: VoicePanelConnectButton
// Dependencies: [32, 19, 5179, 5523, 21, 5327, 575, 11799, 504, 11826, 1114, 3616, 19065, 20487, 5855, 2]
// Exports: default

// Module 20488 (VoicePanelConnectButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5855 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5523 */;
import createStyles from "createStyles" /* 5327 */;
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
  const f123388 = () => _undefined(true);
  let channelId;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  props = props.props;
  const tmp = closure_8();
  _require = tmp;
  channelId = react.useContext(channelId(11799)).channelId;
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
      const tmp2Result = channelId(19065);
      const items2 = [stringResult, tmp.connectText];
      tmp2Result(channelId, react.useCallback(f123388, []));
      channelId(20487);
      return <tmp2Result2 onPress={tmp2Result(channelId, react.useCallback(f123388, []))} props={props} accessibilityLabel={stringResult} style={tmp.connectButton}>{react.useMemo(() => jsx(Text_Text.Text, { variant: "body-sm/semibold", color: "text-overlay-light", style: connectText.connectText, children }), items2)}</tmp2Result2>;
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
  stringResult = intl2.string(tmp2(3616)["4nIedb"]);
};
