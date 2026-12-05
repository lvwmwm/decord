// Module ID: 19202
// Function ID: 19203
// Name: allowConjurePlanPermissions
// Dependencies: [5, 5057, 5370, 1071, 4, 7797, 1083, 19181, 7785, 7755, 2]
// Exports: default

// Module 19202 (allowConjurePlanPermissions)
import logger_Logger from "logger/Logger" /* 4 */;
import Constants from "Constants" /* 1071 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7755 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildStore from "GuildStore" /* 5057 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
import size from "module_2" /* 2 */;

let c6, c7, project;

let obj = function _allowConjurePlanPermissions() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_4;
    let guild;
    function conjurePlanAllowedPermissions(arg0, bot_permissions) {
      bot_permissions = bot_permissions.bot_permissions;
      if (bot_permissions == null) {
        bot_permissions = [];
      }
      obj = project;
      project = project.getProject(arg0);
      let guild_id;
      if (project != null) {
        guild_id = project.guild_id;
      }
      guild = null;
      if (null != guild_id) {
        guild = guild.getGuild(project.guild_id);
      }
      const integrationStatus = obj.getIntegrationStatus(arg0);
      if (0 !== bot_permissions.length) {
        if (null != project) {
          if (null != guild) {
            const obj4 = closure_0(closure_2[5]);
            const tmp12 = closure_0;
            if (obj4.approvesConjureProjectPermissions(integrationStatus)) {
              const add = closure_1(closure_2[6]).add;
              closure_1(closure_2[6]);
              let str;
              const deserialize = closure_1(closure_2[6]).deserialize;
              closure_1(closure_2[6]);
              if (integrationStatus != null) {
                str = integrationStatus.approved_bot_permissions;
              }
              if (str == null) {
                str = "0";
              }
              let str2;
              const deserializeResult = deserialize(str);
              const deserialize2 = tmp6(closure_2[6]).deserialize;
              closure_1(closure_2[6]);
              if (integrationStatus != null) {
                str2 = integrationStatus.pending_bot_permissions;
              }
              if (str2 == null) {
                str2 = "0";
              }
              closure_0 = add(deserializeResult, deserialize2(str2));
              const str3 = bot_permissions.reduce((acc, item) => {
                obj = closure_2_0(closure_2_2[7]);
                const result = obj.conjurePlanPermissionFlag(item);
                let addResult = acc;
                if (null != result) {
                  addResult = acc;
                  const obj2 = closure_2_1(closure_2_2[6]);
                  if (!obj2.hasAny(closure_2_6, result)) {
                    addResult = acc;
                    const tmp4Result = closure_2_1(closure_2_2[6]);
                    if (!tmp4Result.hasAny(closure_0, result)) {
                      const tmp4Result2 = closure_2_1(closure_2_2[6]);
                      addResult = tmp4Result2.add(acc, result);
                    }
                  }
                }
                return addResult;
              }, closure_1(closure_2[6]).EMPTY_FLAG);
              let result = null;
              const tmp6Result2 = closure_1(closure_2[6]);
              if (!tmp6Result2.equals(str3, closure_1(closure_2[6]).EMPTY_FLAG)) {
                const tmp12Result = tmp12(closure_2[8]);
                result = tmp12Result.conjureChangeableBotPermissions(project, guild, str3.toString());
              }
              return result;
            }
          }
        }
      }
      return null;
    }
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      let str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      let str2 = "Could not allow the plan permissions";
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        let c5;
        try {
          let closure_3;
          c7 = 2;
          const tmp4 = c6;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              closure_3 = tmp;
              let closure_2 = tmp4;
              let tmp12 = closure_0;
              const tmp14 = conjurePlanAllowedPermissions(closure_0, closure_1);
              if (null != tmp14) {
                c5 = 1;
                let obj2 = ConjureActionCreators;
                c6 = 2;
                c7 = 1;
                const obj5 = { value: obj2.approveConjureBotPermissions(tmp12, tmp14), done: false };
                return obj5;
              }
            }
          } else if (1 === tmp4) {
            const tmp6 = closure_3;
            c5 = 0;
            closure_0 = guild;
            closure_131_7.warn("Could not allow the plan permissions", closure_0);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c5 = 0;
          }
          c7 = 3;
          return { value: "JSON", done: "JSON" };
        } catch (tmp17) {
          guild = tmp17;
          if (0 === c5) {
            c7 = 3;
            throw tmp17;
          } else {
            c6 = 1;
          }
        }
      }
    }
  });
  return obj(...arguments);
};
const ElevatedPermissions = Constants.ElevatedPermissions;
const logger = new logger_Logger.Logger("allowConjurePlanPermissions");
let result = size.fileFinishedImporting("modules/conjure/plan/allowConjurePlanPermissions.tsx");

export default function allowConjurePlanPermissions() {
  return obj(...arguments);
};
