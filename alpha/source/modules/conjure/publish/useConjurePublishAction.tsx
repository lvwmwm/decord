// Module ID: 10839
// Function ID: 10840
// Name: useConjurePublishAction
// Dependencies: [5, 19, 2171, 7847, 5091, 5172, 5148, 5113, 5174, 5425, 7825, 1071, 5426, 7736, 7846, 10840, 7667, 7889, 7813, 10841, 1113, 4381, 10857, 10858, 10851, 572, 7857, 10847, 2125, 10865, 7875, 10849, 504, 10856, 10866, 2]
// Exports: default, isConjureLiveNameOutdated, isConjureProjectPublishing, publishGuildId

// Module 10839 (useConjurePublishAction)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import ApplicationActionCreators from "ApplicationActionCreators" /* 7667 */;
import ConjureUtils from "ConjureUtils" /* 7736 */;
import conjureAppInServer from "conjureAppInServer" /* 7846 */;
import UserActionCreators from "UserActionCreators" /* 7857 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10856 */;
import conjurePublishAction2 from "conjurePublishAction" /* 10865 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import GuildChannelStore from "GuildChannelStore" /* 5172 */;
import GuildRoleStore from "GuildRoleStore" /* 5148 */;
import GuildStore from "GuildStore" /* 5113 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5425 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_12;
let map1;
const f100074 = () => {

};
function approvalPending(projectId) {
  obj = ConjurePublishStatusStore;
  if (null == ConjurePublishStatusStore.getPublishApprovalUrl(projectId)) {
    return false;
  } else {
    const publishProgress = obj.getPublishProgress(projectId);
    let stage;
    if (publishProgress != null) {
      stage = publishProgress.stage;
    }
    return null == stage || "preparing" === stage || "approval" === stage;
  }
}
function readPublishSubject(id, arg1) {
  let canResult;
  let canResult1;
  let flag2;
  let name;
  let obj4;
  let obj5;
  let obj6;
  let tmp13;
  let tmp20Result;
  let tmp20Result3;
  let tmp8;
  const project = ConjureProjectStore.getProject(id);
  if (null == project) {
    return null;
  } else {
    let tmp2 = null;
    if ("guild" === project.install_scope) {
      let guild_id = project.guild_id;
      if (guild_id == null) {
        guild_id = arg1;
      }
      tmp2 = guild_id;
    }
    let findConjureChannelIdResult = null;
    if (null != tmp2) {
      const obj2 = ConjureUtils;
      findConjureChannelIdResult = obj2.findConjureChannelId(tmp2, project.application_id);
    }
    let guild = null;
    if (null != tmp2) {
      guild = GuildStore.getGuild(tmp2);
    }
    const obj3 = { project, guildId: tmp2, appChannelId: findConjureChannelIdResult, ownerInstallMissing: tmp8, input: obj4 };
    tmp8 = "user" === project.install_scope && map1(project);
    if (tmp8) {
      const integrationStatus = obj.getIntegrationStatus(id);
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.owner_authorization_revoked;
      }
      tmp8 = true === prop;
    }
    obj4 = { installScope: project.install_scope, status: ConjurePublishStatusStore.getPublishStatus(id), integrationStatus: ConjureProjectStore.getIntegrationStatus(id), guildName: name, appChannelName: tmp13, appChannelPending: obj5.isAppChannelPending(id), canManageGuild: canResult, allowableBotPermissions: obj6.conjureAllowableBotPermissions(project, guild, ConjureProjectStore.getIntegrationStatus(id)), canManageChannels: canResult1, usesAppChannels: tmp20Result.projectUsesAppChannels(project), botInGuild: tmp20Result3.readConjureBotInGuild(project, tmp2), liveNameOutdated: flag2 };
    name = undefined;
    obj5 = ConjurePublishStatusStore;
    if (guild != null) {
      name = guild.name;
    }
    if (name == null) {
      name = null;
    }
    tmp13 = null;
    if (null != findConjureChannelIdResult) {
      const channel = ChannelStore.getChannel(findConjureChannelIdResult);
      let name1;
      if (channel != null) {
        name1 = channel.name;
      }
      if (name1 == null) {
        name1 = null;
      }
      tmp13 = name1;
    }
    canResult = null;
    if (null != guild) {
      canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
    }
    canResult1 = null;
    obj6 = conjureAppInServer;
    if (null != guild) {
      canResult1 = PermissionStore.can(Permissions.MANAGE_CHANNELS, guild);
    }
    tmp20Result = ConjureProjectTypes;
    flag2 = false;
    tmp20Result3 = conjureAppInServer;
    const tmp20Result4 = ConjureProjectTypes;
    if (tmp20Result4.usesPreviewApp(project)) {
      const application = ApplicationStore.getApplication(project.application_id);
      let name2;
      if (application != null) {
        name2 = application.name;
      }
      flag2 = null != name2 && name2 !== project.name;
    }
    return obj3;
  }
}
function requestConjureInstallConsent() {
  return obj(...arguments);
}
let obj = function _requestConjureInstallConsent() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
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
      let c5;
      try {
        let guildId;
        let length;
        let closure_6;
        let close;
        let promise;
        let fail;
        let prop;
        let application;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            project = undefined;
            guildId = undefined;
            length = undefined;
            closure_6 = undefined;
            close = undefined;
            promise = undefined;
            fail = function fail(arg0) {
              closure_1_4.push(arg0);
            };
            project = project.getProject(closure_0);
            prop = undefined;
            const tmp51 = closure_1;
            if (project != null) {
              prop = project.preview_application_id;
            }
            if (null != project) {
              if (null != prop) {
                const obj13 = require("ConjureInstallTarget");
                guildId = obj13.conjureInstallGuildId(project, tmp51);
                length = [];
                const obj14 = require("ApplicationActionCreators");
                application = obj14.fetchApplication(prop);
                c6 = 1;
                c7 = 1;
                const obj5 = { value: application.catch(fail), done: false };
                return obj5;
              }
            }
            c7 = 3;
            return { value: "failed", done: true };
          }
        } else if (1 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            close = function close() {

            };
            const self = this;
            const self2 = this;
            promise = new Promise((arg0) => {
              let closure_1_7 = arg0;
            });
            c5 = 1;
            const obj7 = { applicationId: prop, application, guildId, onClose: close };
            const openConjureAppInstallModal = closure_132_1(closure_132_2[17]).openConjureAppInstallModal;
            const tmp45 = closure_132_1(closure_132_2[17]);
            const application1 = closure_132_5.getApplication(prop);
            application = application1;
            if (application1 == null) {
              application = null;
            }
            c6 = 4;
            c7 = 1;
            const obj9 = { value: openConjureAppInstallModal(obj7), done: false };
            return obj9;
          }
        } else if (2 === c6) {
          c5 = 0;
          c7 = 3;
          return { value: "failed", done: true };
        } else if (3 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            const obj8 = closure_132_0(closure_132_2[18]);
            const project1 = obj8.getProject(closure_0);
            c6 = 6;
            c7 = 1;
            const obj11 = { value: project1.catch(fail), done: false };
            return obj11;
          }
        } else if (4 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            c6 = 5;
            c7 = 1;
            const obj15 = { value: promise, done: false };
            return obj15;
          }
        } else if (5 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj16 = { value, done: true };
            return obj16;
          } else {
            closure_6 = value;
            c5 = 0;
            const obj3 = closure_132_0(closure_132_2[15]);
            const result = obj3.repairConjureGuildHints(project, guildId);
            c6 = 3;
            c7 = 1;
            const obj17 = { value: result.catch(fail), done: false };
            return obj17;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj18 = { value, done: true };
          return obj18;
        } else {
          let str = "cancelled";
          if (closure_6) {
            let str2 = "approved";
            if (length.length > 0) {
              str2 = "failed";
            }
            str = str2;
          }
          c7 = 3;
          obj = { value: str, done: true };
          return obj;
        }
      } catch (tmp31) {
        if (0 === c5) {
          c7 = 3;
          throw tmp31;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _startPublish() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3) => {
    let closure_0 = arg0;
    const isUpdate = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let c5;
      let c6;
      let obj9;
      let projectId;
      let tmp;
      if (c9 === 2) {
        c9 = 3;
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
        try {
          let selected_destination_id;
          let closure_8;
          let closure_9;
          let id;
          c9 = 2;
          let tmp4 = c8;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp;
              closure_4 = tmp4;
              closure_2 = closure_3;
              selected_destination_id = undefined;
              tmp = undefined;
              c6 = undefined;
              closure_8 = undefined;
              closure_9 = undefined;
              let project = closure_0.project;
              ({ platform: c5, guildId: c6 } = closure_2);
              id = project.id;
              set.add(id);
              c7 = 2;
              c8 = 3;
              c9 = 1;
              const obj5 = { value: obj9.requestPublishOptions(id), done: false };
              obj9 = require("conjurePublishConnection");
              return obj5;
            }
          } else if (1 === tmp4) {
            c7 = 0;
            closure_133_26.delete(id);
            throw closure_6;
          } else if (2 === tmp4) {
            c7 = 1;
            message = closure_6;
            let _Error = Error;
            const showError2 = tmp.showError;
            if (message instanceof Error) {
              message = message.message;
            } else {
              const intl2 = closure_133_0(closure_133_2[20]).intl;
              message = intl2.string(closure_133_1(closure_133_2[21]).gMWZeG);
            }
            showError2(message);
            c7 = 0;
            closure_133_26.delete(id);
            c9 = 3;
            return { value: undefined, done: true };
          } else {
            if (3 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                closure_133_26.delete(id);
                c9 = 3;
                return { value, done: true };
              } else {
                closure_8 = value;
                if (1 === closure_8.destinations.length) {
                  const tmp8 = closure_4;
                  selected_destination_id = closure_8.selected_destination_id;
                } else {
                  let tmp7 = closure_8;
                  c8 = 4;
                  c9 = 1;
                  const obj8 = { value: tmp.promptPublishDestination(closure_8), done: false };
                  return obj8;
                }
              }
            } else if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else {
              selected_destination_id = value;
              if (arg0 === 2) {
                c7 = 0;
                closure_133_26.delete(id);
                c9 = 3;
                obj = { value, done: true };
                return obj;
              }
            }
            c7 = 0;
            closure_133_26.delete(id);
            if (null != selected_destination_id) {
              if (!closure_133_15.isProjectPublishing(id)) {
                const publishStatus = closure_133_15.getPublishStatus(id);
                let publishing;
                if (publishStatus != null) {
                  publishing = publishStatus.publishing;
                }
                if (true !== publishing) {
                  let tmp26 = null != closure_0.guildId;
                  if (tmp26) {
                    const status = closure_0.input.status;
                    let surface;
                    if (status != null) {
                      surface = status.surface;
                    }
                    tmp26 = "activity" === surface;
                  }
                  if (tmp26) {
                    tmp26 = null == closure_0.appChannelId;
                  }
                  if (tmp26) {
                    tmp26 = !isUpdate.isUpdate;
                  }
                  closure_9 = tmp26;
                  const tmp32 = closure_9;
                  if (tmp32) {
                    closure_133_23(id, true);
                  }
                  const obj3 = closure_133_0(closure_133_2[19]);
                  const publishProjectResult = obj3.publishProject(id, selected_destination_id, closure_2);
                  let nextPromise = publishProjectResult.then(function(ok) {
                    if (true === ok.ok) {
                      return ok;
                    } else {
                      const tmp7 = closure_0;
                      if (ok.code === closure_0(closure_2[22]).PREVIEW_BOT_NOT_INSTALLED_CODE) {
                        const tmp7Result = tmp7(closure_2[18]);
                        const project = tmp7Result.getProject(projectId);
                        project.catch(() => {

                        });
                      }
                      const _Error = Error;
                      const self = this;
                      const self2 = this;
                      const error = new Error(isUpdate(tmp8[22])(ok));
                      throw error;
                    }
                  });
                  nextPromise.then((result) => {
                    const channel_skipped = result;
                    let tmp = closure_1_0;
                    const showConfirmation = closure_5.showConfirmation;
                    const intl = closure_1_0(closure_1_2[20]).intl;
                    showConfirmation(intl.string(isUpdate(closure_1_2[21]).S6Px3n));
                    obj = closure_1_0(closure_1_2[23]);
                    const conjurePublishEval = obj.requestConjurePublishEval(projectId);
                    const tmp4 = projectId;
                    if (null != channel_skipped.guildId) {
                      const fetchProfile = tmp(tmp2[26]).fetchProfile;
                      tmp(closure_1_2[26]);
                      const tmpResult3 = tmp(closure_1_2[14]);
                      const profile = fetchProfile(tmpResult3.conjureProductionBotUserId(closure_4), { withMutualGuilds: true });
                      profile.catch(f100074);
                    }
                    const tmpResult4 = tmp(closure_1_2[24]);
                    result = tmpResult4.refreshPublishedProject(tmp4, { isPreview: false });
                    const catchPromise1 = result.catch(() => {

                    });
                    const nextPromise = catchPromise1.then(() => {
                      let tmp;
                      if (closure_2_9) {
                        if (true !== channel_skipped.channel_skipped) {
                          tmp = closure_3_24(projectId, closure_2_6);
                        }
                      }
                      return tmp;
                    });
                    const cleanupPromise = nextPromise.finally(() => {
                      obj = isUpdate(closure_2_2[25]);
                      const obj2 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
                      obj.dispatch(obj2);
                    });
                    cleanupPromise.catch(() => {

                    });
                  }, (message) => {
                    obj = isUpdate(closure_2[25]);
                    const obj2 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
                    obj.dispatch(obj2);
                    const tmp = projectId;
                    if (message instanceof Error) {
                      message = message.message;
                    } else {
                      const intl = closure_0(tmp3[20]).intl;
                      message = intl.string(tmp2(tmp3[21]).gMWZeG);
                    }
                    const tmp2Result = isUpdate(closure_2[25]);
                    tmp2Result.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: tmp, message });
                    closure_1_5.showError(message);
                  });
                }
              }
              const showError = tmp.showError;
              let intl = closure_133_0(closure_133_2[20]).intl;
              showError(intl.string(closure_133_1(closure_133_2[21])["TD/ze/"]));
            }
            c9 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp83) {
          closure_6 = tmp83;
          if (0 === c7) {
            c9 = 3;
            throw tmp83;
          } else if (1 === tmp85) {
            c8 = 1;
          } else {
            c8 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function setAppChannelPending(projectId, arg1) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: true };
  obj.dispatch(obj2);
}
function waitForAppChannel() {
  return obj(...arguments);
}
obj = function _waitForAppChannel() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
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
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_5 = tmp2;
            let closure_4 = tmp;
            let appChannelId;
            value = undefined;
            const _Date3 = Date;
            const sum = Date.now() + 5000;
            let c2 = sum;
            const tmp36 = readPublishSubject(closure_0, closure_1);
            if (tmp36 != null) {
              appChannelId = tmp36.appChannelId;
            }
            c2 = appChannelId;
            if (appChannelId == null) {
              c2 = null;
            }
            value = c2;
            if (null == value) {
              const _Date = Date;
              if (Date.now() < sum) {
                const self = this;
                const self2 = this;
                const promise = new Promise((arg0) => setTimeout(arg0, 250));
                c6 = 1;
                c7 = 1;
                const obj4 = { value: promise, done: false };
                return obj4;
              }
            }
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          const tmp11 = closure_133_19(closure_0, closure_1);
          let appChannelId1;
          if (tmp11 != null) {
            appChannelId1 = tmp11.appChannelId;
          }
          let c3 = appChannelId1;
          if (appChannelId1 == null) {
            c3 = null;
          }
          value = c3;
          if (null == value) {
            const _Date2 = Date;
          }
        }
        c7 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } catch (tmp24) {
        c7 = 3;
        throw tmp24;
      }
    }
  });
  return obj(...arguments);
};
function runConjurePublishAction() {
  return obj(...arguments);
}
obj = function _runConjurePublishAction() {
  obj = _asyncToGenerator(async (arg0, entryPoint, arg2) => {
    let closure_6;
    let closure_0 = arg0;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c9 = 0;
    let c10 = 0;
    let c8 = 0;
    const iter = (async (arg0, value, arg2) => {
      let obj8;
      if (c10 === 2) {
        c10 = 3;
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
          let obj4;
          let guildId;
          let platform;
          let tmp;
          let publishState;
          let publishApprovalUrl;
          let closure_9;
          c10 = 2;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp4;
              obj4 = closure_3;
              if (closure_3 === undefined) {
                obj4 = {};
              }
              guildId = undefined;
              platform = undefined;
              tmp = undefined;
              publishState = undefined;
              publishApprovalUrl = undefined;
              closure_9 = undefined;
              c9 = 1;
              c10 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                guildId = closure_2.guildId;
                platform = closure_2.platform;
                if (true !== closure_2.busy) {
                  if (!closure_134_26.has(closure_0)) {
                    tmp = closure_134_19(closure_0, guildId);
                    publishState = undefined;
                    if (tmp != null) {
                      const status = tmp.input.status;
                      if (status != null) {
                        publishState = status.publishState;
                      }
                    }
                    let ownerInstallMissing;
                    if (tmp != null) {
                      ownerInstallMissing = tmp.ownerInstallMissing;
                    }
                    if (true === ownerInstallMissing) {
                      closure_134_26.add(closure_0);
                      c8 = 2;
                      c9 = 4;
                      c10 = 1;
                      const obj7 = { value: obj8.installConjureProjectForCollaborator(closure_0), done: false };
                      obj8 = closure_134_0(closure_134_2[18]);
                      return obj7;
                    }
                  }
                }
                c10 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else if (2 === c9) {
              c8 = 0;
              closure_134_26.delete(closure_0);
              throw closure_7;
            } else if (3 === c9) {
              const showError = platform.showError;
              const intl = closure_134_0(closure_134_2[20]).intl;
              showError(intl.string(closure_134_1(closure_134_2[21]).gMWZeG));
              c8 = 0;
              closure_134_26.delete(closure_0);
              c10 = 3;
              return { value: undefined, done: true };
            } else if (4 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                closure_134_26.delete(closure_0);
                c10 = 3;
                return { value, done: true };
              } else {
                c8 = 0;
                closure_134_26.delete(closure_0);
              }
            } else if (5 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                const result = value.promptPublishApproval(publishApprovalUrl);
              }
            } else if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            }
            if (null != tmp) {
              if (null != publishState) {
                if ("nothing_built" !== publishState) {
                  const status3 = tmp.input.status;
                  let safetyHold;
                  if (status3 != null) {
                    safetyHold = status3.safetyHold;
                  }
                  if (true !== safetyHold) {
                    publishApprovalUrl = null;
                    if (closure_134_18(closure_0)) {
                      publishApprovalUrl = closure_134_15.getPublishApprovalUrl(closure_0);
                    }
                    if (null != publishApprovalUrl) {
                      if (closure_134_13(tmp.project)) {
                        c9 = 5;
                        c10 = 1;
                        const obj12 = { value: closure_134_0(closure_134_2[28])(closure_134_2[27], closure_134_2.paths), done: false };
                        return obj12;
                      }
                    }
                    if (!closure_134_15.isProjectPublishing(closure_0)) {
                      const status2 = tmp.input.status;
                      let publishing;
                      if (status2 != null) {
                        publishing = status2.publishing;
                      }
                      if (true !== publishing) {
                        const obj14 = closure_134_0(closure_134_2[29]);
                        closure_9 = obj14.resolveConjurePublishAction(tmp.input);
                        const status4 = tmp.input.status;
                        const obj13 = { entryPoint, publishState, surface, installScope: tmp.project.install_scope };
                        surface = undefined;
                        const trackConjurePublishActionClicked = closure_134_0(closure_134_2[30]).trackConjurePublishActionClicked;
                        closure_134_0(closure_134_2[30]);
                        const tmp155 = closure_0;
                        if (status4 != null) {
                          surface = status4.surface;
                        }
                        if (surface == null) {
                          surface = null;
                        }
                        const result1 = trackConjurePublishActionClicked(tmp155, obj13);
                        if (null == closure_9.disabledReason) {
                          const obj5 = closure_134_0(closure_134_2[19]);
                          obj5.preparePublish(closure_0);
                          if (null == closure_9.confirmReason) {
                            c9 = 6;
                            c10 = 1;
                            const obj15 = { value: closure_134_29(closure_0, closure_9, closure_2, obj4), done: false };
                            return obj15;
                          } else {
                            platform.showPublishBlocked(closure_134_0(closure_134_2[31]).ConjurePublishBlockedReason.MISSING_MANAGE_CHANNELS, closure_9.confirmReason, () => {
                              const promise = closure_2_29(closure_1_0, closure_1_9, closure_1_2, closure_1_3);
                              promise.catch(() => {

                              });
                            });
                          }
                        } else {
                          platform.showPublishBlocked(closure_134_0(closure_134_2[31]).ConjurePublishBlockedReason.MISSING_MANAGE_SERVER, closure_9.disabledReason);
                        }
                      }
                    }
                  } else {
                    platform.showSafetyHold(closure_0);
                  }
                }
              }
            }
          }
        } catch (tmp127) {
          closure_7 = tmp127;
          if (0 === c8) {
            c10 = 3;
            throw tmp127;
          } else if (1 === tmp129) {
            c9 = 2;
          } else {
            c9 = 3;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
function continuePublish() {
  return obj(...arguments);
}
obj = function _continuePublish() {
  let projectPublishing;
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3) => {
    let c4;
    let platform;
    function startPublish() {
      return closure_1_22(...arguments);
    }
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    let closure_3 = arg3;
    if (c10 === 2) {
      c10 = 3;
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
      let c8;
      let closure_7;
      try {
        let closure_6;
        c10 = 2;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_5 = tmp4;
            c4 = undefined;
            platform = undefined;
            closure_6 = undefined;
            closure_7 = undefined;
            ({ guildId: c4, platform } = closure_2);
            const tmp53 = closure_1;
            if (!projectPublishing.isProjectPublishing(closure_0)) {
              if ("consent_then_publish" === tmp53.intent) {
                const requestConsent = platform.requestConsent;
                let f142034 = requestConsent;
                if (requestConsent == null) {
                  f142034 = (arg0) => closure_2_20(arg0, closure_1_4);
                }
                set.add(closure_0);
                c8 = 2;
                c9 = 3;
                c10 = 1;
                const obj4 = { value: f142034(closure_0), done: false };
                return obj4;
              } else {
                closure_7 = closure_134_19(closure_0, c4);
                if (null != closure_7) {
                  c9 = 4;
                  c10 = 1;
                  const obj5 = { value: startPublish(closure_7, closure_1, closure_2, closure_3), done: false };
                  return obj5;
                }
              }
            }
          }
        } else if (1 === c9) {
          c8 = 0;
          closure_134_26.delete(closure_0);
          throw closure_7;
        } else if (2 === c9) {
          closure_6 = "failed";
          c8 = 0;
          closure_134_26.delete(closure_0);
          if ("failed" === closure_6) {
            const showError = platform.showError;
            const intl = closure_134_0(closure_134_2[20]).intl;
            showError(intl.string(closure_134_1(closure_134_2[21]).gMWZeG));
            c10 = 3;
            const obj6 = { value: undefined, done: true };
            return obj6;
          } else {
            c10 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else if (3 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            closure_134_26.delete(closure_0);
            c10 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_6 = value;
            c8 = 1;
          }
        } else if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          obj = { value, done: true };
          return obj;
        }
        c10 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp45) {
        closure_7 = tmp45;
        if (0 === c8) {
          c10 = 3;
          throw tmp45;
        } else if (1 === tmp47) {
          c9 = 1;
        } else {
          c9 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
let ConjureProjectStore = ConjureProjectStore_mod;
({ canPublishProject: closure_12, isProjectOwner: map1 } = ConjureProjectStore);
ConjureProjectStore = ConjureProjectStore_mod;
const Permissions = Constants.Permissions;
let context = react.createContext(null);
const set = new Set();
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishAction.tsx");

export default function useConjurePublishAction(arg0, arg1) {
  let appChannelId;
  let appChannelName;
  let appChannelPending;
  let approvalUrl;
  let botInGuild;
  let canManageGuild;
  let closure_0;
  let failure;
  let guildId;
  let guildName;
  let installScope;
  let integrationStatus;
  let memo;
  let ownerInstallMissing;
  let project;
  let publishing;
  let status;
  let tmp25;
  let usesAppChannels;
  let viewerCanPublish;
  _require = arg0;
  context = arg1;
  obj = guildId;
  if (arg1 == null) {
    context = guildId.useContext(memo);
  }
  let guildId1;
  if (context != null) {
    guildId1 = context.guildId;
  }
  if (guildId1 == null) {
    guildId1 = null;
  }
  const tmp3 = _require;
  let obj2 = require("get initialized");
  const items = [usesAppChannels, botInGuild, appChannelPending, guildName, integrationStatus, canManageGuild, appChannelName, status, installScope];
  const items1 = [arg0, guildId1];
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    let appChannelId;
    let flag3;
    let flag4;
    let flag5;
    let ownerInstallMissing;
    let prop;
    let publishApprovalUrl;
    let publishFailure;
    let tmp11;
    let tmp2 = null;
    if (null != closure_0) {
      tmp2 = null;
      if (null != guildId1) {
        tmp2 = readPublishSubject(tmp, tmp3);
      }
    }
    obj = { viewerCanPublish: null != tmp2 && authStore2(tmp2.project), ownerInstallMissing: true === ownerInstallMissing, project, guildId, appChannelId, publishing: tmp11, failure: publishFailure, approvalUrl: publishApprovalUrl, installScope, status, integrationStatus, guildName, appChannelName, appChannelPending: flag3, canManageGuild, allowableBotPermissions: prop, canManageChannels, usesAppChannels: flag4, botInGuild, liveNameOutdated: flag5 };
    ownerInstallMissing = undefined;
    if (tmp2 != null) {
      ownerInstallMissing = tmp2.ownerInstallMissing;
    }
    project = undefined;
    if (tmp2 != null) {
      project = tmp2.project;
    }
    if (project == null) {
      project = null;
    }
    guildId = undefined;
    if (tmp2 != null) {
      guildId = tmp2.guildId;
    }
    if (guildId == null) {
      guildId = null;
    }
    appChannelId = undefined;
    if (tmp2 != null) {
      appChannelId = tmp2.appChannelId;
    }
    if (appChannelId == null) {
      appChannelId = null;
    }
    tmp11 = null != tmp;
    if (tmp11) {
      let flag = false;
      const obj2 = ConjurePublishStatusStore;
      if (null != ConjurePublishStatusStore.getPublishApprovalUrl(closure_0)) {
        const publishProgress = obj2.getPublishProgress(tmp);
        let stage;
        if (publishProgress != null) {
          stage = publishProgress.stage;
        }
        flag = null == stage || "preparing" === stage || "approval" === stage;
        const tmp14 = null == stage || "preparing" === stage || "approval" === stage;
      }
      let tmp15 = !flag;
      if (tmp15) {
        let isProjectPublishingResult = ConjurePublishStatusStore.isProjectPublishing(tmp);
        const obj3 = ConjurePublishStatusStore;
        if (!isProjectPublishingResult) {
          const publishStatus = obj3.getPublishStatus(tmp);
          let publishing;
          if (publishStatus != null) {
            publishing = publishStatus.publishing;
          }
          isProjectPublishingResult = true === publishing;
        }
        tmp15 = isProjectPublishingResult;
      }
      tmp11 = tmp15;
    }
    publishFailure = null;
    if (null != closure_0) {
      publishFailure = ConjurePublishStatusStore.getPublishFailure(tmp);
    }
    publishApprovalUrl = null;
    if (null != closure_0) {
      let flag2 = false;
      const obj4 = ConjurePublishStatusStore;
      if (null != ConjurePublishStatusStore.getPublishApprovalUrl(closure_0)) {
        const publishProgress1 = obj4.getPublishProgress(tmp);
        let stage1;
        if (publishProgress1 != null) {
          stage1 = publishProgress1.stage;
        }
        flag2 = null == stage1 || "preparing" === stage1 || "approval" === stage1;
        const tmp24 = null == stage1 || "preparing" === stage1 || "approval" === stage1;
      }
      publishApprovalUrl = null;
      if (flag2) {
        publishApprovalUrl = ConjurePublishStatusStore.getPublishApprovalUrl(tmp);
      }
    }
    installScope = undefined;
    if (tmp2 != null) {
      installScope = tmp2.input.installScope;
    }
    if (installScope == null) {
      installScope = null;
    }
    status = undefined;
    if (tmp2 != null) {
      status = tmp2.input.status;
    }
    if (status == null) {
      status = null;
    }
    integrationStatus = undefined;
    if (tmp2 != null) {
      integrationStatus = tmp2.input.integrationStatus;
    }
    if (integrationStatus == null) {
      integrationStatus = null;
    }
    guildName = undefined;
    if (tmp2 != null) {
      guildName = tmp2.input.guildName;
    }
    if (guildName == null) {
      guildName = null;
    }
    appChannelName = undefined;
    if (tmp2 != null) {
      appChannelName = tmp2.input.appChannelName;
    }
    if (appChannelName == null) {
      appChannelName = null;
    }
    flag3 = undefined;
    if (tmp2 != null) {
      flag3 = tmp2.input.appChannelPending;
    }
    if (flag3 == null) {
      flag3 = false;
    }
    canManageGuild = undefined;
    if (tmp2 != null) {
      canManageGuild = tmp2.input.canManageGuild;
    }
    if (canManageGuild == null) {
      canManageGuild = null;
    }
    prop = undefined;
    if (tmp2 != null) {
      prop = tmp2.input.allowableBotPermissions;
    }
    if (prop == null) {
      prop = null;
    }
    canManageChannels = undefined;
    if (tmp2 != null) {
      canManageChannels = tmp2.input.canManageChannels;
    }
    if (canManageChannels == null) {
      canManageChannels = null;
    }
    flag4 = undefined;
    if (tmp2 != null) {
      flag4 = tmp2.input.usesAppChannels;
    }
    if (flag4 == null) {
      flag4 = false;
    }
    botInGuild = undefined;
    if (tmp2 != null) {
      botInGuild = tmp2.input.botInGuild;
    }
    if (botInGuild == null) {
      botInGuild = null;
    }
    flag5 = undefined;
    if (tmp2 != null) {
      flag5 = tmp2.input.liveNameOutdated;
    }
    if (flag5 == null) {
      flag5 = false;
    }
    return obj;
  }, items1);
  ({ publishing, approvalUrl, project } = stateFromStoresObject);
  guildId = stateFromStoresObject.guildId;
  installScope = stateFromStoresObject.installScope;
  status = stateFromStoresObject.status;
  integrationStatus = stateFromStoresObject.integrationStatus;
  guildName = stateFromStoresObject.guildName;
  appChannelName = stateFromStoresObject.appChannelName;
  appChannelPending = stateFromStoresObject.appChannelPending;
  canManageGuild = stateFromStoresObject.canManageGuild;
  const allowableBotPermissions = stateFromStoresObject.allowableBotPermissions;
  let canManageChannels = stateFromStoresObject.canManageChannels;
  usesAppChannels = stateFromStoresObject.usesAppChannels;
  botInGuild = stateFromStoresObject.botInGuild;
  const liveNameOutdated = stateFromStoresObject.liveNameOutdated;
  const items2 = [project, installScope, status, integrationStatus, guildName, appChannelName, appChannelPending, canManageGuild, allowableBotPermissions, canManageChannels, usesAppChannels, botInGuild, liveNameOutdated];
  ({ viewerCanPublish, ownerInstallMissing, failure, appChannelId } = stateFromStoresObject);
  memo = obj.useMemo(() => {
    let tmp = null;
    if (null != project) {
      tmp = { installScope, status, integrationStatus, guildName, appChannelName, appChannelPending, canManageGuild, allowableBotPermissions, canManageChannels, usesAppChannels, botInGuild, liveNameOutdated };
      obj = { installScope, status, integrationStatus, guildName, appChannelName, appChannelPending, canManageGuild, allowableBotPermissions, canManageChannels, usesAppChannels, botInGuild, liveNameOutdated };
    }
    return tmp;
  }, items2);
  let publishState;
  if (memo != null) {
    const status2 = memo.status;
    if (status2 != null) {
      publishState = status2.publishState;
    }
  }
  if (publishState == null) {
    publishState = null;
  }
  let installScope1;
  if (memo != null) {
    installScope1 = memo.installScope;
  }
  let tmp9 = "guild" === installScope1;
  if (tmp9) {
    const status3 = memo.status;
    let surface;
    if (status3 != null) {
      surface = status3.surface;
    }
    tmp9 = "bot" === surface;
  }
  let closure_19 = tmp9;
  let id;
  const useEffect = obj.useEffect;
  if (project != null) {
    id = project.id;
  }
  const items3 = [id, guildId, tmp9, publishState];
  const effect = useEffect(() => {
    isConjureLiveResult = null != project;
    const tmp = project;
    if (isConjureLiveResult) {
      isConjureLiveResult = null != guildId;
    }
    if (isConjureLiveResult) {
      isConjureLiveResult = closure_19;
    }
    if (isConjureLiveResult) {
      isConjureLiveResult = null != publishState;
    }
    if (isConjureLiveResult) {
      obj = ConjurePublishTypes;
      isConjureLiveResult = obj.isConjureLive(publishState);
    }
    if (isConjureLiveResult) {
      const fetchProfile = UserActionCreators.fetchProfile;
      UserActionCreators;
      const obj2 = conjureAppInServer;
      const profile = fetchProfile(obj2.conjureProductionBotUserId(tmp), { withMutualGuilds: true });
      profile.catch(f100074);
    }
  }, items3);
  let application_id;
  if (project != null) {
    application_id = project.application_id;
  }
  if (application_id == null) {
    application_id = null;
  }
  let isConjureLiveResult = null != publishState;
  if (isConjureLiveResult) {
    const tmp3Result = tmp3(guildId1[33]);
    isConjureLiveResult = tmp3Result.isConjureLive(publishState);
  }
  obj = isConjureLiveResult;
  const items4 = [application_id, isConjureLiveResult];
  const effect1 = obj.useEffect(() => {
    const tmp2 = null != application_id && isConjureLiveResult && null == ApplicationStore.getApplication(tmp) && !ApplicationStore.isFetchingApplication(tmp);
    if (tmp2) {
      obj = ApplicationActionCreators;
      const application = obj.fetchApplication(tmp);
      application.catch(() => {

      });
    }
  }, items4);
  const items5 = [memo];
  const memo1 = obj.useMemo(() => {
    let conjurePublishAction = null;
    if (null != memo) {
      obj = conjurePublishAction2;
      conjurePublishAction = obj.resolveConjurePublishAction(tmp);
    }
    return conjurePublishAction;
  }, items5);
  let tmp19 = null;
  const tmp18 = context(guildId1[34]);
  if (publishing) {
    tmp19 = arg0;
  }
  let stringResult = tmp18(tmp19);
  const items6 = [arg0, context];
  if (null != context) {
    if (null != memo) {
      if (null != memo1) {
        let obj3 = { canPublish: viewerCanPublish, publishing, awaitingApproval: null != approvalUrl, ownerInstallMissing };
        const tmp3Result2 = tmp3(guildId1[29]);
        const result = tmp3Result2.conjurePublishButtonState(memo, obj3);
        if ("hidden" === result) {
          return null;
        } else {
          let label;
          if (null == approvalUrl) {
            label = memo1.label;
          } else {
            const intl = tmp3(tmp4[20]).intl;
            label = intl.string(tmp17(tmp4[21]).qru9M5);
          }
          let obj4 = { state: result, status: memo.status, guildId, appChannelId, failure: tmp25, showsProgress: null != stringResult, label, disabled: publishing, run: tmp21 };
          const merged = Object.assign(memo1);
          tmp25 = null;
          if (!publishing) {
            tmp25 = failure;
          }
          if (publishing) {
            if (stringResult == null) {
              const intl2 = tmp3(tmp4[20]).intl;
              stringResult = intl2.string(tmp17(tmp4[21]).Rhx0rn);
            }
            label = stringResult;
          }
          if (!publishing) {
            let flag = true;
            publishing = true === context.busy;
          }
          return obj4;
        }
      }
    }
  }
  return null;
};
export const ConjurePublishActionContext = context;
export function publishGuildId(project, fallbackGuildId) {
  let tmp = null;
  if ("guild" === project.install_scope) {
    let guild_id = project.guild_id;
    if (guild_id == null) {
      guild_id = fallbackGuildId;
    }
    tmp = guild_id;
  }
  return tmp;
}
export function isConjureLiveNameOutdated(application_id) {
  obj = ConjureProjectTypes;
  if (obj.usesPreviewApp(application_id)) {
    const application = ApplicationStore.getApplication(application_id.application_id);
    let name;
    if (application != null) {
      name = application.name;
    }
    return null != name && name !== application_id.name;
  } else {
    return false;
  }
}
export { approvalPending };
export function isConjureProjectPublishing(id) {
  let flag = false;
  if (null != ConjurePublishStatusStore.getPublishApprovalUrl(id)) {
    const publishProgress = obj.getPublishProgress(id);
    let stage;
    if (publishProgress != null) {
      stage = publishProgress.stage;
    }
    flag = null == stage || "preparing" === stage || "approval" === stage;
    const tmp3 = null == stage || "preparing" === stage || "approval" === stage;
  }
  let tmp4 = !flag;
  if (tmp4) {
    let isProjectPublishingResult = obj.isProjectPublishing(id);
    if (!isProjectPublishingResult) {
      const publishStatus = obj.getPublishStatus(id);
      let publishing;
      if (publishStatus != null) {
        publishing = publishStatus.publishing;
      }
      isProjectPublishingResult = true === publishing;
    }
    tmp4 = isProjectPublishingResult;
  }
  return tmp4;
}
export { requestConjureInstallConsent };
export { waitForAppChannel };
export { runConjurePublishAction };
