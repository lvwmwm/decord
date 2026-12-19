// Module ID: 9902
// Function ID: 9903
// Name: FriendSuggestionActionCreators
// Dependencies: [5, 1391, 1071, 572, 1288, 2]

// Module 9902 (FriendSuggestionActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

let c4, c5, currentUser, sum;

const Endpoints = Constants.Endpoints;
let c6 = 0;
let obj = {
  cacheSteamMatches(userId, accountId, matches) {
    const obj = DispatcherDefault;
    const obj2 = { type: "STEAM_FRIEND_MATCHES_SUCCESS", userId, accountId, matches };
    return obj.dispatch(obj2);
  },
  fetch() {
    return (async (arg0, value) => {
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
          return { value: "JSON", done: "+95" };
        }
      } else {
        let c3;
        let body;
        try {
          let id;
          let dispatchResult;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_1 = tmp;
              body = undefined;
              sum = sum + 1;
              currentUser = currentUser.getCurrentUser();
              id = undefined;
              if (currentUser != null) {
                id = currentUser.id;
              }
              const obj5 = { type: "LOAD_FRIEND_SUGGESTIONS", requestId: sum };
              const obj13 = DispatcherDefault;
              dispatchResult = obj13.dispatch(obj5);
              c4 = 1;
              c5 = 1;
              const obj6 = { value: dispatchResult, done: false };
              return obj6;
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              c3 = 1;
              const HTTP = closure_129_0(closure_129_2[4]).HTTP;
              const obj9 = { url: closure_129_5.FRIEND_SUGGESTIONS, rejectWithError: true };
              dispatchResult = HTTP.get(obj9);
              c4 = 3;
              c5 = 1;
              const obj10 = { value: dispatchResult, done: false };
              return obj10;
            }
          } else if (2 === c4) {
            c3 = 0;
            dispatchResult = closure_129_6;
            if (sum === closure_129_6) {
              const currentUser1 = closure_129_4.getCurrentUser();
              dispatchResult = undefined;
              if (currentUser1 != null) {
                dispatchResult = currentUser1.id;
              }
              if (dispatchResult === id) {
                const obj11 = { type: "LOAD_FRIEND_SUGGESTIONS_FAILURE", requestId: sum };
                const obj7 = closure_129_1(closure_129_2[3]);
                dispatchResult = obj7.dispatch(obj11);
                c4 = 5;
                c5 = 1;
                const obj12 = { value: dispatchResult, done: false };
                return obj12;
              }
            }
            c5 = 3;
            return { value: "JSON", done: "+95" };
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj14 = { value, done: true };
              return obj14;
            } else {
              body = value;
              dispatchResult = closure_129_6;
              if (sum === closure_129_6) {
                const currentUser2 = closure_129_4.getCurrentUser();
                dispatchResult = undefined;
                if (currentUser2 != null) {
                  dispatchResult = currentUser2.id;
                }
                if (dispatchResult === id) {
                  const obj15 = { type: "LOAD_FRIEND_SUGGESTIONS_SUCCESS", suggestions: body.body, requestId: sum };
                  const obj3 = closure_129_1(closure_129_2[3]);
                  dispatchResult = obj3.dispatch(obj15);
                  c4 = 4;
                  c5 = 1;
                  const obj16 = { value: dispatchResult, done: false };
                  return obj16;
                }
              }
              c3 = 0;
              c5 = 3;
              return { value: "JSON", done: "+95" };
            }
          } else {
            if (4 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                const obj17 = { value, done: true };
                return obj17;
              } else {
                c3 = 0;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c5 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp32) {
          body = tmp32;
          if (0 === c3) {
            c5 = 3;
            throw tmp32;
          } else {
            c4 = 2;
          }
        }
      }
    })();
  },
  ignore(id) {
    const HTTP = HTTPUtils.HTTP;
    const obj = { url: Endpoints.FRIEND_SUGGESTION(id), rejectWithError: true };
    HTTP.del(obj);
  }
};
const result = size.fileFinishedImporting("modules/friend_suggestions/FriendSuggestionActionCreators.tsx");

export default obj;
