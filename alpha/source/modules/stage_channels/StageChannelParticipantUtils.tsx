// Module ID: 14594
// Function ID: 14595
// Name: StageChannelParticipantUtils
// Dependencies: [1088, 5527, 1114, 2]
// Exports: participantMemberInfo

// Module 14594 (StageChannelParticipantUtils)
import DurationsDefault from "Durations" /* 1088 */;
import intl6 from "intl" /* 1114 */;
import UserUtils from "UserUtils" /* 5527 */;
import size from "module_2" /* 2 */;

const DAY = DurationsDefault.Millis.DAY;
const result = size.fileFinishedImporting("modules/stage_channels/StageChannelParticipantUtils.tsx");

export function participantMemberInfo(participant) {
  const obj = UserUtils;
  if (obj.isNewUser(participant.user)) {
    const intl5 = tmp(1114).intl;
    return intl5.string(intl6.t.VaCdhQ);
  } else {
    let stringResult;
    const member = participant.member;
    let joinedAt;
    if (member != null) {
      joinedAt = member.joinedAt;
    }
    if (null == joinedAt) {
      const intl4 = tmp(1114).intl;
      stringResult = intl4.string(tmp(1114).t.CQmzib);
    } else {
      if (null != participant.member) {
        if (participant.member.roles.length > 0) {
          const role = participant.role;
          let name;
          if (role != null) {
            name = role.name;
          }
          if (name == null) {
            const intl3 = tmp(1114).intl;
            name = intl3.string(tmp(1114).t["97/NdO"]);
          }
          stringResult = name;
        }
      }
      const _Date = Date;
      const self = this;
      const self2 = this;
      const _Date2 = Date;
      const date = new Date();
      const time = date.getTime();
      if (time - Date.parse(joinedAt) < DAY) {
        const intl2 = tmp(1114).intl;
        stringResult = intl2.string(tmp(1114).t.IKE48n);
      } else {
        const intl = tmp(1114).intl;
        stringResult = intl.string(tmp(1114).t.u0gUWt);
      }
    }
    return stringResult;
  }
}
