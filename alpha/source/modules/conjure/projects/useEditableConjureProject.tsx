// Module ID: 14228
// Function ID: 14229
// Name: useEditableConjureProject
// Dependencies: [19, 2174, 5311, 5262, 5330, 1392, 5552, 1071, 5791, 11, 9925, 504, 7836, 7989, 1456, 2]
// Exports: default

// Module 14228 (useEditableConjureProject)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import Constants from "Constants" /* 1071 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5791 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7989 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
function canEditConjureProject(project, ConjureAppHoverCard, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.autoTrackExposure;
  if (flag === undefined) {
    flag = true;
  }
  let closure_0;
  let roles;
  if (null == project) {
    return false;
  } else if (authStore(project)) {
    return true;
  } else {
    if ("user" !== project.install_scope) {
      if (React4(project)) {
        if (null != project.guild_id) {
          const guild = GuildStore.getGuild(project.guild_id);
          if (null == guild) {
            return false;
          } else {
            let result;
            const obj4 = ConjureGuildExperiment;
            if (flag) {
              const obj2 = { guildId: guild.id, location: ConjureAppHoverCard };
              result = obj4.isConjureGuildEnabled(obj2);
            } else {
              result = obj4.isConjureGuildEnabledWithoutExposure(guild.id, ConjureAppHoverCard);
            }
            if (result) {
              let prop = project.collaborator_role_ids;
              if (prop == null) {
                prop = [];
              }
              if (prop.length > 0) {
                const obj3 = SnowflakeUtilsDefault;
                closure_0 = obj3.castGuildIdAsEveryoneGuildRoleId(guild.id);
                const selfMember = GuildMemberStore.getSelfMember(guild.id);
                roles = undefined;
                if (selfMember != null) {
                  roles = selfMember.roles;
                }
                if (roles == null) {
                  roles = [];
                }
                return prop.some((item) => {
                  const hasItem = item === closure_0 || roles.includes(item);
                  return hasItem;
                });
              } else {
                return PermissionStore.can(Permissions.MANAGE_GUILD, guild);
              }
            } else {
              return false;
            }
          }
        }
      }
    }
    return false;
  }
}
let ConjureProjectStore = ConjureProjectStore_mod;
({ canPublishProject: c9, isProjectOwner: c10 } = ConjureProjectStore);
ConjureProjectStore = ConjureProjectStore_mod;
const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/conjure/projects/useEditableConjureProject.tsx");

