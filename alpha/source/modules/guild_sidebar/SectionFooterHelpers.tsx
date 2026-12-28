// Module ID: 19000
// Function ID: 19001
// Name: SectionFooterHelpers
// Dependencies: [7784, 5330, 10000, 1071, 9994, 5270, 2]
// Exports: getSectionFooterActiveVoiceChannels, getSectionFooterConfig, isSectionFooterWithActiveVoiceChannels

// Module 19000 (SectionFooterHelpers)
import Constants from "Constants" /* 1071 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5270 */;
import ChannelListState from "ChannelListState" /* 9994 */;
import GuildSidebarConstants from "GuildSidebarConstants" /* 10000 */;
import CategoryCollapseStore from "CategoryCollapseStore" /* 7784 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import size from "module_2" /* 2 */;

const ChannelListGuildActionRow = GuildSidebarConstants.ChannelListGuildActionRow;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/guild_sidebar/SectionFooterHelpers.tsx");

export function getSectionFooterConfig(guildChannels, optInChannelsEnabled, section) {
  let tmp3;
  if (section === ChannelListState.SECTION_INDEX_GUILD_ACTIONS) {
    const guildActionSection = guildChannels.getGuildActionSection();
    const rows = guildActionSection.getRows();
    let isEmptyResult = 1 === rows.length && rows[0] === ChannelListGuildActionRow.GUILD_PREMIUM_PROGRESS_BAR;
    if (!isEmptyResult) {
      const guildActionSection1 = guildChannels.getGuildActionSection();
      isEmptyResult = guildActionSection1.isEmpty();
    }
    tmp3 = isEmptyResult;
  } else {
    tmp3 = 0 === guildChannels.getSections(false)[section];
  }
  let tmp6 = !tmp3;
  if (tmp6) {
    let tmp7 = section === tmp(9994).SECTION_INDEX_GUILD_ACTIONS;
    if (!tmp7) {
      let tmp8;
      const tmpResult = PseudoGuildLookup;
      if (tmpResult.isPseudoGuildViewId(guildChannels.id)) {
        tmp8 = section !== guildChannels.getSections(false).length - 1;
      } else {
        tmp8 = section === tmp(9994).SECTION_INDEX_FAVORITES;
        if (!tmp8) {
          let tmp10 = optInChannelsEnabled;
          if (tmp10) {
            let tmp11 = section !== tmp(9994).SECTION_INDEX_UNCATEGORIZED_CHANNELS;
            if (tmp11) {
              let flag2 = section === guildChannels.recentsSectionNumber;
              if (!flag2) {
                const voiceChannelsSectionNumber = guildChannels.voiceChannelsSectionNumber;
                flag2 = false;
              }
              tmp11 = flag2;
            }
            tmp10 = tmp11;
          }
          tmp8 = tmp10;
        }
      }
      tmp7 = tmp8;
    }
    tmp6 = tmp7;
  }
  const obj = { hasDivider: tmp6, canHaveVoiceSummary: !(section === ChannelListState.SECTION_INDEX_GUILD_ACTIONS || section === ChannelListState.SECTION_INDEX_FAVORITES || section === ChannelListState.SECTION_INDEX_UNCATEGORIZED_CHANNELS || section === guildChannels.recentsSectionNumber || section === guildChannels.voiceChannelsSectionNumber) };
  section === ChannelListState.SECTION_INDEX_GUILD_ACTIONS || section === ChannelListState.SECTION_INDEX_FAVORITES || section === ChannelListState.SECTION_INDEX_UNCATEGORIZED_CHANNELS || section === guildChannels.recentsSectionNumber || section === guildChannels.voiceChannelsSectionNumber;
  return obj;
}
export function getSectionFooterActiveVoiceChannels(arg0) {
  let category;
  let items;
  ({ category, voiceStates: require, selectedChannelId: dependencyMap, selectedVoiceChannelId: CategoryCollapseStore } = arg0);
  if (true !== CategoryCollapseStore.isCollapsed(category.record.id)) {
    items = [];
  } else {
    const channelRecords = category.getChannelRecords();
    items = channelRecords.filter((id) => {
      if (PermissionStore.can(Permissions.VIEW_CHANNEL, id)) {
        let items = require[id.id];
        if (items == null) {
          items = [];
        }
        return id.id !== CategoryCollapseStore && id.id !== dependencyMap && items.length > 0;
      } else {
        return false;
      }
    });
  }
  return items;
}
export function isSectionFooterWithActiveVoiceChannels(arg0) {
  let category;
  let items;
  ({ category, voiceStates: require, selectedChannelId: dependencyMap, selectedVoiceChannelId: CategoryCollapseStore } = arg0);
  if (true !== CategoryCollapseStore.isCollapsed(category.record.id)) {
    items = [];
  } else {
    const channelRecords = category.getChannelRecords();
    items = channelRecords.filter((id) => {
      if (PermissionStore.can(Permissions.VIEW_CHANNEL, id)) {
        let items = require[id.id];
        if (items == null) {
          items = [];
        }
        return id.id !== CategoryCollapseStore && id.id !== dependencyMap && items.length > 0;
      } else {
        return false;
      }
    });
  }
  return items.length > 0;
}
