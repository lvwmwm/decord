// Module ID: 6271
// Function ID: 6272
// Name: InAppNavigationRecord
// Dependencies: [1412, 1071, 6272, 1081, 6282, 2]

// Module 6271 (InAppNavigationRecord)
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import QuestConstants from "QuestConstants" /* 6272 */;
import UserSettingsURLUtils from "UserSettingsURLUtils" /* 6282 */;
import Record from "Record" /* 1412 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const RewardFilterTypes = QuestConstants.RewardFilterTypes;
const UserSettingsPath = UserSettingsConstants.UserSettingsPath;
const InAppNavigationType = { SHOP: "SHOP", SHOP_ORBS_TAB: "SHOP_ORBS_TAB", NITRO_HOME: "NITRO_HOME", QUEST_HOME: "QUEST_HOME", QUEST_ORBS: "QUEST_ORBS", APPS_HOME: "APPS_HOME", SETTINGS: "SETTINGS", PLAYGROUND: "PLAYGROUND", CONJURE_HOME: "CONJURE_HOME", CONJURE_PROJECT: "CONJURE_PROJECT" };
class InAppNavigationRecord extends Record {
  constructor(projectId) {
    let type;
    const tmp3 = new InAppNavigationRecord(tmp2, tmp);
    if (null != projectId.projectId) {
      const _HermesInternal2 = HermesInternal;
      type = "" + projectId.type + "_" + projectId.projectId;
    } else if (null != projectId.collectionId) {
      const _HermesInternal = HermesInternal;
      type = "" + projectId.type + "_" + projectId.collectionId;
    } else {
      type = projectId.type;
    }
    tmp3.id = type;
    ({ path: tmp3.path, type: tmp3.type, label: tmp3.label, collectionId: tmp3.collectionId, projectId: tmp3.projectId, IconComponent: tmp3.IconComponent } = projectId);
    return tmp3;
  }
  static fromConjureProject(id, path, name) {
    let obj;
    obj = { path, label: name, projectId: id, type: obj.CONJURE_PROJECT };
    if (typeof InAppNavigationRecord === "function") {
      let type;
      const self = this;
      const self2 = this;
      const tmp4 = new InAppNavigationRecord(tmp2, tmp);
      if (null != obj.projectId) {
        const _HermesInternal2 = HermesInternal;
        type = "" + obj.type + "_" + obj.projectId;
      } else if (null != obj.collectionId) {
        const _HermesInternal = HermesInternal;
        type = "" + obj.type + "_" + obj.collectionId;
      } else {
        type = obj.type;
      }
      tmp4.id = type;
      ({ path: tmp4.path, type: tmp4.type, label: tmp4.label, collectionId: tmp4.collectionId, projectId: tmp4.projectId, IconComponent: tmp4.IconComponent } = obj);
      return tmp4;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  static fromType(arg0, arg1, label, collectionId, IconComponent) {
    let QUEST_HOME;
    let obj;
    if (obj.SHOP === arg0) {
      const obj2 = { path: Routes.COLLECTIBLES_SHOP, type: obj.SHOP };
      const self30 = this;
      if (typeof InAppNavigationRecord === "function") {
        let type10;
        const self31 = this;
        const self32 = this;
        const tmp92 = new InAppNavigationRecord(tmp7, tmp6, tmp5);
        if (null != obj2.projectId) {
          const _HermesInternal21 = HermesInternal;
          type10 = "" + obj2.type + "_" + obj2.projectId;
        } else if (null != obj2.collectionId) {
          const _HermesInternal20 = HermesInternal;
          type10 = "" + obj2.type + "_" + obj2.collectionId;
        } else {
          type10 = obj2.type;
        }
        tmp92.id = type10;
        ({ path: tmp92.path, type: tmp92.type, label: tmp92.label, collectionId: tmp92.collectionId, projectId: tmp92.projectId, IconComponent: tmp92.IconComponent } = obj2);
        return tmp92;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (obj.NITRO_HOME === arg0) {
      const obj3 = { path: Routes.NITRO_HOME, type: obj.NITRO_HOME };
      const self27 = this;
      if (typeof InAppNavigationRecord === "function") {
        let type9;
        const self28 = this;
        const self29 = this;
        const tmp84 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3);
        if (null != obj3.projectId) {
          const _HermesInternal19 = HermesInternal;
          type9 = "" + obj3.type + "_" + obj3.projectId;
        } else if (null != obj3.collectionId) {
          const _HermesInternal18 = HermesInternal;
          type9 = "" + obj3.type + "_" + obj3.collectionId;
        } else {
          type9 = obj3.type;
        }
        tmp84.id = type9;
        ({ path: tmp84.path, type: tmp84.type, label: tmp84.label, collectionId: tmp84.collectionId, projectId: tmp84.projectId, IconComponent: tmp84.IconComponent } = obj3);
        return tmp84;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (obj.QUEST_HOME === arg0) {
      const obj4 = { path: Routes.QUEST_HOME, type: obj.QUEST_HOME };
      const self24 = this;
      if (typeof InAppNavigationRecord === "function") {
        let type8;
        const self25 = this;
        const self26 = this;
        const tmp76 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3);
        if (null != obj4.projectId) {
          const _HermesInternal17 = HermesInternal;
          type8 = "" + obj4.type + "_" + obj4.projectId;
        } else if (null != obj4.collectionId) {
          const _HermesInternal16 = HermesInternal;
          type8 = "" + obj4.type + "_" + obj4.collectionId;
        } else {
          type8 = obj4.type;
        }
        tmp76.id = type8;
        ({ path: tmp76.path, type: tmp76.type, label: tmp76.label, collectionId: tmp76.collectionId, projectId: tmp76.projectId, IconComponent: tmp76.IconComponent } = obj4);
        return tmp76;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else if (obj.APPS_HOME === arg0) {
      const obj5 = { path: Routes.GLOBAL_DISCOVERY_APPS, type: obj.APPS_HOME };
      const self21 = this;
      if (typeof InAppNavigationRecord === "function") {
        let type7;
        const self22 = this;
        const self23 = this;
        const tmp68 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3);
        if (null != obj5.projectId) {
          const _HermesInternal15 = HermesInternal;
          type7 = "" + obj5.type + "_" + obj5.projectId;
        } else if (null != obj5.collectionId) {
          const _HermesInternal14 = HermesInternal;
          type7 = "" + obj5.type + "_" + obj5.collectionId;
        } else {
          type7 = obj5.type;
        }
        tmp68.id = type7;
        ({ path: tmp68.path, type: tmp68.type, label: tmp68.label, collectionId: tmp68.collectionId, projectId: tmp68.projectId, IconComponent: tmp68.IconComponent } = obj5);
        return tmp68;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else {
      let settingsPathToRouteResult = arg1;
      if (obj.SETTINGS === arg0) {
        const tmp54 = InAppNavigationRecord;
        if (settingsPathToRouteResult == null) {
          const obj6 = UserSettingsURLUtils;
          settingsPathToRouteResult = obj6.settingsPathToRoute(UserSettingsPath.ACCOUNT);
        }
        const obj7 = { path: settingsPathToRouteResult, label, type: obj.SETTINGS };
        const self18 = this;
        if (typeof tmp54 === "function") {
          let type6;
          const self19 = this;
          const self20 = this;
          const tmp61 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3);
          if (null != obj7.projectId) {
            const _HermesInternal13 = HermesInternal;
            type6 = "" + obj7.type + "_" + obj7.projectId;
          } else if (null != obj7.collectionId) {
            const _HermesInternal12 = HermesInternal;
            type6 = "" + obj7.type + "_" + obj7.collectionId;
          } else {
            type6 = obj7.type;
          }
          tmp61.id = type6;
          ({ path: tmp61.path, type: tmp61.type, label: tmp61.label, collectionId: tmp61.collectionId, projectId: tmp61.projectId, IconComponent: tmp61.IconComponent } = obj7);
          return tmp61;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if (obj.PLAYGROUND === arg0) {
        let APP = settingsPathToRouteResult;
        const tmp44 = InAppNavigationRecord;
        if (settingsPathToRouteResult == null) {
          APP = Routes.APP;
        }
        const obj8 = { path: APP, type: obj.PLAYGROUND, label, collectionId, IconComponent };
        const self15 = this;
        if (typeof tmp44 === "function") {
          let type5;
          const self16 = this;
          const self17 = this;
          const tmp50 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
          if (null != obj8.projectId) {
            const _HermesInternal11 = HermesInternal;
            type5 = "" + obj8.type + "_" + obj8.projectId;
          } else if (null != obj8.collectionId) {
            const _HermesInternal10 = HermesInternal;
            type5 = "" + obj8.type + "_" + obj8.collectionId;
          } else {
            type5 = obj8.type;
          }
          tmp50.id = type5;
          ({ path: tmp50.path, type: tmp50.type, label: tmp50.label, collectionId: tmp50.collectionId, projectId: tmp50.projectId, IconComponent: tmp50.IconComponent } = obj8);
          return tmp50;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if (obj.SHOP_ORBS_TAB === arg0) {
        const obj9 = { path: Routes.COLLECTIBLES_SHOP, type: obj.SHOP_ORBS_TAB };
        const self12 = this;
        if (typeof InAppNavigationRecord === "function") {
          let type4;
          const self13 = this;
          const self14 = this;
          const tmp39 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
          if (null != obj9.projectId) {
            const _HermesInternal9 = HermesInternal;
            type4 = "" + obj9.type + "_" + obj9.projectId;
          } else if (null != obj9.collectionId) {
            const _HermesInternal8 = HermesInternal;
            type4 = "" + obj9.type + "_" + obj9.collectionId;
          } else {
            type4 = obj9.type;
          }
          tmp39.id = type4;
          ({ path: tmp39.path, type: tmp39.type, label: tmp39.label, collectionId: tmp39.collectionId, projectId: tmp39.projectId, IconComponent: tmp39.IconComponent } = obj9);
          return tmp39;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if (obj.QUEST_ORBS === arg0) {
        const obj10 = { path: "" + QUEST_HOME + "?filter=" + RewardFilterTypes.VIRTUAL_CURRENCY, type: obj.QUEST_ORBS };
        QUEST_HOME = Routes.QUEST_HOME;
        const _HermesInternal5 = HermesInternal;
        const self9 = this;
        if (typeof InAppNavigationRecord === "function") {
          let type3;
          const self10 = this;
          const self11 = this;
          const tmp33 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, "", tmp2, QUEST_HOME);
          if (null != obj10.projectId) {
            const _HermesInternal7 = HermesInternal;
            type3 = "" + obj10.type + "_" + obj10.projectId;
          } else if (null != obj10.collectionId) {
            const _HermesInternal6 = HermesInternal;
            type3 = "" + obj10.type + "_" + obj10.collectionId;
          } else {
            type3 = obj10.type;
          }
          tmp33.id = type3;
          ({ path: tmp33.path, type: tmp33.type, label: tmp33.label, collectionId: tmp33.collectionId, projectId: tmp33.projectId, IconComponent: tmp33.IconComponent } = obj10);
          return tmp33;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if (obj.CONJURE_HOME === arg0) {
        let CONJURE2 = settingsPathToRouteResult;
        const tmp20 = InAppNavigationRecord;
        if (settingsPathToRouteResult == null) {
          CONJURE2 = Routes.CONJURE;
        }
        const obj11 = { path: CONJURE2, label, type: obj.CONJURE_HOME };
        const self6 = this;
        if (typeof tmp20 === "function") {
          let type2;
          const self7 = this;
          const self8 = this;
          const tmp24 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
          if (null != obj11.projectId) {
            const _HermesInternal4 = HermesInternal;
            type2 = "" + obj11.type + "_" + obj11.projectId;
          } else if (null != obj11.collectionId) {
            const _HermesInternal3 = HermesInternal;
            type2 = "" + obj11.type + "_" + obj11.collectionId;
          } else {
            type2 = obj11.type;
          }
          tmp24.id = type2;
          ({ path: tmp24.path, type: tmp24.type, label: tmp24.label, collectionId: tmp24.collectionId, projectId: tmp24.projectId, IconComponent: tmp24.IconComponent } = obj11);
          return tmp24;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if (obj.CONJURE_PROJECT === arg0) {
        let CONJURE = settingsPathToRouteResult;
        const tmp12 = InAppNavigationRecord;
        if (settingsPathToRouteResult == null) {
          CONJURE = Routes.CONJURE;
        }
        obj = { path: CONJURE, label, type: obj.CONJURE_PROJECT };
        const self3 = this;
        if (typeof tmp12 === "function") {
          let type;
          const self4 = this;
          const self5 = this;
          const tmp16 = new InAppNavigationRecord(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
          if (null != obj.projectId) {
            const _HermesInternal2 = HermesInternal;
            type = "" + obj.type + "_" + obj.projectId;
          } else if (null != obj.collectionId) {
            const _HermesInternal = HermesInternal;
            type = "" + obj.type + "_" + obj.collectionId;
          } else {
            type = obj.type;
          }
          tmp16.id = type;
          ({ path: tmp16.path, type: tmp16.type, label: tmp16.label, collectionId: tmp16.collectionId, projectId: tmp16.projectId, IconComponent: tmp16.IconComponent } = obj);
          return tmp16;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Unhandled InAppNavigationType");
        throw error;
      }
    }
  }
}
const result = size.fileFinishedImporting("modules/autocompleter/record/InAppNavigationRecord.tsx");

export default InAppNavigationRecord;
export { InAppNavigationRecord };
export { InAppNavigationType };
