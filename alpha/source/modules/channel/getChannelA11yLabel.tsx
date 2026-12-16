// Module ID: 9339
// Function ID: 9340
// Name: getChannelA11yLabel
// Dependencies: [5252, 1390, 1071, 1114, 5927, 6857, 5365, 8781, 2]
// Exports: default, getChannelA11yHint, getStatusLabel

// Module 9339 (getChannelA11yLabel)
import intl20 from "intl" /* 1114 */;
import UserUtils from "UserUtils" /* 5365 */;
import useChannelName from "useChannelName" /* 5927 */;
import isRoleRequiredDefault from "isRoleRequired" /* 6857 */;
import utils from "utils" /* 8781 */;
import RelationshipStore from "RelationshipStore" /* 5252 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let nick;

let hasOwnProperty;
let metroRequire;
({ ChannelTypes: hasOwnProperty, StatusTypes: metroRequire } = Constants);
const result = size.fileFinishedImporting("modules/channel/getChannelA11yLabel.tsx");

export default function getChannelA11yLabel(unread) {
  let activityNames;
  let channel;
  let channelName;
  let embeddedActivitiesCount;
  let ignored;
  let isIncomingCall;
  let isSubscriptionGated;
  let items4;
  let joined;
  let needSubscriptionToAccess;
  let obj9;
  let s0JADj;
  let stringResult1;
  let tmp13;
  let tmp21Result;
  let voiceChannelStartTime;
  let voiceStates;
  ({ channel, channelName } = unread);
  if (channelName === undefined) {
    const tmp = require;
    let obj = useChannelName;
    channelName = obj.computeChannelName(channel, UserStore, RelationshipStore);
  }
  let flag = unread.unread;
  if (flag === undefined) {
    flag = false;
  }
  let num = unread.mentionCount;
  if (num === undefined) {
    num = 0;
  }
  ({ voiceStates, embeddedActivitiesCount, activityNames, isIncomingCall, isSubscriptionGated, needSubscriptionToAccess } = unread);
  if (isIncomingCall === undefined) {
    isIncomingCall = false;
  }
  let flag2 = unread.isOngoingCall;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ voiceChannelStartTime, ignored } = unread);
  if (ignored === undefined) {
    ignored = false;
  }
  let flag3 = unread.blocked;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let stringResult;
  if (isRoleRequiredDefault(channel)) {
    const intl = intl20.intl;
    stringResult = intl.string(intl20.t["4qvAtn"]);
  }
  if (flag3) {
    const intl3 = intl20.intl;
    stringResult1 = intl3.string(intl20.t.dByf4y);
  } else if (ignored) {
    const intl2 = intl20.intl;
    stringResult1 = intl2.string(intl20.t.mMCUM9);
  }
  const type = channel.type;
  if (hasOwnProperty.DM === type) {
    let fYqXVY;
    let tmp49;
    if (num > 0) {
      fYqXVY = intl20.t.TO8LYt;
      tmp49 = require;
    } else {
      const t8 = intl20.t;
      if (flag) {
        fYqXVY = t8.F2MZsu;
        tmp49 = tmp48;
      } else {
        fYqXVY = t8.fYqXVY;
        tmp49 = tmp48;
      }
    }
    tmp13 = tmp49;
    s0JADj = fYqXVY;
  } else if (hasOwnProperty.GROUP_DM === type) {
    let lts3Ld;
    let tmp45;
    let tmp46;
    if (num > 0) {
      lts3Ld = intl20.t.Lo0dCa;
      tmp45 = require;
      tmp46 = require;
    } else {
      const t7 = intl20.t;
      if (flag) {
        lts3Ld = t7["fxxUo/"];
        tmp45 = tmp44;
        tmp46 = tmp44;
      } else {
        lts3Ld = t7.lts3Ld;
        tmp45 = tmp44;
        tmp46 = tmp44;
      }
    }
    const intl10 = tmp46(1114).intl;
    const obj2 = { channelName, mentionCount: num };
    const items = [intl10.formatToPlainString(lts3Ld, obj2), ];
    const intl11 = tmp46(1114).intl;
    const obj3 = { members: channel.recipients.length + 1 };
    items[1] = intl11.formatToPlainString(tmp46(1114).t.CxSA5N, obj3);
    joined = items.join(", ");
    tmp13 = tmp45;
  } else if (hasOwnProperty.GUILD_STORE === type) {
    s0JADj = intl20.t.Bo4msg;
    tmp13 = require;
  } else if (hasOwnProperty.GUILD_DIRECTORY === type) {
    s0JADj = intl20.t["92EAF2"];
    tmp13 = require;
  } else if (hasOwnProperty.GUILD_ANNOUNCEMENT === type) {
    let WJ3MPt;
    let tmp40;
    if (num > 0) {
      WJ3MPt = intl20.t.sDKIpm;
      tmp40 = require;
    } else {
      const t6 = intl20.t;
      if (flag) {
        WJ3MPt = t6.VM7z8f;
        tmp40 = tmp39;
      } else {
        WJ3MPt = t6.WJ3MPt;
        tmp40 = tmp39;
      }
    }
    tmp13 = tmp40;
    s0JADj = WJ3MPt;
  } else if (hasOwnProperty.GUILD_APP === type) {
    let F98YPC;
    let tmp37;
    if (num > 0) {
      F98YPC = intl20.t.BILI3J;
      tmp37 = require;
    } else {
      const t5 = intl20.t;
      if (flag) {
        F98YPC = t5["xzhzM/"];
        tmp37 = tmp36;
      } else {
        F98YPC = t5.F98YPC;
        tmp37 = tmp36;
      }
    }
    tmp13 = tmp37;
    s0JADj = F98YPC;
  } else if (hasOwnProperty.GUILD_FORUM === type) {
    let Ajnhpa;
    let tmp34;
    if (num > 0) {
      Ajnhpa = intl20.t.rSsuUF;
      tmp34 = require;
    } else {
      const t4 = intl20.t;
      if (flag) {
        Ajnhpa = t4["dr/Oik"];
        tmp34 = tmp33;
      } else {
        Ajnhpa = t4.Ajnhpa;
        tmp34 = tmp33;
      }
    }
    tmp13 = tmp34;
    s0JADj = Ajnhpa;
  } else if (hasOwnProperty.GUILD_MEDIA === type) {
    let KuUltE;
    let tmp31;
    if (num > 0) {
      KuUltE = intl20.t.KqEUsJ;
      tmp31 = require;
    } else {
      const t3 = intl20.t;
      if (flag) {
        KuUltE = t3["37AyNG"];
        tmp31 = tmp30;
      } else {
        KuUltE = t3.KuUltE;
        tmp31 = tmp30;
      }
    }
    tmp13 = tmp31;
    s0JADj = KuUltE;
  } else if (hasOwnProperty.GUILD_VOICE === type) {
    const intl4 = intl20.intl;
    const obj4 = { channelName };
    const items1 = [intl4.formatToPlainString(intl20.t.bkpadO, obj4)];
    if (num > 0) {
      const push = items1.push;
      const intl5 = tmp21(1114).intl;
      const obj5 = { mentionCount: num };
      push(intl5.formatToPlainString(intl20.t["3l1GOx"], obj5));
    }
    if (flag) {
      const push2 = items1.push;
      const intl6 = tmp21(1114).intl;
      push2(intl6.string(intl20.t.x5zAGZ));
    }
    const userLimit = channel.userLimit;
    if (null != voiceStates) {
      if (voiceStates.length > 0) {
        const diff = voiceStates.length - 3;
        const substr = voiceStates.slice(0, 3);
        const mapped = substr.map((nick) => {
          nick = nick.nick;
          if (nick == null) {
            const obj = UserUtils;
            nick = obj.getName(tmp);
          }
          return nick;
        });
        items1.push(mapped.join(", "));
        if (0 < diff) {
          const push3 = items1.push;
          const intl7 = tmp21(1114).intl;
          const obj6 = { overflow: diff };
          push3(intl7.formatToPlainString(intl20.t.sfgpgr, obj6));
        }
        const tmp26 = null != userLimit && userLimit > 0;
        if (tmp26) {
          const push4 = items1.push;
          const intl8 = tmp21(1114).intl;
          const obj7 = { userCount: voiceStates.length, limit: userLimit };
          push4(intl8.formatToPlainString(intl20.t["6qgTOF"], obj7));
        }
      }
    }
    if (null != voiceChannelStartTime) {
      const push11 = items1.push;
      const intl19 = tmp21(1114).intl;
      const formatToPlainString2 = intl19.formatToPlainString;
      const obj8 = { duration: tmp21Result.formatActiveA11yTimestamp(obj9, Date.now()) };
      const JQtsGh = tmp21(1114).t.JQtsGh;
      const _Date = Date;
      obj9 = { start: voiceChannelStartTime };
      tmp21Result = utils;
      push11(formatToPlainString2(JQtsGh, obj8));
    }
    const tmp28 = null != activityNames && activityNames.length > 0;
    if (tmp28) {
      const push5 = items1.push;
      const intl9 = tmp21(1114).intl;
      const formatToPlainString = intl9.formatToPlainString;
      const obj10 = { activeActivities: activityNames.join(", ") };
      const LmYuHT = tmp21(1114).t.LmYuHT;
      push5(formatToPlainString(LmYuHT, obj10));
    }
    joined = items1.join(", ");
    tmp13 = tmp21;
  } else if (hasOwnProperty.GUILD_STAGE_VOICE === type) {
    s0JADj = intl20.t.TPPk2T;
    tmp13 = require;
  } else {
    let prop;
    let tmp18;
    if (hasOwnProperty.ANNOUNCEMENT_THREAD !== type) {
      if (hasOwnProperty.PUBLIC_THREAD !== type) {
        if (hasOwnProperty.PRIVATE_THREAD !== type) {
          if (hasOwnProperty.MEDIA_THREAD !== type) {
            if (hasOwnProperty.GUILD_TEXT !== type) {
              if (hasOwnProperty.GUILD_CATEGORY !== type) {
                if (hasOwnProperty.GUILD_SPACE !== type) {
                  const UNKNOWN = tmp11.UNKNOWN;
                }
              }
            }
            if (num > 0) {
              s0JADj = intl20.t.g8ONM0;
              tmp13 = require;
            } else {
              const t = intl20.t;
              if (flag) {
                s0JADj = t.smf1CZ;
                tmp13 = tmp12;
              } else {
                s0JADj = t.s0JADj;
                tmp13 = tmp12;
              }
            }
          }
        }
      }
    }
    if (num > 0) {
      prop = intl20.t["ZL7+I6"];
      tmp18 = require;
    } else {
      const t2 = intl20.t;
      if (flag) {
        prop = t2.YlVvmc;
        tmp18 = tmp16;
      } else {
        prop = t2["0nZpiF"];
        tmp18 = tmp16;
      }
    }
    tmp13 = tmp18;
    s0JADj = prop;
  }
  if (null != joined) {
    const items2 = [joined];
    items4 = items2;
  } else if (null != s0JADj) {
    const intl12 = tmp13(1114).intl;
    const obj11 = { channelName, mentionCount: num };
    const items3 = [intl12.formatToPlainString(s0JADj, obj11)];
    items4 = items3;
  } else {
    items4 = [];
  }
  if (null != stringResult1) {
    items4.unshift(stringResult1);
  }
  if (isIncomingCall) {
    const push7 = items4.push;
    const intl14 = tmp13(1114).intl;
    push7(intl14.string(tmp13(1114).t["fk1/bX"]));
  } else if (flag2) {
    const push6 = items4.push;
    const intl13 = tmp13(1114).intl;
    push6(intl13.string(tmp13(1114).t["NGg/fm"]));
  }
  const tmp54 = null != embeddedActivitiesCount && embeddedActivitiesCount > 0;
  if (tmp54) {
    const push8 = items4.push;
    const intl15 = tmp13(1114).intl;
    const obj12 = { activitiesCount: embeddedActivitiesCount };
    push8(intl15.formatToPlainString(tmp13(1114).t.O6PLYd, obj12));
  }
  if (channel.isNSFW()) {
    const push9 = items4.push;
    const intl16 = tmp13(1114).intl;
    push9(intl16.string(tmp13(1114).t.jVv7YM));
  }
  if (channel.isSpoilerChannel()) {
    const push10 = items4.push;
    const intl17 = tmp13(1114).intl;
    push10(intl17.string(tmp13(1114).t["+Pu3G1"]));
  }
  let tmp58;
  if (isSubscriptionGated) {
    let stringResult2;
    const intl18 = tmp13(1114).intl;
    const string = intl18.string;
    const t9 = tmp13(1114).t;
    if (needSubscriptionToAccess) {
      stringResult2 = string(t9["oj+HOs"]);
    } else {
      stringResult2 = string(t9.xI3TQQ);
    }
    tmp58 = stringResult2;
  }
  if (null != tmp58) {
    items4.push(tmp58);
  }
  if (null != stringResult) {
    items4.push(stringResult);
  }
  return items4.join(", ");
};
export function getStatusLabel(status) {
  if (metroRequire.ONLINE === status) {
    const obj5 = UserUtils;
    return obj5.humanizeStatus(metroRequire.ONLINE);
  } else if (metroRequire.IDLE === status) {
    const obj4 = UserUtils;
    return obj4.humanizeStatus(metroRequire.IDLE);
  } else if (metroRequire.DND === status) {
    const obj3 = UserUtils;
    return obj3.humanizeStatus(metroRequire.DND);
  } else if (metroRequire.INVISIBLE === status) {
    const obj2 = UserUtils;
    return obj2.humanizeStatus(metroRequire.INVISIBLE);
  } else if (metroRequire.OFFLINE === status) {
    const obj = UserUtils;
    return obj.humanizeStatus(metroRequire.OFFLINE);
  } else {
    return "";
  }
}
export function getChannelA11yHint(userStatus) {
  let channel;
  let muted;
  userStatus = userStatus.userStatus;
  const items = [];
  ({ channel, muted } = userStatus);
  if (userStatus.isFavorite) {
    const push = items.push;
    const intl = intl20.intl;
    push(intl.string(intl20.t.cCPjSK));
  }
  if (true === muted) {
    const push2 = items.push;
    const intl2 = intl20.intl;
    push2(intl2.string(intl20.t.C4zCMb));
    return items.join(", ");
  } else {
    if (channel.type === hasOwnProperty.DM) {
      if (null != userStatus) {
        let str;
        if (metroRequire.ONLINE === userStatus) {
          const obj4 = UserUtils;
          str = obj4.humanizeStatus(tmp19.ONLINE);
        } else if (metroRequire.IDLE === userStatus) {
          const obj3 = UserUtils;
          str = obj3.humanizeStatus(tmp19.IDLE);
        } else if (metroRequire.DND === userStatus) {
          const obj2 = UserUtils;
          str = obj2.humanizeStatus(tmp19.DND);
        } else if (metroRequire.INVISIBLE === userStatus) {
          const obj = UserUtils;
          str = obj.humanizeStatus(tmp19.INVISIBLE);
        } else {
          str = "";
          if (metroRequire.OFFLINE === userStatus) {
            const obj5 = UserUtils;
            str = obj5.humanizeStatus(tmp19.OFFLINE);
          }
        }
        if ("" !== str) {
          items.push(str);
        }
      }
    }
    let joined;
    if (items.length > 0) {
      joined = items.join(", ");
    }
    return joined;
  }
}
