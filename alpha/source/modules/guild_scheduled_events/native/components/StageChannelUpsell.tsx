// Module ID: 9192
// Function ID: 9193
// Name: StageChannelUpsell
// Dependencies: [32, 19, 17, 5095, 9193, 9149, 1071, 21, 5242, 575, 6865, 1188, 7915, 5958, 9194, 5762, 1113, 5776, 5809, 9195, 2125, 5671, 2]
// Exports: default

// Module 9192 (StageChannelUpsell)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl5 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ChannelRecord from "ChannelRecord" /* 5095 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import FastImageDefault from "FastImage" /* 5958 */;
import Pressables from "Pressables" /* 6865 */;
import AssetRegistryDefault from "AssetRegistry" /* 7915 */;
import GuildEventModalConstants from "GuildEventModalConstants" /* 9149 */;
import StageChannelUpsellCardStore from "StageChannelUpsellCardStore" /* 9193 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 9194 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

let c10;
let c9;
let obj2;
const View = react_native.View;
const createChannelRecord = ChannelRecord.createChannelRecord;
let closure_6 = StageChannelUpsellCardStore.useStageChannelUpsellCardStore;
let closure_7 = GuildEventModalConstants.CREATE_GUILD_EVENT_MODAL_KEY;
const ChannelTypes = Constants.ChannelTypes;
({ jsx: c9, jsxs: c10 } = Fragment);
const CREATE_CHANNEL_MODAL_KEY = "CREATE_CHANNEL_MODAL_KEY";
let obj = { container: obj2, image: { marginBottom: 16 }, closeContainer: { position: "absolute", top: 14, right: 14 }, header: { lineHeight: 20, marginBottom: 4 }, description: { textAlign: "center", marginBottom: 4 }, button: { marginTop: 12, alignSelf: "stretch" } };
obj2 = { flexDirection: "column", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, padding: 16, margin: 16, borderRadius: nativeDefault.radii.sm };
let closure_12 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/native/components/StageChannelUpsell.tsx");

export default function StageChannelUpsell(arg0) {
  let Button;
  let Icon;
  let closure_2;
  let constants;
  let guildId;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let obj10;
  let obj3;
  let obj8;
  ({ guildId: require, onCreate: importDefault } = arg0);
  let tmp = closure_12();
  const tmp2 = _slicedToArray(closure_6(), 2);
  const tmp3 = tmp2[1];
  dependencyMap = tmp3;
  let tmp4 = null;
  if (!tmp2[0]) {
    let obj = { style: tmp.container, children: items };
    let obj2 = { onPress: tmp3, accessibilityRole: "button", style: tmp.closeContainer, children: closure_9(Icon, obj3) };
    const PressableOpacity = Pressables.PressableOpacity;
    obj3 = { source: AssetRegistryDefault };
    Icon = native.Icon;
    items = [closure_9(PressableOpacity, obj2), , , , , ];
    let obj4 = { source: AssetRegistryDefault2, style: tmp.image };
    const tmp11 = FastImageDefault;
    items[1] = closure_9(tmp11, obj4);
    const obj5 = { style: tmp.header, variant: "body-md/semibold", color: "mobile-text-heading-primary", children: intl.string(intl5.t.Sx8Ezi) };
    const Text = Text_Text.Text;
    intl = intl5.intl;
    items[2] = closure_9(Text, obj5);
    const obj6 = { style: tmp.description, variant: "body-sm/medium", color: "text-default", children: intl2.string(intl5.t.JUzPhm) };
    const Text2 = Text_Text.Text;
    intl2 = intl5.intl;
    items[3] = closure_9(Text2, obj6);
    const obj7 = { style: tmp.description, variant: "body-sm/medium", color: "text-default", children: intl3.format(intl5.t.Vh7rP7, obj8) };
    const Text3 = Text_Text.Text;
    intl3 = intl5.intl;
    obj8 = {
      suggestionsHook(children, arg1) {
          const obj = { variant: "body-sm/semibold", color: "mobile-text-heading-primary", children };
          return closure_1_9(require("Text/Text").Text, obj, arg1);
        }
    };
    items[4] = closure_9(Text3, obj7);
    const obj9 = { style: tmp.button, children: closure_9(Button, obj10) };
    obj10 = {
      variant: "secondary",
      size: "md",
      text: intl4.string(intl5.t["X/3SyA"]),
      onPress: function handleCreateChannel() {
          let obj = ModalActionCreatorsDefault;
          obj.popWithKey(closure_7);
          const obj2 = ModalActionCreatorsDefault;
          const obj3 = {
            guildId: require,
            channelType: ChannelTypes.GUILD_STAGE_VOICE,
            onChannelCreated(id) {
              const obj = { id, type: constants.GUILD_STAGE_VOICE };
              const tmp = createChannelRecord(obj);
              if (null != tmp) {
                closure_1_1(tmp);
              }
            },
            onClose() {
              const obj = closure_1_1(closure_1_2[18]);
              obj.popWithKey(closure_1_11);
            }
          };
          obj2.pushLazy(asyncRequire(9195, dependencyMap.paths), obj3, CREATE_CHANNEL_MODAL_KEY);
          closure_2();
          const obj4 = ActionSheetActionCreatorsDefault;
          obj4.hideActionSheet();
        }
    };
    Button = components_Button_Button.Button;
    intl4 = intl5.intl;
    items[5] = closure_9(View, obj9);
    tmp4 = closure_10(View, obj);
  }
  return tmp4;
};
