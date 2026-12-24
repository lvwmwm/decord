// Module ID: 15893
// Function ID: 15894
// Name: GameOrganizationActionCreators
// Dependencies: [5, 2151, 1071, 12017, 12271, 572, 1289, 12015, 6078, 2]
// Exports: fetchGameOrganization, fetchLinkableGameOrganizations, linkGameOrganization, unlinkGameOrganization

// Module 15893 (GameOrganizationActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationRecord from "ApplicationRecord" /* 2151 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12017 */;
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 12271 */;
import size from "module_2" /* 2 */;

let application, channel_link_options, closure_3, gameOrganization, game_organization_id, guild_id;

let obj = function _fetchGameOrganization() {
  obj = _asyncToGenerator(async (guildId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      if (c6 === 2) {
        c6 = 3;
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
          let body;
          let game_organization;
          let application_config;
          let game;
          let aPIError;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              body = undefined;
              game_organization = undefined;
              application_config = undefined;
              game = undefined;
              gameOrganization = undefined;
              application = undefined;
              aPIError = undefined;
              if (null != guildId) {
                const obj6 = { type: "GAME_ORGANIZATION_FETCH_START", guildId };
                const obj4 = DispatcherDefault;
                obj4.dispatch(obj6);
                c4 = 1;
                const HTTP = HTTPUtils.HTTP;
                const get = HTTP.get;
                c5 = 2;
                c6 = 1;
                const obj7 = { url: Endpoints.GAME_ORGANIZATION(guildId), rejectWithError: true };
                const obj8 = { value: get(obj7), done: false };
                return obj8;
              }
            }
          } else if (1 === c5) {
            c4 = 0;
            let closure_9 = closure_3;
            const self = this;
            const self2 = this;
            aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_9);
            const obj9 = { type: "GAME_ORGANIZATION_FETCH_FAILURE", guildId, error: aPIError };
            const obj2 = closure_130_1(closure_130_2[5]);
            obj2.dispatch(obj9);
            throw closure_9;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            body = value.body;
            game_organization = body.game_organization;
            application = body.application;
            application_config = body.application_config;
            game = body.game;
            const obj10 = closure_130_0(closure_130_2[7]);
            gameOrganization = obj10.gameOrganizationFromServer(game_organization);
            application = closure_130_4.createFromServer(application);
            const obj12 = { type: "GAME_ORGANIZATION_FETCH_SUCCESS", gameOrganization, application, applicationConfig: application_config, game };
            const obj11 = closure_130_1(closure_130_2[5]);
            obj11.dispatch(obj12);
            c4 = 0;
          }
          c6 = 3;
          return { value: "JSON", done: null };
        } catch (tmp26) {
          closure_3 = tmp26;
          if (0 === c4) {
            c6 = 3;
            throw tmp26;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchLinkableGameOrganizations() {
  obj = _asyncToGenerator(async (applicationId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      if (c6 === 2) {
        c6 = 3;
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
          let body;
          let game_organizations;
          let application_config;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              body = undefined;
              game_organizations = undefined;
              application_config = undefined;
              c4 = 1;
              const HTTP = HTTPUtils.HTTP;
              const get = HTTP.get;
              c5 = 2;
              c6 = 1;
              const obj4 = { url: Endpoints.LINKABLE_GAME_ORGANIZATIONS(applicationId), rejectWithError: true };
              const obj5 = { value: get(obj4), done: false };
              return obj5;
            }
          } else if (1 === c5) {
            c4 = 0;
            let closure_4 = closure_3;
            const self = this;
            const self2 = this;
            const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_4);
            throw aPIError;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            body = value.body;
            game_organizations = body.game_organizations;
            application_config = body.application_config;
            const obj8 = { type: "LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS", applicationId, applicationConfig: application_config };
            const obj6 = closure_130_1(closure_130_2[5]);
            obj6.dispatch(obj8);
            c4 = 0;
            c6 = 3;
            obj = { value: game_organizations.map(closure_130_0(closure_130_2[7]).linkableGameOrganizationFromServer), done: true };
            return obj;
          }
        } catch (tmp14) {
          closure_3 = tmp14;
          if (0 === c4) {
            c6 = 3;
            throw tmp14;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _linkGameOrganization() {
  obj = _asyncToGenerator(async (guild_id) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    const iter = (async function(arg0, value) {
      let c0;
      let c1;
      let c2;
      let c3;
      let obj5;
      let obj7;
      if (c6 === 2) {
        c6 = 3;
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
          let body;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              let closure_2 = tmp;
              let closure_1 = tmp4;
              guild_id = undefined;
              game_organization_id = undefined;
              application_id = undefined;
              channel_link_options = undefined;
              ({ guildId: c0, gameOrganizationId: c1, applicationId: c2, channelLinkChoices: c3 } = closure_0);
              body = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "formatToPlainString", done: null };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 1;
              const HTTP = closure_130_0(closure_130_2[6]).HTTP;
              const request = { url: closure_130_5.GAME_ORGANIZATIONS, body: obj5, rejectWithError: true };
              c5 = 4;
              c6 = 1;
              obj5 = { guild_id, game_organization_id, application_id, channel_link_options };
              const obj6 = { value: HTTP.put(request), done: false };
              return obj6;
            }
          } else if (2 === c5) {
            c4 = 0;
            let closure_5 = closure_3;
            const self = this;
            const self2 = this;
            const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_5);
            throw aPIError;
          } else {
            if (3 === c5) {
              c4 = 0;
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              body = value.body;
              const obj8 = { type: "GAME_ORGANIZATION_LINK_SUCCESS", gameOrganization: obj7.gameOrganizationFromServer(body.game_organization), applicationConfig: body.application_config, game: body.game };
              const dispatch = closure_130_1(closure_130_2[5]).dispatch;
              closure_130_1(closure_130_2[5]);
              obj7 = closure_130_0(closure_130_2[7]);
              dispatch(obj8);
              c4 = 0;
            }
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp15) {
          closure_3 = tmp15;
          if (0 === c4) {
            c6 = 3;
            throw tmp15;
          } else if (1 === tmp17) {
            c5 = 2;
          } else {
            c5 = 3;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _unlinkGameOrganization() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let c0;
    let c1;
    let obj5;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        let closure_2;
        let application_id;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp;
            c0 = undefined;
            application_id = undefined;
            ({ gameOrganizationId: c0, applicationId: c1 } = closure_0);
            c5 = 1;
            c6 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          let self;
          if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              c4 = 1;
              const HTTP = closure_130_0(closure_130_2[6]).HTTP;
              const request = { url: closure_130_5.GAME_ORGANIZATION_LINK(c0), query: obj5, rejectWithError: true };
              const del = HTTP.del;
              obj5 = { application_id };
              self = del(request);
              c5 = 3;
              c6 = 1;
              const obj6 = { value: self, done: false };
              return obj6;
            }
          } else if (2 === c5) {
            c4 = 0;
            closure_2 = closure_3;
            self = this;
            const self2 = this;
            const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_2);
            throw aPIError;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            c6 = 3;
            return { value: "JSON", done: null };
          }
        }
      } catch (tmp22) {
        closure_3 = tmp22;
        if (0 === c4) {
          c6 = 3;
          throw tmp22;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationActionCreators.tsx");

export function fetchGameOrganization() {
  return obj(...arguments);
}
export function fetchLinkableGameOrganizations() {
  return obj(...arguments);
}
export function linkGameOrganization() {
  return obj(...arguments);
}
export function unlinkGameOrganization() {
  return obj(...arguments);
}
