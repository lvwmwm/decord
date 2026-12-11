// Module ID: 18559
// Function ID: 18560
// Name: InterestGuildActions
// Dependencies: [5, 5275, 5093, 1071, 5277, 6634, 6638, 5952, 1113, 2689, 2]
// Exports: getInterestGuildJoinsInFlight, joinInterestGuild

// Module 18559 (InterestGuildActions)
import Constants from "Constants" /* 1071 */;
import MemberVerificationTypes from "MemberVerificationTypes" /* 5277 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6634 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserGuildJoinRequestStore from "UserGuildJoinRequestStore" /* 5275 */;
import GuildMembershipStore from "GuildMembershipStore" /* 5093 */;
import size from "module_2" /* 2 */;

let c7, c8, closure_5, request;

let obj = function _joinInterestGuild() {
  let constants;
  let member;
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let obj2;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      try {
        let closure_3;
        let str3;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_4 = tmp;
            closure_1 = closure_2;
            closure_2 = undefined;
            closure_3 = undefined;
            str3 = undefined;
            if (!set.has(closure_0)) {
              if (!member.isMember(closure_0)) {
                request = request.getRequest(tmp120);
                let applicationStatus;
                if (request != null) {
                  applicationStatus = request.applicationStatus;
                }
                if (applicationStatus !== MemberVerificationTypes.GuildJoinRequestApplicationStatuses.SUBMITTED) {
                  set.add(closure_0);
                  if (closure_1 != null) {
                    closure_1();
                  }
                  closure_2 = false;
                  c6 = 2;
                  const obj5 = { autoNavigate: false, source: constants.WATERWHEELS_INTEREST_SERVERS };
                  c7 = 3;
                  c8 = 1;
                  const obj6 = { value: obj2.joinGuild(closure_0, obj5), done: false };
                  obj2 = GuildActionCreatorsDefault;
                  return obj6;
                }
              }
            }
          }
        } else if (1 === c7) {
          c6 = 0;
          closure_132_7.delete(closure_0);
          let str5 = "joined";
          const tmp74 = closure_5;
          if (!closure_2) {
            str5 = "joined";
            if (!closure_132_5.isMember(closure_0)) {
              const request1 = closure_132_4.getRequest(closure_0);
              let applicationStatus1;
              if (request1 != null) {
                applicationStatus1 = request1.applicationStatus;
              }
              let str6 = "failed";
              if (applicationStatus1 === closure_132_0(closure_132_2[4]).GuildJoinRequestApplicationStatuses.SUBMITTED) {
                str6 = "pending";
              }
              str5 = str6;
            }
          }
          str3 = str5;
          if (closure_1 != null) {
            tmp94(str3);
          }
          throw tmp74;
        } else {
          if (2 === c7) {
            c6 = 1;
            if (!(closure_5 instanceof closure_132_0(closure_132_2[6]).JoinGuildRefusedError)) {
              const presentError = closure_132_0(closure_132_2[7]).presentError;
              const tmp45 = closure_132_0(closure_132_2[7]);
              const intl = closure_132_0(closure_132_2[8]).intl;
              presentError(intl.string(closure_132_1(closure_132_2[9]).grYfmA));
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            closure_132_7.delete(closure_0);
            let str = "joined";
            if (!closure_2) {
              str = "joined";
              if (!closure_132_5.isMember(closure_0)) {
                const request2 = closure_132_4.getRequest(closure_0);
                let applicationStatus2;
                if (request2 != null) {
                  applicationStatus2 = request2.applicationStatus;
                }
                let str2 = "failed";
                if (applicationStatus2 === closure_132_0(closure_132_2[4]).GuildJoinRequestApplicationStatuses.SUBMITTED) {
                  str2 = "pending";
                }
                str = str2;
              }
            }
            str3 = str;
            if (closure_1 != null) {
              tmp33(str3);
            }
            c8 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_3 = value;
            const body = closure_3.body;
            let join_request;
            if (body != null) {
              join_request = body.join_request;
            }
            let tmp8 = null == join_request;
            if (tmp8) {
              const body2 = closure_3.body;
              let prop;
              if (body2 != null) {
                prop = body2.show_verification_form;
              }
              tmp8 = !prop;
            }
            closure_2 = tmp8;
            c6 = 1;
          }
          c6 = 0;
          closure_132_7.delete(closure_0);
          str3 = "joined";
          if (!closure_2) {
            str3 = "joined";
            if (!closure_132_5.isMember(closure_0)) {
              const request3 = closure_132_4.getRequest(closure_0);
              let applicationStatus3;
              if (request3 != null) {
                applicationStatus3 = request3.applicationStatus;
              }
              let str4 = "failed";
              if (applicationStatus3 === closure_132_0(closure_132_2[4]).GuildJoinRequestApplicationStatuses.SUBMITTED) {
                str4 = "pending";
              }
              str3 = str4;
            }
          }
          if (closure_1 != null) {
            tmp71(str3);
          }
        }
        c8 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp110) {
        closure_5 = tmp110;
        if (0 === c6) {
          c8 = 3;
          throw tmp110;
        } else if (1 === tmp112) {
          c7 = 1;
        } else {
          c7 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const JoinGuildSources = Constants.JoinGuildSources;
const set = new Set();
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGuildActions.tsx");

export function getInterestGuildJoinsInFlight() {
  return Array.from(set);
}
export function joinInterestGuild() {
  return obj(...arguments);
}