export default function useEditableConjureProject(applicationId) {
  let botUser;
  let shouldFetch;
  applicationId = applicationId.applicationId;
  const projectId = applicationId.projectId;
  ({ botUser, shouldFetch } = applicationId);
  if (shouldFetch === undefined) {
    shouldFetch = false;
  }
  const _location = applicationId.location;
  let stateFromStores;
  let c7;
  let tmp = applicationId;
  let tmp2 = shouldFetch;
  let obj = applicationId(shouldFetch[8]);
  let hasConjureGuild = obj.useHasConjureGuild(_location, { autoTrackExposure: false });
  const obj2 = applicationId(shouldFetch[10]);
  let tmp4 = hasConjureGuild && obj2.useIsConjureMobileEnabled(hasConjureGuild, _location, { autoTrackExposure: false });
  let closure_4 = tmp4;
  let id = null;
  if (null != botUser) {
    id = null;
    if (botUser.bot) {
      id = null;
      if (!botUser.isNonUserBot()) {
        id = botUser.id;
      }
    }
  }
  let items = [closure_4];
  const items1 = [tmp4, applicationId, id];
  const tmpResult = tmp(tmp2[11]);
  stateFromStores = tmpResult.useStateFromStores(items, () => {
    let tmp = null;
    if (closure_4) {
      let tmp2 = applicationId;
      if (null == applicationId) {
        let tmp4 = null;
        if (null != id) {
          let appIdForBotUserId = ApplicationStore.getAppIdForBotUserId(tmp3);
          if (appIdForBotUserId == null) {
            appIdForBotUserId = tmp3;
          }
          tmp4 = appIdForBotUserId;
        }
        tmp2 = tmp4;
      }
      tmp = tmp2;
    }
    return tmp;
  }, items1);
  const items2 = [ConjureProjectStore, closure_4];
  const items3 = [tmp4, projectId, stateFromStores];
  let tmp8 = ConjureProjectStore;
  const tmpResult6 = tmp(tmp2[11]);
  const stateFromStores1 = tmpResult6.useStateFromStores(items2, () => {
    let tmp = null;
    if (closure_4) {
      let tmp2 = projectId;
      if (null == projectId) {
        let tmp4 = null;
        if (null != stateFromStores) {
          const application = ApplicationStore.getApplication(tmp3);
          let conjureProjectId;
          if (application != null) {
            conjureProjectId = application.conjureProjectId;
          }
          if (conjureProjectId == null) {
            const result = ConjureProjectStore.findProjectByApplicationId(tmp3);
            id = undefined;
            if (result != null) {
              id = result.id;
            }
            conjureProjectId = id;
          }
          if (conjureProjectId == null) {
            conjureProjectId = null;
          }
          tmp4 = conjureProjectId;
        }
        tmp2 = tmp4;
      }
      tmp = tmp2;
    }
    return tmp;
  }, items3);
  let tmp11 = null;
  const useApplication = tmp(tmp2[12]).useApplication;
  tmp(tmp2[12]);
  if (shouldFetch) {
    tmp11 = null;
    if (tmp4) {
      tmp11 = null;
      if (null == stateFromStores1) {
        tmp11 = stateFromStores;
      }
    }
  }
  const data = useApplication(tmp11).data;
  let tmp12 = stateFromStores1;
  if (stateFromStores1 == null) {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp12 = conjureProjectId;
  }
  if (tmp12 == null) {
    tmp12 = null;
  }
  c7 = tmp12;
  let tmp15 = hasConjureGuild;
  const useHasConjureGuild = tmp(tmp2[8]).useHasConjureGuild;
  tmp(tmp2[8]);
  if (hasConjureGuild) {
    tmp15 = tmp6;
  }
  const hasConjureGuild1 = useHasConjureGuild(_location, { autoTrackExposure: tmp15 });
  const useIsConjureMobileEnabled = tmp(tmp2[10]).useIsConjureMobileEnabled;
  tmp(tmp2[10]);
  if (hasConjureGuild) {
    hasConjureGuild = tmp6;
  }
  const isConjureMobileEnabled = useIsConjureMobileEnabled(hasConjureGuild, _location);
  const items4 = [shouldFetch, tmp4, tmp12];
  const effect = _location.useEffect(() => {
    const tmp = shouldFetch && closure_4 && null != c7;
    if (tmp) {
      const items = [c7];
      const obj = ConjureActionCreators;
      const missingConjureProjects = obj.loadMissingConjureProjects(items);
    }
  }, items4);
  const items5 = [tmp8, stateFromStores, id, c7, UserStore, ];
  const useStateFromStores = tmp(tmp2[11]).useStateFromStores;
  tmp(tmp2[11]);
  items5[5] = tmp(tmp2[14]).ApexExperimentStore;
  const items6 = [tmp4, tmp12, stateFromStores, _location];
  return useStateFromStores(items5, () => {
    if (closure_4) {
      let project;
      if (null != c7) {
        project = ConjureProjectStore.getProject(tmp);
      } else {
        project = null;
        if (null != stateFromStores) {
          project = ConjureProjectStore.findProjectByApplicationId(tmp2);
        }
      }
      let tmp8 = null;
      if (canEditConjureProject(project, _location)) {
        tmp8 = project;
      }
      return tmp8;
    } else {
      return null;
    }
  }, items6);
};
export { canEditConjureProject };
