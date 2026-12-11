// Module ID: 14523
// Function ID: 14524
// Name: getParticipantTitle
// Dependencies: [5445, 14524, 5854, 1113, 2]
// Exports: default

// Module 14523 (getParticipantTitle)
import CallConstants from "CallConstants" /* 5445 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5854 */;
import useIsGuestOrLurker from "useIsGuestOrLurker" /* 14524 */;
import size from "module_2" /* 2 */;

const ParticipantTypes = CallConstants.ParticipantTypes;
let result = size.fileFinishedImporting("modules/video_calls/getParticipantTitle.tsx");

export default function getParticipantTitle(guild_id, type, name) {
  if (type.type === ParticipantTypes.ACTIVITY) {
    name = undefined;
    if (name != null) {
      name = name.name;
    }
    if (name == null) {
      name = null;
    }
    return name;
  } else {
    const user = type.user;
    let id;
    const isGuestOrLurkerInGuild = useIsGuestOrLurker.isGuestOrLurkerInGuild;
    guild_id = guild_id.guild_id;
    useIsGuestOrLurker;
    if (user != null) {
      id = user.id;
    }
    const result = isGuestOrLurkerInGuild(guild_id, id);
    let str = "";
    const obj = NicknameUtilsDefault;
    const name1 = obj.getName(guild_id.getGuildId(), guild_id.id, type.user);
    if (result) {
      const intl = tmp10(1113).intl;
      const _HermesInternal = HermesInternal;
      str = " " + intl.string(tmp10(1113).t["pFO/Ph"]);
    }
    return name1 + str;
  }
};
