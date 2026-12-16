// Module ID: 12400
// Function ID: 12401
// Name: AppLauncherUtils
// Dependencies: [109, 5, 10048, 2149, 12401, 1071, 6800, 5315, 1114, 2158, 5502, 7978, 12402, 1382, 2124, 8388, 11342, 8725, 6133, 5738, 1417, 12371, 12403, 8386, 12404, 2]
// Exports: appLauncherShowsRecommendations, ensureRecommendationSectionsOnlyContainActivities, executeAppLauncherCommand, formatPrimaryEntryPointCommandName, getApplicationDetails, getConjureProjectId, getEmbeddedActivityConfig, getInstallAppProps, getInstallAppPropsFromProfileApplication, getInstallableApplication, getSectionDescription, getSectionName, getShelfBadgeNameIfActive, isActivityApp, isAppAvailableInAppLauncher, isApplicationAdSupported, isApplicationMonetizedWithIAP, isConjureAppWithoutIcon, isPartnerApplication, isPromotedApplication, isRealApplication

// Module 12400 (AppLauncherUtils)
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1417 */;
import Server from "Server" /* 2124 */;
import EmbeddedSurfaceUtils from "EmbeddedSurfaceUtils" /* 2158 */;
import MessageConstants from "MessageConstants" /* 5315 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5502 */;
import ApplicationCommandConstants from "ApplicationCommandConstants" /* 6800 */;
import ApplicationFlagUtils from "ApplicationFlagUtils" /* 7978 */;
import ApplicationCommandUtils from "ApplicationCommandUtils" /* 8386 */;
import AppLauncherTypes from "AppLauncherTypes" /* 12371 */;
import getPlatformDefault from "getPlatform" /* 12402 */;
import ApplicationDirectoryCollectionItemType from "ApplicationDirectoryCollectionItemType" /* 12403 */;
import ApplicationInstallUtils from "ApplicationInstallUtils" /* 12404 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationCommandIndexStore from "ApplicationCommandIndexStore" /* 10048 */;
import ApplicationRecord from "ApplicationRecord" /* 2149 */;
import AppLauncherStore from "AppLauncherStore" /* 12401 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let maxSizeCallback, sectionName;

function getShelfBadgeTypeIfActive(application) {
  let tmp2 = null;
  if (application.id !== BuiltInSectionId.BUILT_IN) {
    let result = application.id !== tmp.BUILT_IN;
    if (result) {
      const obj = EmbeddedSurfaceUtils;
      result = obj.supportsEmbeddedSurface(application, EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
    }
    tmp2 = null;
    if (result) {
      tmp2 = application instanceof ApplicationRecord ? application.embeddedActivityConfig : application.embedded_activity_config;
    }
  }
  let tmp7;
  if (tmp2 != null) {
    const client_platform_config = tmp2.client_platform_config;
    const tmp10 = getPlatformDefault;
    const obj2 = PlatformUtils;
    tmp7 = client_platform_config[tmp10(undefined, obj2.getOS(obj2))];
  }
  const timestamp = Date.now();
  let label_until;
  if (tmp7 != null) {
    label_until = tmp7.label_until;
  }
  if (null != label_until) {
    const _Date = Date;
    if (timestamp < Date.parse(tmp7.label_until)) {
      let label_from;
      if (tmp7 != null) {
        label_from = tmp7.label_from;
      }
      if (null != label_from) {
        let NONE;
        const _Date2 = Date;
        if (timestamp > Date.parse(tmp7.label_from)) {
          let label_type;
          if (tmp7 != null) {
            label_type = tmp7.label_type;
          }
          if (label_type == null) {
            label_type = Server.EmbeddedActivityLabelTypes.NONE;
          }
          NONE = label_type;
        }
        return NONE;
      }
    }
  }
  NONE = Server.EmbeddedActivityLabelTypes.NONE;
}
let closure_3 = ["fakeAppIconURL"];
const ApplicationFlags = Constants.ApplicationFlags;
const BuiltInSectionId = ApplicationCommandConstants.BuiltInSectionId;
const MessageSendLocation = MessageConstants.MessageSendLocation;
let obj = { id: BuiltInSectionId.BUILT_IN };
let result = size.fileFinishedImporting("modules/app_launcher/utils/AppLauncherUtils.tsx");

export const FAKE_BUILT_IN_APP = obj;
export function isRealApplication(application) {
  return application.id !== BuiltInSectionId.BUILT_IN;
}
export function getConjureProjectId(conjureProjectId) {
  return conjureProjectId instanceof ApplicationRecord ? conjureProjectId.conjureProjectId : conjureProjectId.conjure_project_id;
}
export function isConjureAppWithoutIcon(icon, arg1) {
  let tmp = null == icon.icon;
  if (tmp) {
    let tmp3 = icon instanceof ApplicationRecord ? icon.conjureProjectId : icon.conjure_project_id;
    if (tmp3 == null) {
      tmp3 = arg1;
    }
    tmp = null != tmp3;
  }
  return tmp;
}
export function getSectionName(FAKE_BUILT_IN_APP) {
  let name;
  if (FAKE_BUILT_IN_APP.id !== BuiltInSectionId.BUILT_IN) {
    name = FAKE_BUILT_IN_APP.name;
  } else {
    const intl = intl4.intl;
    name = intl.string(intl4.t.UB2gG2);
  }
  return name;
}
export function getSectionDescription(FAKE_BUILT_IN_APP) {
  let description;
  if (FAKE_BUILT_IN_APP.id !== BuiltInSectionId.BUILT_IN) {
    description = FAKE_BUILT_IN_APP.description;
  } else {
    const intl = intl4.intl;
    description = intl.string(intl4.t.X9fusn);
  }
  return description;
}
export function isActivityApp(application) {
  let result = application.id !== BuiltInSectionId.BUILT_IN;
  if (result) {
    const obj = EmbeddedSurfaceUtils;
    result = obj.supportsEmbeddedSurface(application, EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
  }
  return result;
}
export function isPartnerApplication(application) {
  let hasApplicationFlagResult = application.id !== BuiltInSectionId.BUILT_IN;
  if (hasApplicationFlagResult) {
    const obj = ApplicationFlagUtils;
    hasApplicationFlagResult = obj.hasApplicationFlag(application, ApplicationFlags.PARTNER);
  }
  return hasApplicationFlagResult;
}
export function isPromotedApplication(FAKE_BUILT_IN_APP2) {
  let hasApplicationFlagResult = FAKE_BUILT_IN_APP2.id !== BuiltInSectionId.BUILT_IN;
  if (hasApplicationFlagResult) {
    const obj = ApplicationFlagUtils;
    hasApplicationFlagResult = obj.hasApplicationFlag(FAKE_BUILT_IN_APP2, ApplicationFlags.PROMOTED);
  }
  return hasApplicationFlagResult;
}
export { getShelfBadgeTypeIfActive };
export function getShelfBadgeNameIfActive(application) {
  const tmp = getShelfBadgeTypeIfActive(application);
  if (Server.EmbeddedActivityLabelTypes.NEW === tmp) {
    return "New";
  } else if (Server.EmbeddedActivityLabelTypes.UPDATED === tmp) {
    return "Updated";
  } else {
    return "";
  }
}
export function getEmbeddedActivityConfig(id) {
  let tmp2 = null;
  if (id.id !== BuiltInSectionId.BUILT_IN) {
    let result = id.id !== tmp.BUILT_IN;
    if (result) {
      const obj = EmbeddedSurfaceUtils;
      result = obj.supportsEmbeddedSurface(id, EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
    }
    tmp2 = null;
    if (result) {
      tmp2 = id instanceof ApplicationRecord ? id.embeddedActivityConfig : id.embedded_activity_config;
    }
  }
  return tmp2;
}
export function executeAppLauncherCommand(arg0) {
  let commandOrigin;
  let context;
  ({ command: require, optionValues: importDefault, context } = arg0);
  ({ commandTargetId: closure_3, maxSizeCallback: _objectWithoutProperties, sectionName: _asyncToGenerator, commandOrigin } = arg0);
  if (commandOrigin === undefined) {
    const tmp = require;
    commandOrigin = require("ApplicationCommandTypes").CommandOrigin.APPLICATION_LAUNCHER;
  }
  const channel = context.channel;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let commandTargetId;
    let intl;
    let intl2;
    let intl3;
    if (commandOrigin === 2) {
      commandOrigin = 3;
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
        let _false;
        let optionValues;
        commandOrigin = 2;
        if (0 === sectionName) {
          if (arg0 === 1) {
            commandOrigin = 3;
            throw value;
          } else if (arg0 === 2) {
            commandOrigin = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            context = tmp;
            _false = undefined;
            optionValues = undefined;
            maxSizeCallback = 1;
            const obj4 = { command: _false, optionValues, context, commandTargetId, maxSizeCallback, commandOrigin, sectionName, source: submitCommand.entrypoint() };
            const tmp63 = require("executeCommand");
            sectionName = 2;
            commandOrigin = 1;
            const obj5 = { value: tmp63(obj4), done: false };
            return obj5;
          }
        } else if (1 === sectionName) {
          maxSizeCallback = 0;
          context = commandTargetId;
          const obj6 = {
            title: intl.string(_false(context[8]).t["aHO//m"]),
            body: intl2.string(_false(context[8]).t.kuzKHK),
            confirmText: intl3.string(_false(context[8]).t["5911Lb"]),
            onConfirm() {
                    return closure_1_8();
                  },
            isDismissable: false
          };
          const show = require("AlertActionCreators").show;
          const tmp22 = require("AlertActionCreators");
          intl = _false(context[8]).intl;
          intl2 = _false(context[8]).intl;
          intl3 = _false(context[8]).intl;
          show(obj6);
          throw context;
        } else if (arg0 === 1) {
          commandOrigin = 3;
          throw value;
        } else if (arg0 === 2) {
          maxSizeCallback = 0;
          commandOrigin = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          _false = value;
          if (_false.inputType === _false(context[15]).ApplicationCommandInputType.BUILT_IN_TEXT) {
            if (null != _false) {
              if (null != context.channel) {
                const obj8 = require("MessageParser");
                optionValues = obj8.parse(channel, _false.content);
                const tts = _false.tts;
                _false = tts;
                const tmp59 = optionValues;
                if (tts == null) {
                  _false = false;
                }
                tmp59.tts = _false;
                const obj = require("MessageActionCreators");
                const obj9 = { location: constants.APP_COMMAND };
                obj.sendMessage(context.channel.id, optionValues, true, obj9);
              }
            }
          }
          maxSizeCallback = 0;
          commandOrigin = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp37) {
        commandTargetId = tmp37;
        if (0 === maxSizeCallback) {
          commandOrigin = 3;
          throw tmp37;
        } else {
          sectionName = 1;
        }
      }
    }
  });
  function submitCommand() {
    return closure_0(...arguments);
  }
  return submitCommand();
}
export function getApplicationDetails(id) {
  let getApplicationIconURL;
  let intl;
  let intl2;
  let obj7;
  let obj8;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let fakeAppIconURL = obj.fakeAppIconURL;
  const tmp2 = _objectWithoutProperties(obj, closure_3);
  if (id.id !== BuiltInSectionId.BUILT_IN) {
    const obj2 = { iconURL: getApplicationIconURL(obj7), name: null, description: null };
    obj7 = {};
    getApplicationIconURL = AvatarUtilsDefault.getApplicationIconURL;
    AvatarUtilsDefault;
    const merged = Object.assign(tmp2);
    ({ id: obj4.id, icon: obj4.icon } = id);
    ({ name: obj3.name, description: obj3.description } = id);
    obj8 = obj2;
  } else {
    if (fakeAppIconURL == null) {
      fakeAppIconURL = null;
    }
    obj8 = { iconURL: fakeAppIconURL, name: intl.string(intl4.t.UB2gG2), description: intl2.string(intl4.t.X9fusn) };
    intl = intl4.intl;
    intl2 = intl4.intl;
  }
  return obj8;
}
export function isApplicationMonetizedWithIAP(application) {
  return application.id !== BuiltInSectionId.BUILT_IN && (application instanceof ApplicationRecord ? application.isMonetized : application.is_monetized);
}
export function isApplicationAdSupported(application) {
  let tmp2 = null;
  if (application.id !== BuiltInSectionId.BUILT_IN) {
    let result = application.id !== tmp.BUILT_IN;
    if (result) {
      const obj = EmbeddedSurfaceUtils;
      result = obj.supportsEmbeddedSurface(application, EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
    }
    tmp2 = null;
    if (result) {
      tmp2 = application instanceof ApplicationRecord ? application.embeddedActivityConfig : application.embedded_activity_config;
    }
  }
  return null != tmp2 && tmp2.displays_advertisements;
}
export function appLauncherShowsRecommendations(entrypoint) {
  return entrypoint === AppLauncherTypes.AppLauncherEntrypoint.TEXT;
}
export function formatPrimaryEntryPointCommandName(displayName) {
  let str = "";
  if (null != displayName) {
    const charAtResult = displayName.charAt(0);
    const toLocaleUpperCaseResult = charAtResult.toLocaleUpperCase();
    const sum = toLocaleUpperCaseResult + displayName.slice(1);
    str = sum.replaceAll("_", " ");
  }
  return str;
}
export function ensureRecommendationSectionsOnlyContainActivities(stateFromStores1) {
  let constants;
  let tmp3;
  const items = [];
  const iter = stateFromStores1[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let prop = nextResult.application_directory_collection_items;
    let tmp2 = nextResult;
    let found = prop.filter((type) => {
      let tmp3 = type.type === ApplicationDirectoryCollectionItemType.ApplicationDirectoryCollectionItemType.APPLICATION;
      if (tmp3) {
        const application = type.application;
        let result = application.id !== constants.BUILT_IN;
        if (result) {
          const tmpResult = EmbeddedSurfaceUtils;
          result = tmpResult.supportsEmbeddedSurface(application, tmp(tmp2[10]).EmbeddedSurfaceType.MAIN);
        }
        tmp3 = result;
      }
      return tmp3;
    });
    if (0 !== found.length) {
      let obj = { application_directory_collection_items: tmp3 };
      let push = items.push;
      let merged = Object.assign(tmp2);
      let arr = push(obj);
    }
    continue;
  }
  return items;
}
export function getInstallAppPropsFromProfileApplication(application) {
  return { applicationId: application.id, customInstallUrl: application.customInstallUrl, installParams: application.installParams, integrationTypesConfig: application.integrationTypesConfig };
}
export function getInstallableApplication(application) {
  let tmp2;
  const obj = { applicationId: application.id, customInstallUrl: null, installParams: null, integrationTypesConfig: null };
  const tmp = ApplicationRecord;
  if (application instanceof ApplicationRecord) {
    ({ customInstallUrl: obj.customInstallUrl, installParams: obj.installParams, integrationTypesConfig: obj.integrationTypesConfig } = application);
    tmp2 = obj;
  } else {
    ({ custom_install_url: obj.customInstallUrl, install_params: obj.installParams, integration_types_config: obj.integrationTypesConfig } = application);
    tmp2 = obj;
  }
  const obj2 = { id: application.id, conjureProjectId: application instanceof tmp ? application.conjureProjectId : application.conjure_project_id };
  const merged = Object.assign(tmp2);
  return obj2;
}
export function getInstallAppProps(application) {
  let tmp;
  const obj = { applicationId: application.id, customInstallUrl: null, installParams: null, integrationTypesConfig: null };
  if (application instanceof ApplicationRecord) {
    ({ customInstallUrl: obj.customInstallUrl, installParams: obj.installParams, integrationTypesConfig: obj.integrationTypesConfig } = application);
    tmp = obj;
  } else {
    ({ custom_install_url: obj.customInstallUrl, install_params: obj.installParams, integration_types_config: obj.integrationTypesConfig } = application);
    tmp = obj;
  }
  return tmp;
}
export function isAppAvailableInAppLauncher(id, arg1) {
  let guildState = null;
  if (null != arg1) {
    guildState = ApplicationCommandIndexStore.getGuildState(arg1);
  }
  let result = null != guildState;
  if (result) {
    const obj = ApplicationCommandUtils;
    result = obj.hasCommandIndexForApp(id.id, guildState);
  }
  const obj2 = ApplicationInstallUtils;
  const tmp6 = obj2.isAppUserInstallable(id) || result;
  return tmp6;
}
