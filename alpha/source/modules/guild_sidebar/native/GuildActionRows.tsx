// Module ID: 18438
// Function ID: 18439
// Name: GuildActionRows
// Dependencies: [19, 17, 9783, 5430, 5796, 7460, 6098, 21, 5238, 575, 11922, 5269, 5070, 563, 9779, 5806, 11921, 2125, 13345, 13242, 1113, 15945, 2]
// Exports: GuildRolesAndChannelsRow

// Module 18438 (GuildActionRows)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5796 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import ReadStateConstants from "ReadStateConstants" /* 6098 */;
import GuildOnboardingConstants from "GuildOnboardingConstants" /* 7460 */;
import ChannelListState from "ChannelListState" /* 9779 */;
import react from "react" /* 19 */;
import NewChannelsStore from "NewChannelsStore" /* 9783 */;
import ReadStateStore from "ReadStateStore" /* 5430 */;
import createStyles from "createStyles" /* 5238 */;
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
  const tmp4 = id(11922)(guild);
  const tmp2 = id;
  id = guild.id;
  let obj = guild(5269);
  const result = obj.useIsDismissibleContentDismissed_UNSAFE(guild(5070).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX);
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
    obj.pushLazy(asyncRequire(11921, dependencyMap.paths), obj2, closure_7);
  }, items2);
  let SELECTED = guild(13345).ChannelModes.DEFAULT;
  if (selected) {
    SELECTED = tmp5(13345).ChannelModes.SELECTED;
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
    tmp11 = <View style={tmp.channelInfoContainer}>{jsx(guild(13242).NewBadge, {})}</View>;
  }
  tmp2(13345);
  const intl = tmp5(1113).intl;
  const string = intl.string;
  const t = tmp5(1113).t;
  if (tmp4) {
    stringResult = string(t.h9mGOP);
  } else {
    stringResult = string(t.et6wav);
  }
  const BaseChannelName = tmp5(13345).BaseChannelName;
  const intl2 = tmp5(1113).intl;
  const string2 = intl2.string;
  const t2 = tmp5(1113).t;
  if (tmp4) {
    string2(t2.h9mGOP);
  } else {
    string2(t2.et6wav);
  }
  ({ mode: SELECTED, IconComponent: guild(15945).ChannelListMagnifyingGlassIcon });
  const BaseChannelIcon = tmp5(13345).BaseChannelIcon;
  return <tmp2Result onPress={callback} style={tmp.container} accessible accessibilityLabel={stringResult} accessibilityState={{ selected }} mode={SELECTED} name={null} icon={null} channelInfo={tmp11} />;
}
