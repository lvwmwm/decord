// Module ID: 12177
// Function ID: 12178
// Name: validateConjureAppFrame
// Dependencies: [2174, 5552, 5250, 1071, 8071, 5581, 12178, 5583, 7965, 2]
// Exports: default, isUserScopedConjureApplication, isVoiceChannelInFrameGuild

// Module 12177 (validateConjureAppFrame)
import Constants from "Constants" /* 1071 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import isConjureApplicationDefault from "isConjureApplication" /* 5583 */;
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 8071 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 12178 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

let tmp;
const RPCErrorDefault = tmp(7965);
const RPCErrors = Constants.RPCErrors;
let result = size.fileFinishedImporting("modules/rpc/helpers/validateConjureAppFrame.tsx");

export default function validateConjureAppFrame(arg0) {
  const tmp3 = validateEmbeddedAppFrameDefault(arg0);
  if (isConjureApplicationDefault(tmp3.frame.applicationId)) {
    return tmp3;
  } else {
    const self = this;
    const self2 = this;
    const obj = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
    const tmp6 = new RPCErrorDefault(obj, "Only a Conjure app can use this API");
    throw tmp6;
  }
};
export const isConjureApplication = isConjureApplicationDefault;
export function isUserScopedConjureApplication(applicationId) {
  const result = ConjureProjectStore.findProjectByApplicationId(applicationId);
  if (null != result) {
    return "user" === result.install_scope;
  } else {
    const application = ApplicationStore.getApplication(applicationId);
    let prop;
    if (application != null) {
      prop = application.integrationTypesConfig;
    }
    const result1 = null != prop && application.supportsIntegrationTypes(ApplicationIntegrationType.ApplicationIntegrationType.USER_INSTALL) && !application.supportsIntegrationTypes(ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL);
    return result1;
  }
}
export function isVoiceChannelInFrameGuild(surface, channelId) {
  let guildId;
  if (surface.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY) {
    guildId = surface.surface.guildId;
  }
  const channel = ChannelStore.getChannel(channelId);
  const tmp2 = null != guildId && null != channel && channel.isGuildVocal() && channel.getGuildId() === guildId;
  return tmp2;
}
