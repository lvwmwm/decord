// Module ID: 8192
// Function ID: 8193
// Name: hasPendingMemberAction
// Dependencies: [5003, 5066, 5025, 7668, 8193, 1071, 5072, 7671, 1406, 2]
// Exports: hasPendingMemberAction

// Module 8192 (hasPendingMemberAction)
import Constants from "Constants" /* 1071 */;
import FlagUtilsAll from "FlagUtils" /* 1406 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5072 */;
import guildHasOnboardingHomeDefault from "guildHasOnboardingHome" /* 7671 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import GuildMemberStore from "GuildMemberStore" /* 5066 */;
import GuildStore from "GuildStore" /* 5025 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7668 */;
import GuildOnboardingMemberActionStore from "GuildOnboardingMemberActionStore" /* 8193 */;
import size from "module_2" /* 2 */;

const GuildFeatures = Constants.GuildFeatures;
const GuildMemberFlags = GuildMemberConstants.GuildMemberFlags;
const result = size.fileFinishedImporting("modules/guild_onboarding_home/hasPendingMemberAction.tsx");

export function hasPendingMemberAction(guild_id, selectedChannelId) {
  const guild = GuildStore.getGuild(guild_id);
  const channel = ChannelStore.getChannel(selectedChannelId);
  let hasItem = null != guild && null != channel && guildHasOnboardingHomeDefault(guild);
  if (hasItem) {
    const features = guild.features;
    hasItem = features.has(GuildFeatures.GUILD_SERVER_GUIDE);
  }
  if (hasItem) {
    const hasFlag = FlagUtilsAll.hasFlag;
    FlagUtilsAll;
    const selfMember = GuildMemberStore.getSelfMember(guild.id);
    let num;
    if (selfMember != null) {
      num = selfMember.flags;
    }
    if (num == null) {
      num = 0;
    }
    hasItem = !hasFlag(num, GuildMemberFlags.COMPLETED_HOME_ACTIONS);
  }
  if (hasItem) {
    hasItem = GuildOnboardingHomeSettingsStore.hasMemberAction(guild.id, channel.id);
  }
  if (hasItem) {
    hasItem = !GuildOnboardingMemberActionStore.hasCompletedActionForChannel(guild.id, channel.id);
  }
  return hasItem;
}
