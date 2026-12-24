// Module ID: 21142
// Function ID: 21143
// Name: SelectChannelsStep
// Dependencies: [19, 5329, 21129, 21132, 1071, 21, 6970, 5925, 6022, 1114, 2771, 5924, 575, 17085, 21143, 21146, 21145, 7135, 1509, 12783, 504, 8217, 8219, 21134, 21147, 12793, 6257, 5939, 21148, 2]
// Exports: SelectChannelsStep

// Module 21142 (SelectChannelsStep)
import Constants from "Constants" /* 1071 */;
import Text_Text from "Text/Text" /* 5925 */;
import TextIcon from "TextIcon" /* 6970 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 21132 */;
import openLinkGameOrganizationChannelActionSheetDefault from "openLinkGameOrganizationChannelActionSheet" /* 21143 */;
import channelLinkChoiceOptions from "channelLinkChoiceOptions" /* 21145 */;
import getSelectableChannelsForLobbyDefault from "getSelectableChannelsForLobby" /* 21146 */;
import canCreateNewChannelForLobbyDefault from "canCreateNewChannelForLobby" /* 21147 */;
import react from "react" /* 19 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21129 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let navigation;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
function SelectedChannelName(name) {
  let items;
  name = name.name;
  const obj = { children: items };
  items = [metroImportAll(TextIcon.TextIcon, { size: "sm" }), metroImportAll(Text_Text.Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name })];
  return authStore(React4, obj);
}
function ChannelLinkChoiceField(linkableChannels) {
  let c5;
  let canCreateNewChannel;
  let choice;
  let closure_4;
  let intl;
  let intl2;
  let items;
  let lobby;
  let name;
  let obj6;
  let tmp11;
  let tmp12;
  let tmp9Result;
  ({ lobby, choice } = linkableChannels);
  linkableChannels = linkableChannels.linkableChannels;
  ({ channelLinkChoices: dependencyMap, canCreateNewChannel: GuildChannelStore, onChange: closure_4 } = linkableChannels);
  c5 = undefined;
  name = undefined;
  ({ lobbyId: c5, name } = lobby);
  let type;
  if (choice != null) {
    type = choice.type;
  }
  let found;
  const tmp2 = constants;
  if (type === constants.EXISTING) {
    found = linkableChannels.find((id) => id.id === choice.existing_channel_id);
  }
  let str = linkableChannels(6022)(found);
  let type1;
  if (choice != null) {
    type1 = choice.type;
  }
  let new_channel_name = null;
  if (type1 === tmp2.NEW) {
    new_channel_name = choice.new_channel_name;
  }
  if (null != found) {
    const tmp14 = SelectedChannelName;
    if (str == null) {
      str = "";
    }
    let obj2 = { name: str };
    tmp9Result = tmp13(tmp14, obj2);
    tmp11 = str;
    tmp12 = tmp13;
  } else {
    let QhvmZM;
    const intl3 = choice(1114).intl;
    const string = intl3.string;
    const tmp19 = choice;
    if (null != new_channel_name) {
      QhvmZM = tmp4(2771)["1GilEt"];
    } else {
      QhvmZM = tmp4(2771).QhvmZM;
    }
    const stringResult = string(QhvmZM);
    let str2 = "text-muted";
    const Text = tmp19(5925).Text;
    if (null != new_channel_name) {
      str2 = "text-strong";
    }
    let obj = { variant: "body-md/medium", color: str2, lineClamp: 1, children: stringResult };
    tmp9Result = tmp9(Text, obj);
    tmp11 = stringResult;
    tmp12 = tmp9;
  }
  const obj3 = { spacing: linkableChannels(575).space.PX_8, children: items };
  const Stack = choice(5924).Stack;
  items = [, ];
  const obj4 = {
    label: name,
    onPress: function handlePress() {
      let obj2;
      let obj = {
        lobbyName: name,
        channels: getSelectableChannelsForLobbyDefault(c5, linkableChannels, dependencyMap),
        selectedValue: obj2.getChannelLinkOptionValue(choice),
        canCreateNewChannel: GuildChannelStore,
        onSelect(existing_channel_id) {
          const obj = choice(dependencyMap[16]);
          return closure_1_4(closure_1_5, obj.getChannelLinkChoiceForOption(existing_channel_id, name));
        }
      };
      const tmp = openLinkGameOrganizationChannelActionSheetDefault;
      obj2 = channelLinkChoiceOptions;
      tmp(obj);
    },
    accessibilityValueText: tmp11,
    children: tmp9Result
  };
  items[0] = tmp12(linkableChannels(17085), obj4);
  let tmp12Result = null;
  const tmp15 = closure_10;
  if (null != new_channel_name) {
    const obj5 = {
      accessibilityLabel: intl.formatToPlainString(linkableChannels(2771).phi7L5, obj6),
      placeholder: intl2.string(linkableChannels(2771).mWRWZh),
      leadingIcon: choice(6970).TextIcon,
      value: new_channel_name,
      onChange(arg0) {
          const obj = channelLinkChoiceOptions;
          return constants(c5, obj.getNewChannelLinkChoice(arg0));
        },
      maxLength: MAX_CHANNEL_NAME_LENGTH,
      autoFocus: true
    };
    const TextInput = tmp16(7135).TextInput;
    intl = tmp16(1114).intl;
    obj6 = { chatName: name };
    intl2 = tmp16(1114).intl;
    tmp12Result = tmp12(TextInput, obj5);
  }
  items[1] = tmp12Result;
  return tmp15(Stack, obj3);
}
({ GameOrganizationChannelLinkType: closure_4, LinkGameOrganizationStep: hasOwnProperty } = GameOrganizationsConstants);
const onPress = LinkGameOrganizationModalConstants.closeLinkGameOrganizationModal;
const MAX_CHANNEL_NAME_LENGTH = Constants.MAX_CHANNEL_NAME_LENGTH;
({ jsx: metroImportAll, Fragment: c9, jsxs: c10 } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectChannelsStep.tsx");

export function SelectChannelsStep(onChannelLinkChoiceChange) {
  let ButtonGroup;
  let Stack;
  let channelLinkChoices;
  let game;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let items2;
  let items3;
  let linkableChannels;
  let obj5;
  let obj9;
  ({ game, guildId: require, linkableChannels: importDefault, channelLinkChoices } = onChannelLinkChoiceChange);
  onChannelLinkChoiceChange = onChannelLinkChoiceChange.onChannelLinkChoiceChange;
  const gameOrganization = onChannelLinkChoiceChange.gameOrganization;
  let obj = require("useNavigation");
  navigation = obj.useNavigation();
  const tmp = require("useGameOrganizationApplicationConfig");
  const displayNoun = tmp(game.getOfficialApplicationId()).displayNoun;
  const items = [onChannelLinkChoiceChange];
  const obj2 = require("get initialized");
  let closure_5 = obj2.useStateFromStores(items, () => GuildChannelStore.getChannels(require).count);
  const channels = gameOrganization.channels;
  const obj3 = { children: items2 };
  const ModalScreen = require("ModalScreen").ModalScreen;
  const obj4 = { children: closure_10(Stack, obj5) };
  const ModalContent = require("ModalContent").ModalContent;
  obj5 = { spacing: require("native").space.PX_32, children: items1 };
  Stack = require("Stack/Stack").Stack;
  const obj6 = { title: intl.formatToPlainString(require("module_2771")["z/blIz"], { displayNoun }), subtitle: intl2.string(require("module_2771").KHLp70) };
  const tmp2 = require("LinkGameOrganizationStepHeader");
  intl = require("intl").intl;
  intl2 = require("intl").intl;
  items1 = [closure_8(tmp2, obj6), ];
  const obj7 = {
    spacing: require("native").space.PX_24,
    children: channels.map((lobby) => {
      const obj = { lobby, choice: channelLinkChoices[lobby.lobbyId], linkableChannels: importDefault, channelLinkChoices, canCreateNewChannel: canCreateNewChannelForLobbyDefault(lobby.lobbyId, channelLinkChoices, closure_5), onChange: onChannelLinkChoiceChange };
      return metroImportAll(ChannelLinkChoiceField, obj, lobby.lobbyId);
    })
  };
  const Stack2 = require("Stack/Stack").Stack;
  items1[1] = closure_8(Stack2, obj7);
  items2 = [closure_8(ModalContent, obj4), ];
  const obj8 = { children: closure_10(ButtonGroup, obj9) };
  const ModalFooter = require("ModalFooter").ModalFooter;
  obj9 = { children: items3 };
  ButtonGroup = require("ButtonGroup").ButtonGroup;
  const obj10 = {
    text: intl3.string(require("intl").t["3PatSz"]),
    size: "lg",
    disabled: !require("hasChannelLinkChoiceForEveryLobby")(channels, channelLinkChoices),
    onPress() {
      return navigation.navigate(hasOwnProperty.REVIEW);
    }
  };
  const Button = require("components/Button/Button").Button;
  intl3 = require("intl").intl;
  items3 = [closure_8(Button, obj10), ];
  const obj11 = { text: intl4.string(require("intl").t["ETE/oC"]), size: "lg", variant: "secondary", onPress };
  const Button2 = require("components/Button/Button").Button;
  intl4 = require("intl").intl;
  items3[1] = closure_8(Button2, obj11);
  items2[1] = closure_8(ModalFooter, obj8);
  return closure_10(ModalScreen, obj3);
}
