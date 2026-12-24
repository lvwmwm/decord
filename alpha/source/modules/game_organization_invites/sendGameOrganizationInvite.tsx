// Module ID: 12689
// Function ID: 12690
// Name: sendGameOrganizationInvite
// Dependencies: [5, 10990, 1071, 6037, 5405, 1114, 12690, 1259, 12691, 2]
// Exports: default

// Module 12689 (sendGameOrganizationInvite)
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1114 */;
import shared from "shared" /* 5405 */;
import Constants2 from "Constants" /* 6037 */;
import InstantInviteSendStateStore from "InstantInviteSendStateStore" /* 10990 */;
import GameOrganizationInviteSendActionCreatorsDefault from "GameOrganizationInviteSendActionCreators" /* 12690 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let AccessibilityAnnouncer, invite_code, is_retry;

let obj = function _sendGameOrganizationInvite() {
  let constants;
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3, arg4) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const user = arg2;
    let closure_3 = arg3;
    let closure_4 = arg4;
    let c9 = 0;
    let c10 = 0;
    let c8 = 0;
    return (async (arg0, value, arg2, arg3, arg4) => {
      let obj7;
      if (c10 === 2) {
        c10 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let obj12;
          let combined;
          c10 = 2;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              obj12 = undefined;
              setSendState(closure_0, user.id, constants.SENDING);
              const AccessibilityAnnouncer3 = shared.AccessibilityAnnouncer;
              const announce2 = AccessibilityAnnouncer3.announce;
              const intl3 = intl4.intl;
              announce2(intl3.string(intl4.t.kC3ZRG));
              c8 = 1;
              const _HermesInternal = HermesInternal;
              combined = "" + closure_0 + ":" + user.id;
              invite_code = map.get(combined);
              is_retry = null != invite_code;
              AccessibilityAnnouncer = invite_code;
              const tmp103 = user;
              if (null == invite_code) {
                c9 = 2;
                c10 = 1;
                const obj9 = GameOrganizationInviteSendActionCreatorsDefault;
                const obj4 = { value: obj9.createInvite(closure_1.applicationId, closure_1.gameOrganizationId, tmp103.id, closure_4), done: false };
                return obj4;
              }
            }
          } else {
            if (1 === c9) {
              c8 = 0;
              closure_134_4(closure_0, user.id, closure_134_6.ERROR);
              const AccessibilityAnnouncer2 = closure_134_0(closure_134_2[4]).AccessibilityAnnouncer;
              AccessibilityAnnouncer = AccessibilityAnnouncer2.announce;
              const intl = closure_134_0(closure_134_2[5]).intl;
              const result = AccessibilityAnnouncer(intl.string(closure_134_0(closure_134_2[5]).t.fEptJP));
              closure_3();
            } else if (2 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                c10 = 3;
                return { value, done: true };
              } else {
                invite_code = value;
                const result1 = closure_134_7.set(combined, invite_code);
              }
            } else if (3 === c9) {
              let obj10;
              c8 = 1;
              let closure_9 = is_retry;
              AccessibilityAnnouncer = closure_134_5.GAME_ORGANIZATION_INVITE_SEND;
              const obj6 = { success: false };
              const track = closure_134_1(closure_134_2[7]).track;
              closure_134_1(closure_134_2[7]);
              const merged = Object.assign(obj12);
              if (closure_9 instanceof closure_134_1(closure_134_2[8])) {
                obj10 = { failure_step: closure_9.step, status_code: closure_9.statusCode, error_code: closure_9.errorCode };
                const obj8 = { failure_step: closure_9.step, status_code: closure_9.statusCode, error_code: closure_9.errorCode };
              } else {
                obj10 = {};
              }
              const merged1 = Object.assign(obj10);
              track(AccessibilityAnnouncer, obj6);
              throw closure_9;
            } else if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 0;
              c10 = 3;
              return { value, done: true };
            } else {
              const obj11 = { success: true };
              const track2 = closure_134_1(closure_134_2[7]).track;
              const GAME_ORGANIZATION_INVITE_SEND = closure_134_5.GAME_ORGANIZATION_INVITE_SEND;
              closure_134_1(closure_134_2[7]);
              const merged2 = Object.assign(obj12);
              track2(GAME_ORGANIZATION_INVITE_SEND, obj11);
              closure_134_7.delete(combined);
              closure_134_4(closure_0, user.id, closure_134_6.SENT);
              AccessibilityAnnouncer = closure_134_0(closure_134_2[4]).AccessibilityAnnouncer;
              const announce = AccessibilityAnnouncer.announce;
              const intl2 = closure_134_0(closure_134_2[5]).intl;
              announce(intl2.string(closure_134_0(closure_134_2[5]).t.PuLLzP));
              c8 = 0;
            }
            c10 = 3;
            return { value: "JSON", done: null };
          }
          obj12 = { invite_code, target_user_id: user.id, source: closure_4.source, application_id: closure_1.applicationId, game_organization_id: closure_1.gameOrganizationId, linked_guild_id: closure_4.linkedGuildId, is_retry };
          c8 = 2;
          AccessibilityAnnouncer = invite_code;
          c9 = 4;
          c10 = 1;
          const obj13 = { value: obj7.sendInvite(user.id, invite_code), done: false };
          obj7 = closure_134_1(closure_134_2[6]);
          return obj13;
        } catch (tmp68) {
          is_retry = tmp68;
          if (0 === c8) {
            c10 = 3;
            throw tmp68;
          } else if (1 === tmp70) {
            c9 = 1;
          } else {
            c9 = 3;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const setSendState = InstantInviteSendStateStore.setSendState;
const AnalyticEvents = Constants.AnalyticEvents;
const InviteSendStates = Constants2.InviteSendStates;
const map = new Map();
let result = size.fileFinishedImporting("modules/game_organization_invites/sendGameOrganizationInvite.tsx");

export default function sendGameOrganizationInvite() {
  return obj(...arguments);
};
