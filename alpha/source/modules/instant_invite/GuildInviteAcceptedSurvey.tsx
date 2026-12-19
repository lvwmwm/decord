// Module ID: 15377
// Function ID: 15378
// Name: GuildInviteAcceptedSurvey
// Dependencies: [5, 5212, 1391, 1071, 1409, 8076, 6702, 5666, 5679, 2]
// Exports: fireGuildInviteAcceptedSurvey

// Module 15377 (GuildInviteAcceptedSurvey)
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

let c6;

let obj = function _fireGuildInviteAcceptedSurvey() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let c0;
    let c1;
    let c2;
    let c3;
    let closure_2;
    let obj2;
    let closure_0 = arg0;
    if (1 === c6) {
      if (arg0 === 1) {
        let c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        const tmp70 = c0;
        if (!tmp70) {
          if (null != c1) {
            if (null != c2) {
              if (true === tmp.new_member) {
                const flags = tmp.flags;
                c1 = flags;
                const hasFlag = closure_131_0(closure_131_1[4]).hasFlag;
                const tmp79 = closure_131_0(closure_131_1[4]);
                if (flags == null) {
                  c1 = 0;
                }
                if (!hasFlag(c1, closure_131_0(closure_131_1[5]).GuildInviteFlags.IS_GUEST_INVITE)) {
                  if (!tmp.show_verification_form) {
                    let c5 = 2;
                    const items = [, ];
                    const obj5 = closure_131_0(closure_131_1[6]);
                    items[0] = obj5.waitForGuild(c1);
                    const self = this;
                    const self2 = this;
                    const promise = new Promise((arg0) => {
                      closure_0 = arg0;
                      const timeout = setTimeout(() => closure_0(null), 60000);
                    });
                    items[1] = promise;
                    c6 = 4;
                    c7 = 1;
                    const obj7 = { value: race(items), done: false };
                    return obj7;
                  }
                }
              }
            }
          }
        }
      }
    } else if (2 === c6) {
      c5 = 0;
      const _clearTimeout4 = clearTimeout;
      clearTimeout(c4);
      throw closure_4;
    } else {
      if (3 === c6) {
        c5 = 1;
      } else {
        if (4 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            const _clearTimeout2 = clearTimeout;
            clearTimeout(c4);
            c7 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            let features = value;
            if (null != features) {
              const currentUser = closure_131_4.getCurrentUser();
              let id;
              if (currentUser != null) {
                id = currentUser.id;
              }
              if (id === c2) {
                const isPending = closure_131_3.getMember(c1, c2);
                features = features.features;
                const hasItem = features.has(closure_131_5.GUILD_ONBOARDING) || null == isPending || true === isPending.isPending;
                if (!hasItem) {
                  c6 = 5;
                  c7 = 1;
                  const obj9 = { value: obj2.fireSurveyAction(closure_131_0(closure_131_1[8]).SurveyActionTypes.GUILD_INVITE_ACCEPTED), done: false };
                  obj2 = closure_131_0(closure_131_1[7]);
                  return obj9;
                }
              }
            }
            c5 = 0;
            const _clearTimeout = clearTimeout;
            clearTimeout(c4);
            c7 = 3;
            return { value: "JSON", done: "+95" };
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          const _clearTimeout5 = clearTimeout;
          clearTimeout(c4);
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
        c5 = 1;
      }
      c5 = 0;
      const _clearTimeout3 = clearTimeout;
      clearTimeout(c4);
    }
    await "JSON";
    let closure_3 = tmp;
    ({ isMobile: c0, guildId: c1, userId: c2, invite: c3 } = closure_0);
    return "formatToPlainString";
  });
  return obj(...arguments);
};
const GuildFeatures = Constants.GuildFeatures;
const result = size.fileFinishedImporting("modules/instant_invite/GuildInviteAcceptedSurvey.tsx");

export function fireGuildInviteAcceptedSurvey() {
  return obj(...arguments);
}
