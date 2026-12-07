// Module ID: 8228
// Function ID: 8229
// Name: hasPendingMemberAction
// Dependencies: [5035, 5098, 5057, 7707, 8229, 1071, 5104, 7710, 1407, 2]
// Exports: hasPendingMemberAction

// Module 8228 (hasPendingMemberAction)
import Constants from "Constants" /* 1071 */;
import FlagUtilsAll from "FlagUtils" /* 1407 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5104 */;
import guildHasOnboardingHomeDefault from "guildHasOnboardingHome" /* 7710 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import GuildMemberStore from "GuildMemberStore" /* 5098 */;
import GuildStore from "GuildStore" /* 5057 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7707 */;
import GuildOnboardingMemberActionStore from "GuildOnboardingMemberActionStore" /* 8229 */;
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
