// Module ID: 12157
// Function ID: 12158
// Name: GameOrganizationInviteActionCreators
// Dependencies: [5, 11570, 12158, 11566, 11567, 1071, 11827, 5103, 572, 1287, 5916, 5914, 1266, 2]

// Module 12157 (GameOrganizationInviteActionCreators)
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11570 */;
import GameOrganizationCharacterEligibilityStore from "GameOrganizationCharacterEligibilityStore" /* 12158 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11566 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 11827 */;
import size from "module_2" /* 2 */;

let c2, c4, c5, characters, closure_2, invite;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
({ GameOrganizationCharacterMode: metroImportDefault, GameOrganizationInviteAcceptFailureReason: metroImportAll, GameOrganizationInviteAcceptStatus: c9, GameOrganizationInviteStates: c10, GameOrganizationLinkedGuildJoinStatus: unpackModuleId } = GameOrganizationInviteConstants);
const Endpoints = Constants.Endpoints;
let obj = {
  resolveGameOrganizationInvite(arg0) {
    let closure_0 = arg0;
    return (async function(arg0, value) {
      let closure_1;
      let obj13;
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
          let body;
          let tmp;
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
              const code = tmp4;
              body = undefined;
              tmp = undefined;
              const obj16 = tmp(closure_2[8]);
              if (obj16.isDispatching()) {
                c4 = 1;
                c5 = 1;
                const obj5 = { value: Promise.resolve(), done: false };
                return obj5;
              } else {
                const obj6 = { type: "GAME_ORGANIZATION_INVITE_RESOLVE", code };
                const obj9 = tmp(closure_2[8]);
                obj9.dispatch(obj6);
                c3 = 1;
                const HTTP = code(closure_2[9]).HTTP;
                const obj7 = { url: Endpoints.GAME_ORGANIZATION_INVITE(code), rejectWithError: true };
                const get = HTTP.get;
                c4 = 3;
                c5 = 1;
                const obj8 = { value: get(obj7), done: false };
                return obj8;
              }
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              c5 = 3;
              const obj11 = { value: closure_1_13.resolveGameOrganizationInvite(closure_129_0), done: true };
              return obj11;
            }
          } else if (2 === c4) {
            c3 = 0;
            const self = this;
            const self2 = this;
            const tmp19 = new tmp(closure_2[10])(closure_2);
            tmp = tmp19;
            const obj12 = { type: "GAME_ORGANIZATION_INVITE_RESOLVE_FAILURE", code: closure_129_0, error: obj13 };
            obj13 = { code: tmp.code, message: tmp.message, status: tmp.status };
            const obj4 = tmp(closure_2[8]);
            obj4.dispatch(obj12);
            throw closure_2;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj14 = { value, done: true };
            return obj14;
          } else {
            body = value.body;
            const obj15 = { type: "GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS", code: closure_129_0, invite: body };
            obj = tmp(closure_2[8]);
            obj.dispatch(obj15);
            c3 = 0;
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp40) {
          closure_2 = tmp40;
          if (0 === c3) {
            c5 = 3;
            throw tmp40;
          } else {
            c4 = 2;
          }
        }
      }
    })();
  },
  fetchInvitableGameOrganizations(arg0) {
    let closure_0 = arg0;
    return (async (arg0, value) => {
      let closure_1;
      let obj4;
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
          let body;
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
              const guild_ids = tmp4;
              body = undefined;
              const HTTP = guild_ids(c2[9]).HTTP;
              const request = { url: constants.GAME_ORGANIZATIONS_INVITABLE, query: obj4, rejectWithError: true };
              obj4 = { guild_ids };
              c2 = 1;
              c3 = 1;
              const obj5 = { value: HTTP.get(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            body = value.body;
            const obj7 = { type: "INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS", guildIds: closure_129_0, gameOrganizations: body };
            obj = tmp(c2[8]);
            obj.dispatch(obj7);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp12) {
          c3 = 3;
          throw tmp12;
        }
      }
    })();
  },
  fetchCharacterEligibility(arg0) {
    let closure_0 = arg0;
    return (async (arg0, value) => {
      let closure_1;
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
          let body;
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
              body = undefined;
              const HTTP = tmp4(c2[9]).HTTP;
              const obj4 = { url: Endpoints.GAME_ORGANIZATION_INVITE_CHARACTERS(tmp4), rejectWithError: true };
              const get = HTTP.get;
              c2 = 1;
              c3 = 1;
              const obj5 = { value: get(obj4), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            body = value.body;
            const obj7 = { type: "GAME_ORGANIZATION_CHARACTER_ELIGIBILITY_FETCH_SUCCESS", code: closure_129_0, characters: body.characters };
            obj = tmp(c2[8]);
            obj.dispatch(obj7);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp16) {
          c3 = 3;
          throw tmp16;
        }
      }
    })();
  },
  acceptGameOrganizationInvite(arg0, id) {
    let closure_0 = arg0;
    let closure_1 = id;
    return (async function(arg0, value) {
      let constants2;
      let obj4;
      let obj5;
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
          let character_id;
          let body;
          c5 = 2;
          let tmp4 = c4;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              character_id = tmp;
              closure_0 = undefined;
              body = undefined;
              c3 = 1;
              const request = { url: Endpoints.GAME_ORGANIZATION_INVITE_JOIN(closure_0), body: obj4, rejectWithError: true, trackedActionData: obj5 };
              const post = character_id(closure_2[11]).post;
              const tmp33 = character_id(closure_2[11]);
              obj4 = { character_id };
              obj5 = {
                event: closure_0(closure_2[12]).NetworkActionNames.GAME_ORGANIZATION_INVITE_ACCEPT,
                properties(ok) {
                          let guildId;
                          let id1;
                          let inviterId;
                          let length;
                          let tmp10;
                          let tmp14;
                          let tmp16;
                          let tmp18;
                          invite = invite.getInvite(invite_code);
                          let state;
                          if (invite != null) {
                            state = invite.state;
                          }
                          let tmp4 = null;
                          if (state === constants2.RESOLVED) {
                            tmp4 = invite;
                          }
                          let body = null;
                          if (ok.ok) {
                            body = ok.body;
                          }
                          let prop;
                          if (body != null) {
                            prop = body.game_organization_join_failure_reason;
                          }
                          let guild_join_status;
                          if (body != null) {
                            guild_join_status = body.guild_join_status;
                          }
                          obj = { invite_code, inviter_id: inviterId, character_mode: tmp10, eligible_characters: length, join_status: tmp14, join_failure_reason: tmp16, guild_join_status: tmp18, application_id: id, game_organization_id: id1, linked_guild_id: guildId };
                          inviterId = undefined;
                          const exact = invite_code(closure_2[7]).exact;
                          invite_code(closure_2[7]);
                          if (tmp4 != null) {
                            inviterId = tmp4.inviterId;
                          }
                          tmp10 = undefined;
                          if (null != tmp4) {
                            tmp10 = closure_2_7[config.getConfig(config, tmp4.application.id).characterMode];
                          }
                          characters = characters.getCharacters(tmp);
                          length = undefined;
                          if (characters != null) {
                            length = characters.filter((eligible) => eligible.eligible).length;
                          }
                          tmp14 = undefined;
                          if (null != body) {
                            tmp14 = constants[body.game_organization_join_status];
                          }
                          tmp16 = undefined;
                          if (null != prop) {
                            tmp16 = closure_2_8[prop];
                          }
                          tmp18 = undefined;
                          if (null != guild_join_status) {
                            tmp18 = closure_2_11[guild_join_status];
                          }
                          id = undefined;
                          if (tmp4 != null) {
                            id = tmp4.application.id;
                          }
                          id1 = undefined;
                          if (tmp4 != null) {
                            id1 = tmp4.organization.id;
                          }
                          guildId = undefined;
                          if (tmp4 != null) {
                            guildId = tmp4.guildId;
                          }
                          return exact(obj);
                        }
              };
              c4 = 2;
              c5 = 1;
              const obj6 = { value: post(request), done: false };
              return obj6;
            }
          } else if (1 === tmp4) {
            let tmp14 = closure_2;
            c3 = 0;
            let tmp16 = closure_2;
            const self = this;
            const self2 = this;
            let tmp18 = new character_id(closure_2[10])(closure_2);
            throw tmp18;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_0 = value;
            body = closure_0.body;
            if (body.game_organization_join_status === constants.JOINED) {
              obj = character_id(closure_2[8]);
              const obj8 = { type: "GAME_ORGANIZATION_INVITE_ACCEPT_SUCCESS", code: closure_129_0 };
              obj.dispatch(obj8);
            }
            let tmp10 = closure_0;
            c3 = 0;
            c5 = 3;
            const obj9 = { value: body, done: true };
            return obj9;
          }
        } catch (tmp20) {
          closure_2 = tmp20;
          if (0 === c3) {
            c5 = 3;
            throw tmp20;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  }
};
const result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteActionCreators.tsx");

export default obj;
