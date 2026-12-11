// Module ID: 9257
// Function ID: 9258
// Name: getChannelA11yLabel
// Dependencies: [5184, 1389, 1071, 1113, 5858, 6786, 5297, 8700, 2]
// Exports: default, getChannelA11yHint, getStatusLabel

// Module 9257 (getChannelA11yLabel)
import intl20 from "intl" /* 1113 */;
import UserUtils from "UserUtils" /* 5297 */;
import useChannelName from "useChannelName" /* 5858 */;
import isRoleRequiredDefault from "isRoleRequired" /* 6786 */;
import utils from "utils" /* 8700 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import UserStore from "UserStore" /* 1389 */;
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
    let tmp51;
    if (num > 0) {
      fYqXVY = intl20.t.TO8LYt;
      tmp51 = require;
    } else {
      const t8 = intl20.t;
      if (flag) {
        fYqXVY = t8.F2MZsu;
        tmp51 = tmp50;
      } else {
        fYqXVY = t8.fYqXVY;
        tmp51 = tmp50;
      }
    }
    tmp13 = tmp51;
    s0JADj = fYqXVY;
  } else if (hasOwnProperty.GROUP_DM === type) {
    let lts3Ld;
    let tmp47;
    let tmp48;
    if (num > 0) {
      lts3Ld = intl20.t.Lo0dCa;
      tmp47 = require;
      tmp48 = require;
    } else {
      const t7 = intl20.t;
      if (flag) {
        lts3Ld = t7["fxxUo/"];
        tmp47 = tmp46;
        tmp48 = tmp46;
      } else {
        lts3Ld = t7.lts3Ld;
        tmp47 = tmp46;
        tmp48 = tmp46;
      }
    }
    const intl11 = tmp48(1113).intl;
    const obj2 = { channelName, mentionCount: num };
    const items = [intl11.formatToPlainString(lts3Ld, obj2), ];
    const intl12 = tmp48(1113).intl;
    const obj3 = { members: channel.recipients.length + 1 };
    items[1] = intl12.formatToPlainString(tmp48(1113).t.CxSA5N, obj3);
    joined = items.join(", ");
    tmp13 = tmp47;
  } else if (hasOwnProperty.GUILD_STORE === type) {
    s0JADj = intl20.t.Bo4msg;
    tmp13 = require;
  } else if (hasOwnProperty.GUILD_DIRECTORY === type) {
    s0JADj = intl20.t["92EAF2"];
    tmp13 = require;
  } else if (hasOwnProperty.GUILD_ANNOUNCEMENT === type) {
    let WJ3MPt;
    let tmp42;
    if (num > 0) {
      WJ3MPt = intl20.t.sDKIpm;
      tmp42 = require;
    } else {
      const t6 = intl20.t;
      if (flag) {
        WJ3MPt = t6.VM7z8f;
        tmp42 = tmp41;
      } else {
        WJ3MPt = t6.WJ3MPt;
        tmp42 = tmp41;
      }
    }
    tmp13 = tmp42;
    s0JADj = WJ3MPt;
  } else if (hasOwnProperty.GUILD_APP === type) {
    let F98YPC;
    let tmp39;
    if (num > 0) {
      F98YPC = intl20.t.BILI3J;
      tmp39 = require;
    } else {
      const t5 = intl20.t;
      if (flag) {
        F98YPC = t5["xzhzM/"];
        tmp39 = tmp38;
      } else {
        F98YPC = t5.F98YPC;
        tmp39 = tmp38;
      }
    }
    tmp13 = tmp39;
    s0JADj = F98YPC;
  } else if (hasOwnProperty.GUILD_FORUM === type) {
    let Ajnhpa;
    let tmp36;
    if (num > 0) {
      Ajnhpa = intl20.t.rSsuUF;
      tmp36 = require;
    } else {
      const t4 = intl20.t;
      if (flag) {
        Ajnhpa = t4["dr/Oik"];
        tmp36 = tmp35;
      } else {
        Ajnhpa = t4.Ajnhpa;
        tmp36 = tmp35;
      }
    }
    tmp13 = tmp36;
    s0JADj = Ajnhpa;
  } else if (hasOwnProperty.GUILD_MEDIA === type) {
    let KuUltE;
    let tmp33;
    if (num > 0) {
      KuUltE = intl20.t.KqEUsJ;
      tmp33 = require;
    } else {
      const t3 = intl20.t;
      if (flag) {
        KuUltE = t3["37AyNG"];
        tmp33 = tmp32;
      } else {
        KuUltE = t3.KuUltE;
        tmp33 = tmp32;
      }
    }
    tmp13 = tmp33;
    s0JADj = KuUltE;
  } else if (hasOwnProperty.GUILD_VOICE === type) {
    const intl4 = intl20.intl;
    const obj4 = { channelName };
    const items1 = [intl4.formatToPlainString(intl20.t.bkpadO, obj4)];
    if (num > 0) {
      const push = items1.push;
      const intl5 = tmp21(1113).intl;
      const obj5 = { mentionCount: num };
      push(intl5.formatToPlainString(intl20.t["3l1GOx"], obj5));
    }
    if (flag) {
      const push2 = items1.push;
      const intl6 = tmp21(1113).intl;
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
          const intl7 = tmp21(1113).intl;
          const obj6 = { overflow: diff };
          push3(intl7.formatToPlainString(intl20.t.sfgpgr, obj6));
        }
        const tmp26 = null != userLimit && userLimit > 0;
        if (tmp26) {
          const push4 = items1.push;
          const intl8 = tmp21(1113).intl;
          const obj7 = { userCount: voiceStates.length, limit: userLimit };
          push4(intl8.formatToPlainString(intl20.t["6qgTOF"], obj7));
        }
      }
    }
    if (null != voiceChannelStartTime) {
      const push5 = items1.push;
      const intl9 = tmp21(1113).intl;
      const formatToPlainString = intl9.formatToPlainString;
      const obj8 = { duration: tmp21Result.formatActiveA11yTimestamp(obj9, Date.now()) };
      const JQtsGh = tmp21(1113).t.JQtsGh;
      const _Date = Date;
      obj9 = { start: voiceChannelStartTime };
      tmp21Result = utils;
      push5(formatToPlainString(JQtsGh, obj8));
    }
    const tmp30 = null != activityNames && activityNames.length > 0;
    if (tmp30) {
      const push6 = items1.push;
      const intl10 = tmp21(1113).intl;
      const formatToPlainString2 = intl10.formatToPlainString;
      const obj10 = { activeActivities: activityNames.join(", ") };
      const LmYuHT = tmp21(1113).t.LmYuHT;
      push6(formatToPlainString2(LmYuHT, obj10));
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
    const intl13 = tmp13(1113).intl;
    const obj11 = { channelName, mentionCount: num };
    const items3 = [intl13.formatToPlainString(s0JADj, obj11)];
    items4 = items3;
  } else {
    items4 = [];
  }
  if (null != stringResult1) {
    items4.unshift(stringResult1);
  }
  if (isIncomingCall) {
    const push8 = items4.push;
    const intl15 = tmp13(1113).intl;
    push8(intl15.string(tmp13(1113).t["fk1/bX"]));
  } else if (flag2) {
    const push7 = items4.push;
    const intl14 = tmp13(1113).intl;
    push7(intl14.string(tmp13(1113).t["NGg/fm"]));
  }
  const tmp56 = null != embeddedActivitiesCount && embeddedActivitiesCount > 0;
  if (tmp56) {
    const push9 = items4.push;
    const intl16 = tmp13(1113).intl;
    const obj12 = { activitiesCount: embeddedActivitiesCount };
    push9(intl16.formatToPlainString(tmp13(1113).t.O6PLYd, obj12));
  }
  if (channel.isNSFW()) {
    const push10 = items4.push;
    const intl17 = tmp13(1113).intl;
    push10(intl17.string(tmp13(1113).t.jVv7YM));
  }
  if (channel.isSpoilerChannel()) {
    const push11 = items4.push;
    const intl18 = tmp13(1113).intl;
    push11(intl18.string(tmp13(1113).t["+Pu3G1"]));
  }
  let tmp60;
  if (isSubscriptionGated) {
    let stringResult2;
    const intl19 = tmp13(1113).intl;
    const string = intl19.string;
    const t9 = tmp13(1113).t;
    if (needSubscriptionToAccess) {
      stringResult2 = string(t9["oj+HOs"]);
    } else {
      stringResult2 = string(t9.xI3TQQ);
    }
    tmp60 = stringResult2;
  }
  if (null != tmp60) {
    items4.push(tmp60);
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
