// Module ID: 8235
// Function ID: 8236
// Name: hasPendingMemberAction
// Dependencies: [5038, 5101, 5060, 7711, 8236, 1071, 5107, 7714, 1407, 2]
// Exports: hasPendingMemberAction

// Module 8235 (hasPendingMemberAction)
import Constants from "Constants" /* 1071 */;
import FlagUtilsAll from "FlagUtils" /* 1407 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5107 */;
import guildHasOnboardingHomeDefault from "guildHasOnboardingHome" /* 7714 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import GuildMemberStore from "GuildMemberStore" /* 5101 */;
import GuildStore from "GuildStore" /* 5060 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7711 */;
import GuildOnboardingMemberActionStore from "GuildOnboardingMemberActionStore" /* 8236 */;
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
