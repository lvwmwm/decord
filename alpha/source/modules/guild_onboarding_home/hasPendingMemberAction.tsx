// Module ID: 8395
// Function ID: 8396
// Name: hasPendingMemberAction
// Dependencies: [5179, 5240, 5191, 7863, 8396, 1071, 5246, 7866, 1409, 2]
// Exports: hasPendingMemberAction

// Module 8395 (hasPendingMemberAction)
import Constants from "Constants" /* 1071 */;
import FlagUtilsAll from "FlagUtils" /* 1409 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5246 */;
import guildHasOnboardingHomeDefault from "guildHasOnboardingHome" /* 7866 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import GuildMemberStore from "GuildMemberStore" /* 5240 */;
import GuildStore from "GuildStore" /* 5191 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7863 */;
import GuildOnboardingMemberActionStore from "GuildOnboardingMemberActionStore" /* 8396 */;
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
