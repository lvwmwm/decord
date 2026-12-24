// Module ID: 12690
// Function ID: 12691
// Name: GameOrganizationInviteSendActionCreators
// Dependencies: [5, 12014, 1071, 5403, 5772, 1267, 5261, 12023, 6079, 8193, 12691, 6228, 12692, 2]

// Module 12690 (GameOrganizationInviteSendActionCreators)
import Constants from "Constants" /* 1071 */;
import MessageConstants from "MessageConstants" /* 5403 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c4, c5, constants;

let closure_4 = GameOrganizationInviteConstants.GameOrganizationInviteSendFailureSteps;
const Endpoints = Constants.Endpoints;
const MessageSendLocation = MessageConstants.MessageSendLocation;
let obj = {
  createInvite(arg0, arg1, arg2, arg3) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    ({ source: _asyncToGenerator, linkedGuildId: closure_4 } = arg3);
    return (async function(arg0, value) {
      let obj4;
      let obj5;
      let target_user_id;
      let tmp;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c3;
        try {
          let application_id;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              application_id = tmp4;
              c3 = 1;
              const request = { url: c5.GAME_ORGANIZATION_INVITES(application_id, tmp), body: obj4, rejectWithError: true, trackedActionData: obj5 };
              const post = tmp(target_user_id[4]).post;
              const tmp22 = tmp(target_user_id[4]);
              obj4 = { target_user_id };
              obj5 = {
                event: application_id(target_user_id[5]).NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
                properties(ok) {
                          let expires_at;
                          let max_uses;
                          let code;
                          const exact = application_id(target_user_id[6]).exact;
                          application_id(target_user_id[6]);
                          const tmp = target_user_id;
                          if (ok.ok) {
                            code = ok.body.code;
                          }
                          const obj = { invite_code: code, target_user_id, source, max_uses, expires_at, application_id, game_organization_id, linked_guild_id, character_mode: game_organization_id(tmp[7])(application_id) };
                          max_uses = undefined;
                          if (ok.ok) {
                            max_uses = ok.body.max_uses;
                          }
                          expires_at = undefined;
                          if (ok.ok) {
                            expires_at = ok.body.expires_at;
                          }
                          return exact(obj);
                        }
              };
              c4 = 2;
              c5 = 1;
              const obj6 = { value: post(request), done: false };
              return obj6;
            }
          } else if (1 === c4) {
            c3 = 0;
            application_id = target_user_id;
            const self = this;
            const self2 = this;
            const tmp12 = new tmp(target_user_id[8])(application_id);
            throw tmp12;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            c3 = 0;
            c5 = 3;
            let obj = { value: value.body.code, done: true };
            return obj;
          }
        } catch (tmp14) {
          target_user_id = tmp14;
          if (0 === c3) {
            c5 = 3;
            throw tmp14;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  sendInvite(arg0, arg1) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    return (async function(arg0, value) {
      let obj4;
      let tmp;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c3;
        try {
          c5 = 2;
          if (0 === constants) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = undefined;
              c3 = 1;
              constants = 3;
              c5 = 1;
              const obj5 = { value: obj4.getOrEnsurePrivateChannel(closure_0), done: false };
              obj4 = tmp(closure_2[9]);
              return obj5;
            }
          } else if (1 === constants) {
            c3 = 0;
            tmp = closure_2;
            const self3 = this;
            const self4 = this;
            const tmp23 = new tmp(closure_2[10])(constants.DM_CHANNEL, tmp);
            throw tmp23;
          } else if (2 === constants) {
            c3 = 0;
            const self = this;
            const self2 = this;
            const tmp13 = new tmp(closure_2[10])(constants.MESSAGE, closure_2);
            throw tmp13;
          } else if (3 === constants) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_0 = value;
              c3 = 2;
              const tmp38 = tmp(closure_2[11]);
              const obj7 = { content: tmp(closure_2[12])(closure_129_1), tts: false, invalidEmojis: [], validNonShortcutEmojis: [] };
              const sendMessage = tmp38.sendMessage;
              const obj8 = { location: constants2.GAME_ORGANIZATION_INVITE };
              constants = 4;
              c5 = 1;
              const obj9 = { value: sendMessage(closure_0, obj7, false, obj8), done: false };
              return obj9;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            c5 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp28) {
          closure_2 = tmp28;
          if (0 === c3) {
            c5 = 3;
            throw tmp28;
          } else if (1 === tmp30) {
            constants = 1;
          } else {
            constants = 2;
          }
        }
      }
    })();
  }
};
const result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteSendActionCreators.tsx");

export default obj;
