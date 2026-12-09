// Module ID: 5876
// Function ID: 5877
// Name: shouldShowAdminRestrictedServerGate
// Dependencies: [5039, 5053, 5118, 5853, 1071, 5877, 5854, 2]
// Exports: getAdminRestrictedServerGateAgeGroup, isAdminRestrictedServerGateChannel, shouldReplaceAgeGateModalWithAdminRestrictedServerGate, shouldShowAdminRestrictedServerGate

// Module 5876 (shouldShowAdminRestrictedServerGate)
import Constants from "Constants" /* 1071 */;
import ChannelRecord from "ChannelRecord" /* 5039 */;
import GuildRecord from "GuildRecord" /* 5053 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5853 */;
import AgeGroup from "AgeGroup" /* 5877 */;
import PermissionStore from "PermissionStore" /* 5118 */;
import size from "module_2" /* 2 */;

let tmp;
const AgeNoticeExperiment = tmp(5854);
const isGuildTextChannelType = ChannelRecord.isGuildTextChannelType;
let closure_3 = GuildRecord.isGuildAgeRestrictedByDiscord;
let closure_5 = AgeNoticeConstants.AGE_NOTICE_ADMIN_RESTRICTED_SERVER_LOCATION;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/shouldShowAdminRestrictedServerGate.tsx");

export function getAdminRestrictedServerGateAgeGroup(ageGroup) {
  let guild;
  let isAdmin;
  ageGroup = ageGroup.ageGroup;
  ({ guild, isAdmin } = ageGroup);
  let tmp3 = null;
  if (ageGroup !== AgeGroup.AgeGroup.ADULT) {
    tmp3 = null;
    if (isAdmin) {
      tmp3 = null;
      if (closure_3(guild)) {
        tmp3 = null;
        const tmpResult = AgeNoticeExperiment;
        if (tmpResult.isAgeNoticeEnabled(closure_5)) {
          tmp3 = ageGroup;
        }
      }
    }
  }
  return tmp3;
}
export function shouldShowAdminRestrictedServerGate(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = AgeGroup;
    const ageGroup = obj.getAgeGroup();
    let tmp8 = null;
    const canResult = PermissionStore.can(Permissions.MANAGE_GUILD, arg0);
    const tmp2 = require;
    if (ageGroup !== AgeGroup.AgeGroup.ADULT) {
      tmp8 = null;
      if (canResult) {
        tmp8 = null;
        if (closure_3(arg0)) {
          tmp8 = null;
          const tmp2Result = tmp2(5854);
          if (tmp2Result.isAgeNoticeEnabled(closure_5)) {
            tmp8 = ageGroup;
          }
        }
      }
    }
    tmp = null != tmp8;
  }
  return tmp;
}
export function isAdminRestrictedServerGateChannel(channel) {
  const tmp = null != channel && isGuildTextChannelType(channel.type);
  return tmp;
}
export function shouldReplaceAgeGateModalWithAdminRestrictedServerGate(guild, channel) {
  let tmp = null != guild && null != channel && channel.guild_id === guild.id;
  if (tmp) {
    let tmp4 = null != channel && isGuildTextChannelType(channel.type);
    const tmp2 = null != channel && isGuildTextChannelType(channel.type);
    if (tmp4) {
      let tmp5 = null != guild;
      if (tmp5) {
        const obj = AgeGroup;
        const ageGroup = obj.getAgeGroup();
        let tmp12 = null;
        const canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
        const tmp6 = require;
        if (ageGroup !== AgeGroup.AgeGroup.ADULT) {
          tmp12 = null;
          if (canResult) {
            tmp12 = null;
            if (closure_3(guild)) {
              tmp12 = null;
              const tmp6Result = tmp6(5854);
              if (tmp6Result.isAgeNoticeEnabled(closure_5)) {
                tmp12 = ageGroup;
              }
            }
          }
        }
        tmp5 = null != tmp12;
      }
      tmp4 = tmp5;
    }
    tmp = tmp4;
  }
  return tmp;
}
