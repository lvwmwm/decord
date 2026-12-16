// Module ID: 10755
// Function ID: 10756
// Name: conjureRemixApprovablePermissions
// Dependencies: [2170, 5372, 5373, 7834, 2]
// Exports: conjureRemixPublicApplicationId, default

// Module 10755 (conjureRemixApprovablePermissions)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5373 */;
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 7834 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5372 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixApprovablePermissions.tsx");

export default function conjureRemixApprovablePermissions(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let application_id = null;
  const obj = ConjureProjectStore;
  if (null != project) {
    application_id = null;
    const obj2 = ConjureProjectTypes;
    if (!obj2.isFullConjureProjectRecord(project)) {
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
    const obj4 = ApplicationStore;
    if (ApplicationStore.isHydrated(application_id)) {
      application = obj4.getApplication(application_id);
    }
    if (null == application) {
      return null;
    } else {
      const integrationTypesConfig = application.integrationTypesConfig;
      let oauth2InstallParams;
      if (integrationTypesConfig != null) {
        const tmp8 = integrationTypesConfig[ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL];
        if (tmp8 != null) {
          oauth2InstallParams = tmp8.oauth2InstallParams;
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
        const obj3 = /^\d+$/;
        if (obj3.test(permissions)) {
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
    const obj = ConjureProjectTypes;
    if (!obj.isFullConjureProjectRecord(project)) {
      application_id = null;
      if (null != project.guild_id) {
        application_id = project.application_id;
      }
    }
  }
  return application_id;
}
