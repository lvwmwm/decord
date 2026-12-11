// Module ID: 19389
// Function ID: 19390
// Name: allowConjurePlanPermissions
// Dependencies: [5, 5113, 5425, 1071, 4, 7815, 1083, 19368, 7846, 7813, 2]
// Exports: default

// Module 19389 (allowConjurePlanPermissions)
import logger_Logger from "logger/Logger" /* 4 */;
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildStore from "GuildStore" /* 5113 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

let c6, c7, closure_1, closure_4, guild;

let obj = function _allowConjurePlanPermissions() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c7 === 2) {
      c7 = 3;
      let str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let closure_3;
        let closure_2;
        c7 = 2;
        let tmp4 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp;
            closure_2 = undefined;
            const tmp47 = closure_0;
            if (map.has(closure_0)) {
              c7 = 3;
              return { value: false, done: true };
            } else {
              const tmp37 = _asyncToGenerator;
              const tmp38 = _asyncToGenerator(async (arg0, value) => {
                let bot_permissions;
                let obj6;
                let project;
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
                              if (!obj2.equals(result, constants.ADMINISTRATOR)) {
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
                if (c6 === 2) {
                  c6 = 3;
                  let str = "Generator functions may not be called on executing generators";
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else {
                  let str2 = "Could not load project integration status before allowing plan permissions";
                  let str3 = "Could not allow the plan permissions";
                  if (tmp3 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      let obj2 = { value, done: true };
                      return obj2;
                    } else {
                      return { value: "IconComponent", done: "IconComponent" };
                    }
                  } else {
                    let c4;
                    try {
                      c6 = 2;
                      const tmp4 = project;
                      if (0 === project) {
                        if (arg0 === 1) {
                          c6 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c6 = 3;
                          const obj5 = { value, done: true };
                          return obj5;
                        } else {
                          closure_2 = tmp;
                          closure_1 = tmp4;
                          bot_permissions = bot_permissions.bot_permissions;
                          closure_0 = bot_permissions;
                          if (bot_permissions == null) {
                            closure_0 = [];
                          }
                          if (0 !== closure_0.length) {
                            const obj3 = project;
                            project = project.getProject(closure_2_0);
                            if (null == project) {
                              if (null == obj3.getIntegrationStatus(closure_2_0)) {
                                c4 = 1;
                                project = 2;
                                c6 = 1;
                                const obj7 = { value: obj6.getProject(closure_2_0), done: false };
                                obj6 = closure_0(closure_2[9]);
                                return obj7;
                              }
                            }
                          }
                          c6 = 3;
                          return { value: "IconComponent", done: "IconComponent" };
                        }
                      } else if (1 === tmp4) {
                        let tmp12 = closure_1;
                        c4 = 0;
                        closure_1 = closure_3;
                        logger.warn("Could not load project integration status before allowing plan permissions", closure_1);
                      } else if (2 === tmp4) {
                        if (arg0 === 1) {
                          c6 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c4 = 0;
                          c6 = 3;
                          const obj8 = { value, done: true };
                          return obj8;
                        } else {
                          c4 = 0;
                        }
                      } else if (3 === tmp4) {
                        const tmp6 = closure_2;
                        c4 = 0;
                        closure_2 = closure_3;
                        logger.warn("Could not allow the plan permissions", closure_2);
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
                      }
                      closure_0 = conjurePlanAllowedPermissions(closure_130_0, closure_130_1);
                      if (null != closure_0) {
                        c4 = 2;
                        let obj4 = closure_0(closure_2[9]);
                        project = 4;
                        c6 = 1;
                        const obj9 = { value: obj4.approveConjureBotPermissions(closure_130_0, closure_0), done: false };
                        return obj9;
                      }
                    } catch (tmp37) {
                      closure_3 = tmp37;
                      if (0 === c4) {
                        c6 = 3;
                        throw tmp37;
                      } else if (1 === tmp39) {
                        project = 1;
                      } else {
                        project = 3;
                      }
                    }
                  }
                }
              })();
              closure_2 = tmp38;
              const tmp39 = map;
              let result = map.set(tmp47, tmp38);
              c5 = 1;
              c6 = 2;
              c7 = 1;
              let obj4 = { value: tmp38, done: false };
              return obj4;
            }
          }
        } else if (1 === tmp4) {
          c5 = 0;
          const tmp27 = closure_4;
          if (closure_131_8.get(closure_0) === closure_2) {
            closure_131_8.delete(closure_0);
          }
          throw tmp27;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          if (closure_131_8.get(closure_0) === closure_2) {
            closure_131_8.delete(closure_0);
          }
          c7 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c5 = 0;
          let tmp5 = closure_2;
          let tmp6 = closure_3;
          let tmp7 = closure_131_8;
          let tmp8 = closure_0;
          if (closure_131_8.get(closure_0) === closure_2) {
            let tmp12 = closure_131_8;
            let tmp13 = closure_0;
            closure_131_8.delete(closure_0);
          }
          c7 = 3;
          return { value: true, done: true };
        }
      } catch (tmp41) {
        closure_4 = tmp41;
        if (0 === c5) {
          c7 = 3;
          throw tmp41;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const Permissions = Constants.Permissions;
const logger = new logger_Logger.Logger("allowConjurePlanPermissions");
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/plan/allowConjurePlanPermissions.tsx");

export default function allowConjurePlanPermissions() {
  return obj(...arguments);
};
