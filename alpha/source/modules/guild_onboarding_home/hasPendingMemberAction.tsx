// Module ID: 8257
// Function ID: 8258
// Name: hasPendingMemberAction
// Dependencies: [5067, 5130, 5089, 7733, 8258, 1071, 5136, 7736, 1407, 2]
// Exports: hasPendingMemberAction

// Module 8257 (hasPendingMemberAction)
import Constants from "Constants" /* 1071 */;
import FlagUtilsAll from "FlagUtils" /* 1407 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5136 */;
import guildHasOnboardingHomeDefault from "guildHasOnboardingHome" /* 7736 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import GuildMemberStore from "GuildMemberStore" /* 5130 */;
import GuildStore from "GuildStore" /* 5089 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7733 */;
import GuildOnboardingMemberActionStore from "GuildOnboardingMemberActionStore" /* 8258 */;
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
