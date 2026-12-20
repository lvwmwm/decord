// Module ID: 18507
// Function ID: 18508
// Name: GuildActionRows
// Dependencies: [19, 17, 9800, 5432, 5799, 7466, 6101, 21, 5244, 575, 11954, 5275, 5076, 563, 9796, 5809, 11953, 2125, 13385, 13281, 1113, 15996, 2]
// Exports: GuildRolesAndChannelsRow

// Module 18507 (GuildActionRows)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5799 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import ReadStateConstants from "ReadStateConstants" /* 6101 */;
import GuildOnboardingConstants from "GuildOnboardingConstants" /* 7466 */;
import ChannelListState from "ChannelListState" /* 9796 */;
import react from "react" /* 19 */;
import NewChannelsStore from "NewChannelsStore" /* 9800 */;
import ReadStateStore from "ReadStateStore" /* 5432 */;
import createStyles from "createStyles" /* 5244 */;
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
  const tmp4 = id(11954)(guild);
  const tmp2 = id;
  id = guild.id;
  let obj = guild(5275);
  const result = obj.useIsDismissibleContentDismissed_UNSAFE(guild(5076).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX);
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
    obj.pushLazy(asyncRequire(11953, dependencyMap.paths), obj2, closure_7);
  }, items2);
  let SELECTED = guild(13385).ChannelModes.DEFAULT;
  if (selected) {
    SELECTED = tmp5(13385).ChannelModes.SELECTED;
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
    tmp11 = <View style={tmp.channelInfoContainer}>{jsx(guild(13281).NewBadge, {})}</View>;
  }
  tmp2(13385);
  const intl = tmp5(1113).intl;
  const string = intl.string;
  const t = tmp5(1113).t;
  if (tmp4) {
    stringResult = string(t.h9mGOP);
  } else {
    stringResult = string(t.et6wav);
  }
  const BaseChannelName = tmp5(13385).BaseChannelName;
  const intl2 = tmp5(1113).intl;
  const string2 = intl2.string;
  const t2 = tmp5(1113).t;
  if (tmp4) {
    string2(t2.h9mGOP);
  } else {
    string2(t2.et6wav);
  }
  ({ mode: SELECTED, IconComponent: guild(15996).ChannelListMagnifyingGlassIcon });
  const BaseChannelIcon = tmp5(13385).BaseChannelIcon;
  return <tmp2Result onPress={callback} style={tmp.container} accessible accessibilityLabel={stringResult} accessibilityState={{ selected }} mode={SELECTED} name={null} icon={null} channelInfo={tmp11} />;
}
