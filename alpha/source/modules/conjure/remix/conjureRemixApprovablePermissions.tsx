// Module ID: 10822
// Function ID: 10823
// Name: conjureRemixApprovablePermissions
// Dependencies: [2171, 5425, 5426, 7891, 2]
// Exports: conjureRemixPublicApplicationId, default

// Module 10822 (conjureRemixApprovablePermissions)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 7891 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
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
