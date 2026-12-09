// Module ID: 18354
// Function ID: 18355
// Name: GuildActionRows
// Dependencies: [19, 17, 9725, 5379, 5745, 7409, 6047, 21, 5186, 575, 11836, 5218, 5019, 563, 9721, 5755, 11835, 2124, 13267, 13164, 1113, 15862, 2]
// Exports: GuildRolesAndChannelsRow

// Module 18354 (GuildActionRows)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5745 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import ReadStateConstants from "ReadStateConstants" /* 6047 */;
import GuildOnboardingConstants from "GuildOnboardingConstants" /* 7409 */;
import ChannelListState from "ChannelListState" /* 9721 */;
import react from "react" /* 19 */;
import NewChannelsStore from "NewChannelsStore" /* 9725 */;
import ReadStateStore from "ReadStateStore" /* 5379 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const CHANNEL_MARGIN_VERTICAL = RedesignChannelListConstants.CHANNEL_MARGIN_VERTICAL;
let closure_7 = GuildOnboardingConstants.CHANNELS_AND_ROLES_MODAL_KEY;
const ReadStateTypes = ReadStateConstants.ReadStateTypes;
const jsx = Fragment.jsx;
let obj = { container: obj2, channelInfoContainer: { paddingStart: 4 } };
obj2 = { marginVertical: CHANNEL_MARGIN_VERTICAL, marginHorizontal: 8, borderRadius: nativeDefault.radii.md };
let closure_10 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/guild_sidebar/native/GuildActionRows.tsx");

export function GuildRolesAndChannelsRow(guild) {
  let stringResult;
  guild = guild.guild;
  const selected = guild.selected;
  let id;
  const tmp = closure_10();
  const tmp4 = id(11836)(guild);
  const tmp2 = id;
  id = guild.id;
  let obj = guild(5218);
  const result = obj.useIsDismissibleContentDismissed_UNSAFE(guild(5019).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX);
  let obj2 = guild(563);
  const items = [ReadStateStore];
  const stateFromStores = obj2.useStateFromStores(items, () => ReadStateStore.hasUnread(guild.id, ReadStateTypes.GUILD_ONBOARDING_QUESTION));
  const items1 = [NewChannelsStore];
  const items2 = [id];
  const obj3 = guild(563);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => NewChannelsStore.getNewChannelIds(guild.id).size > ChannelListState.MAX_NEW_CHANNELS_TO_SHOW);
  const callback = react.useCallback(() => {
    const obj = ModalActionCreatorsDefault;
    const obj2 = { guildId: id };
    obj.pushLazy(asyncRequire(11835, dependencyMap.paths), obj2, closure_7);
  }, items2);
  let SELECTED = guild(13267).ChannelModes.DEFAULT;
  if (selected) {
    SELECTED = tmp5(13267).ChannelModes.SELECTED;
  }
  let tmp10 = !result;
  if (result) {
    tmp10 = stateFromStores;
  }
  if (!tmp10) {
    tmp10 = stateFromStores1;
  }
  let tmp11 = null;
  if (tmp10) {
    tmp11 = <View style={tmp.channelInfoContainer}>{jsx(guild(13164).NewBadge, {})}</View>;
  }
  tmp2(13267);
  const intl = tmp5(1113).intl;
  const string = intl.string;
  const t = tmp5(1113).t;
  if (tmp4) {
    stringResult = string(t.h9mGOP);
  } else {
    stringResult = string(t.et6wav);
  }
  const BaseChannelName = tmp5(13267).BaseChannelName;
  const intl2 = tmp5(1113).intl;
  const string2 = intl2.string;
  const t2 = tmp5(1113).t;
  if (tmp4) {
    string2(t2.h9mGOP);
  } else {
    string2(t2.et6wav);
  }
  ({ mode: SELECTED, IconComponent: guild(15862).ChannelListMagnifyingGlassIcon });
  const BaseChannelIcon = tmp5(13267).BaseChannelIcon;
  return <tmp2Result onPress={callback} style={tmp.container} accessible accessibilityLabel={stringResult} accessibilityState={{ selected }} mode={SELECTED} name={null} icon={null} channelInfo={tmp11} />;
}
