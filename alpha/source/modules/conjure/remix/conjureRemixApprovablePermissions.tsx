// Module ID: 10667
// Function ID: 10668
// Name: conjureRemixApprovablePermissions
// Dependencies: [2169, 5402, 7862, 2]
// Exports: conjureRemixPublicApplicationId, default

// Module 10667 (conjureRemixApprovablePermissions)
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 7862 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixApprovablePermissions.tsx");

export default function conjureRemixApprovablePermissions(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let application_id = null;
  const obj = ConjureProjectStore;
  if (null != project) {
    application_id = null;
    if (null == project.guild_ids) {
      application_id = null;
      if (null != project.guild_id) {
        application_id = project.application_id;
      }
    }
  }
  if (null == application_id) {
    const integrationStatus = obj.getIntegrationStatus(arg0);
    let prop;
    if (integrationStatus != null) {
      prop = integrationStatus.approvable_bot_permissions;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  } else {
    let application = null;
    const obj3 = ApplicationStore;
    if (ApplicationStore.isHydrated(application_id)) {
      application = obj3.getApplication(application_id);
    }
    if (null == application) {
      return null;
    } else {
      const integrationTypesConfig = application.integrationTypesConfig;
      let oauth2InstallParams;
      if (integrationTypesConfig != null) {
        const tmp6 = integrationTypesConfig[ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL];
        if (tmp6 != null) {
          oauth2InstallParams = tmp6.oauth2InstallParams;
        }
      }
      if (oauth2InstallParams == null) {
        oauth2InstallParams = application.installParams;
      }
      let permissions;
      if (oauth2InstallParams != null) {
        permissions = oauth2InstallParams.permissions;
      }
      let str2 = "0";
      if (null != permissions) {
        str2 = "0";
        const obj2 = /^\d+$/;
        if (obj2.test(permissions)) {
          str2 = permissions;
        }
      }
      return str2;
    }
  }
};
export function conjureRemixPublicApplicationId(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let application_id = null;
  if (null != project) {
    application_id = null;
    if (null == project.guild_ids) {
      application_id = null;
      if (null != project.guild_id) {
        application_id = project.application_id;
      }
    }
  }
  return application_id;
}
