// Module ID: 12205
// Function ID: 12206
// Name: sendGameOrganizationInvite
// Dependencies: [5, 10783, 5873, 5249, 1113, 12206, 2]
// Exports: default

// Module 12205 (sendGameOrganizationInvite)
import intl4 from "intl" /* 1113 */;
import shared from "shared" /* 5249 */;
import Constants from "Constants" /* 5873 */;
import InstantInviteSendStateStore from "InstantInviteSendStateStore" /* 10783 */;
import GameOrganizationInviteSendActionCreatorsDefault from "GameOrganizationInviteSendActionCreators" /* 12206 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let AccessibilityAnnouncer, closure_6;

let obj = function _sendGameOrganizationInvite() {
  let constants;
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3, arg4) => {
    let closure_0 = arg0;
    let user = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let closure_4 = arg4;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3, arg4) => {
      let obj3;
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let combined;
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              closure_6 = tmp;
              user = closure_2;
              closure_2 = closure_3;
              setSendState(closure_0, closure_2.id, constants.SENDING);
              const AccessibilityAnnouncer3 = shared.AccessibilityAnnouncer;
              const announce2 = AccessibilityAnnouncer3.announce;
              const intl3 = intl4.intl;
              announce2(intl3.string(intl4.t.kC3ZRG));
              c7 = 1;
              const _HermesInternal = HermesInternal;
              combined = "" + closure_0 + ":" + closure_2.id;
              closure_4 = map.get(combined);
              AccessibilityAnnouncer = closure_4;
              const tmp62 = closure_2;
              if (null == closure_4) {
                c8 = 2;
                c9 = 1;
                const obj5 = GameOrganizationInviteSendActionCreatorsDefault;
                const obj6 = { value: obj5.createInvite(user.applicationId, user.gameOrganizationId, tmp62.id, closure_4), done: false };
                return obj6;
              }
            }
          } else {
            if (1 === c8) {
              c7 = 0;
              closure_134_4(closure_0, user.id, closure_134_5.ERROR);
              const AccessibilityAnnouncer2 = closure_134_0(closure_134_2[3]).AccessibilityAnnouncer;
              AccessibilityAnnouncer = AccessibilityAnnouncer2.announce;
              const intl = closure_134_0(closure_134_2[4]).intl;
              const result = AccessibilityAnnouncer(intl.string(closure_134_0(closure_134_2[4]).t.fEptJP));
              closure_2();
            } else if (2 === c8) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                c9 = 3;
                return { value, done: true };
              } else {
                closure_4 = value;
                const result1 = closure_134_6.set(combined, closure_4);
              }
            } else if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              return { value, done: true };
            } else {
              closure_134_6.delete(combined);
              closure_134_4(closure_0, user.id, closure_134_5.SENT);
              AccessibilityAnnouncer = closure_134_0(closure_134_2[3]).AccessibilityAnnouncer;
              const announce = AccessibilityAnnouncer.announce;
              const intl2 = closure_134_0(closure_134_2[4]).intl;
              announce(intl2.string(closure_134_0(closure_134_2[4]).t.PuLLzP));
              c7 = 0;
            }
            c9 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
          AccessibilityAnnouncer = closure_4;
          c8 = 3;
          c9 = 1;
          const obj8 = { value: obj3.sendInvite(user.id, closure_4), done: false };
          obj3 = closure_134_1(closure_134_2[5]);
          return obj8;
        } catch (tmp36) {
          if (0 === c7) {
            c9 = 3;
            throw tmp36;
          } else {
            c8 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const setSendState = InstantInviteSendStateStore.setSendState;
const InviteSendStates = Constants.InviteSendStates;
const map = new Map();
let result = size.fileFinishedImporting("modules/game_organization_invites/sendGameOrganizationInvite.tsx");

export default function sendGameOrganizationInvite() {
  return obj(...arguments);
};
