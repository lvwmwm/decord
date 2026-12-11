// Module ID: 12206
// Function ID: 12207
// Name: GameOrganizationInviteSendActionCreators
// Dependencies: [5, 1071, 5247, 5914, 1266, 5103, 5916, 8012, 6063, 12207, 2]

// Module 12206 (GameOrganizationInviteSendActionCreators)
import Constants from "Constants" /* 1071 */;
import MessageConstants from "MessageConstants" /* 5247 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c2, c4, c5;

const Endpoints = Constants.Endpoints;
const MessageSendLocation = MessageConstants.MessageSendLocation;
let obj = {
  createInvite(arg0, arg1, arg2, arg3) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    ({ source: _asyncToGenerator, linkedGuildId: Endpoints } = arg3);
    return (async function(arg0, value) {
      let obj4;
      let obj5;
      let target_user_id;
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
          return { value: "IconComponent", done: "IconComponent" };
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
              const request = { url: c4.GAME_ORGANIZATION_INVITES(application_id, tmp), body: obj4, rejectWithError: true, trackedActionData: obj5 };
              const post = tmp(target_user_id[3]).post;
              const tmp22 = tmp(target_user_id[3]);
              obj4 = { target_user_id };
              obj5 = {
                event: application_id(target_user_id[4]).NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
                properties(ok) {
                          let expires_at;
                          let max_uses;
                          let code;
                          const exact = application_id(target_user_id[5]).exact;
                          application_id(target_user_id[5]);
                          if (ok.ok) {
                            code = ok.body.code;
                          }
                          const obj = { invite_code: code, target_user_id, source, max_uses, expires_at, application_id, game_organization_id, linked_guild_id };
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
            const tmp12 = new tmp(target_user_id[6])(application_id);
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
    return (async (arg0, value) => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp4;
              closure_0 = undefined;
              const obj4 = closure_1(c2[7]);
              c2 = 1;
              c3 = 1;
              const obj5 = { value: obj4.getOrEnsurePrivateChannel(closure_0), done: false };
              return obj5;
            }
          } else if (1 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_0 = value;
              const tmp16 = closure_1(c2[8]);
              const obj7 = { content: closure_1(c2[9])(closure_129_1), tts: false, invalidEmojis: [], validNonShortcutEmojis: [] };
              const sendMessage = tmp16.sendMessage;
              const obj8 = { location: constants.GAME_ORGANIZATION_INVITE };
              c2 = 2;
              c3 = 1;
              const obj9 = { value: sendMessage(closure_0, obj7, false, obj8), done: false };
              return obj9;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp8) {
          c3 = 3;
          throw tmp8;
        }
      }
    })();
  }
};
const result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteSendActionCreators.tsx");

export default obj;
