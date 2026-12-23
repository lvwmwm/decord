// Module ID: 18937
// Function ID: 18938
// Name: GuildActionRows
// Dependencies: [19, 17, 9994, 5577, 5962, 7631, 6266, 21, 5398, 575, 12440, 7930, 5234, 563, 9990, 5973, 12439, 2128, 13792, 13736, 1114, 16439, 2]
// Exports: GuildRolesAndChannelsRow

// Module 18937 (GuildActionRows)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5962 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import ReadStateConstants from "ReadStateConstants" /* 6266 */;
import GuildOnboardingConstants from "GuildOnboardingConstants" /* 7631 */;
import ChannelListState from "ChannelListState" /* 9990 */;
import react from "react" /* 19 */;
import NewChannelsStore from "NewChannelsStore" /* 9994 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import createStyles from "createStyles" /* 5398 */;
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
  const tmp4 = id(12440)(guild);
  const tmp2 = id;
  id = guild.id;
  let obj = guild(7930);
  const result = obj.useIsDismissibleContentDismissed_UNSAFE(guild(5234).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX);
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
    obj.pushLazy(asyncRequire(12439, dependencyMap.paths), obj2, closure_7);
  }, items2);
  let SELECTED = guild(13792).ChannelModes.DEFAULT;
  if (selected) {
    SELECTED = tmp5(13792).ChannelModes.SELECTED;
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
    tmp11 = <View style={tmp.channelInfoContainer}>{jsx(guild(13736).NewBadge, {})}</View>;
  }
  tmp2(13792);
  const intl = tmp5(1114).intl;
  const string = intl.string;
  const t = tmp5(1114).t;
  if (tmp4) {
    stringResult = string(t.h9mGOP);
  } else {
    stringResult = string(t.et6wav);
  }
  const BaseChannelName = tmp5(13792).BaseChannelName;
  const intl2 = tmp5(1114).intl;
  const string2 = intl2.string;
  const t2 = tmp5(1114).t;
  if (tmp4) {
    string2(t2.h9mGOP);
  } else {
    string2(t2.et6wav);
  }
  ({ mode: SELECTED, IconComponent: guild(16439).ChannelListMagnifyingGlassIcon });
  const BaseChannelIcon = tmp5(13792).BaseChannelIcon;
  return <tmp2Result onPress={callback} style={tmp.container} accessible accessibilityLabel={stringResult} accessibilityState={{ selected }} mode={SELECTED} name={null} icon={null} channelInfo={tmp11} />;
}
