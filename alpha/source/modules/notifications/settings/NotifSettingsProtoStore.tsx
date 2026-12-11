// Module ID: 15602
// Function ID: 15603
// Name: NotifSettingsProtoStore
// Dependencies: [1233, 502, 1081, 15603, 15605, 1235, 504, 572, 2]
// Exports: createPendingEdit

// Module 15602 (NotifSettingsProtoStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import user_settings_UserSettingsUtils from "user_settings/UserSettingsUtils" /* 1235 */;
import notification_settings from "notification_settings" /* 15603 */;
import EffectiveNotifSettings from "EffectiveNotifSettings" /* 15605 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let _undefined, _undefined3, _undefined4, assignment, c4, c5, closure_11, effectiveFetchedAt;

function hasCurrentEffectiveSnapshot() {
  let tmp = null != _undefined && !c16 && null != assignment && c4 === assignment;
  if (tmp) {
    let str = "control";
    const arm = _undefined.arm;
    if (enabled) {
      str = "treatment";
    }
    tmp = arm === str;
  }
  if (tmp) {
    tmp = _undefined.account_id === AuthenticationStore.getId();
  }
  if (tmp) {
    let tmp11 = null != c12;
    if (!tmp11) {
      const versions = closure_11.versions;
      let num;
      const declarative_data_version = _undefined.declarative_data_version;
      if (versions != null) {
        num = versions.dataVersion;
      }
      if (num == null) {
        num = 0;
      }
      tmp11 = declarative_data_version >= num;
    }
    tmp = tmp11;
  }
  return tmp;
}
function hasValidEffectiveSettings() {
  if (hasCurrentEffectiveSnapshot()) {
    const obj = EffectiveNotifSettings;
    const result = obj.legacySourceFingerprint(c2, UserSettingsProtoStore.settings);
    let tmp7 = c3 === result;
    const tmp4 = UserSettingsProtoStore;
    if (!tmp7) {
      let tmp10 = null != c12 && null != _undefined2 && _undefined2.snapshot === c2;
      if (tmp10) {
        const versions = tmp4.settings.versions;
        let dataVersion1;
        const dataVersion = _undefined2.dataVersion;
        if (versions != null) {
          dataVersion1 = versions.dataVersion;
        }
        tmp10 = dataVersion === dataVersion1;
      }
      if (tmp10) {
        tmp10 = _undefined2.fingerprint === result;
      }
      tmp7 = tmp10;
    }
    return tmp7;
  } else {
    return false;
  }
}
function acceptEffectiveSettings(effectiveSettings) {
  let legacy_data_version2;
  let max;
  let num4;
  let tmp12Result;
  let tmp = effectiveSettings.account_id === AuthenticationStore.getId();
  if (tmp) {
    const versions = closure_11.versions;
    let num;
    const declarative_data_version = effectiveSettings.declarative_data_version;
    if (versions != null) {
      num = versions.dataVersion;
    }
    if (num == null) {
      num = 0;
    }
    let tmp4 = declarative_data_version >= num;
    if (tmp4) {
      let account_id;
      if (_undefined != null) {
        account_id = _undefined.account_id;
      }
      let tmp8 = !(account_id === effectiveSettings.account_id && effectiveSettings.declarative_data_version < _undefined.declarative_data_version);
      const tmp6 = account_id === effectiveSettings.account_id && effectiveSettings.declarative_data_version < _undefined.declarative_data_version;
      if (tmp8) {
        const versions2 = UserSettingsProtoStore.settings.versions;
        let num2;
        const legacy_data_version = effectiveSettings.legacy_data_version;
        if (versions2 != null) {
          num2 = versions2.dataVersion;
        }
        if (num2 == null) {
          num2 = 0;
        }
        if (legacy_data_version >= num2) {
          _undefined = effectiveSettings;
          const _Date = Date;
          let c15 = Date.now();
          const obj = EffectiveNotifSettings;
          let c3 = obj.legacySourceFingerprint(effectiveSettings, tmp9.settings);
          c4 = assignment;
          c16 = false;
          c5 = undefined;
          c17 = false;
          let tmp16;
          const tmp12 = require;
          if (null != c12) {
            let tmp19;
            if (null != _undefined) {
              if (hasValidEffectiveSettings()) {
                const versions3 = tmp9.settings.versions;
                const obj2 = { snapshot: _undefined, dataVersion: max(legacy_data_version2, num4) + 1, fingerprint: tmp12Result.legacySourceFingerprint(_undefined, UserSettingsProtoStore.settings, tmp17.partialSettings.values) };
                num4 = undefined;
                const _Math = Math;
                max = Math.max;
                legacy_data_version2 = _undefined.legacy_data_version;
                if (versions3 != null) {
                  num4 = versions3.dataVersion;
                }
                if (num4 == null) {
                  num4 = 0;
                }
                tmp19 = obj2;
                tmp12Result = tmp12(15605);
              }
            }
            tmp16 = tmp19;
          }
          let c7 = tmp16;
        }
        tmp8 = tmp10;
      }
      tmp4 = tmp8;
    }
    tmp = tmp4;
  }
  return tmp;
}
const UserSettingsTypes = UserSettingsConstants.UserSettingsTypes;
let DeclarativeSettings = notification_settings.DeclarativeSettings;
const unpackModuleId = DeclarativeSettings.create();
let authStore2;
let c14 = false;
let c15 = 0;
let c16 = false;
let c17 = false;
let c18 = false;
let closure_19 = 0;
let enabled = false;
const PersistedStore = get_initializedDefault.PersistedStore;
class NotifSettingsProtoStore extends PersistedStore {
  initialize(effectiveSettings) {
    let num2;
    let str;
    this.waitFor(AuthenticationStore, UserSettingsProtoStore);
    if (null != effectiveSettings) {
      const obj2 = EffectiveNotifSettings;
      let c2 = obj2.parseEffectiveNotifSettings(effectiveSettings.effectiveSettings);
      let num = effectiveSettings.effectiveFetchedAt;
      if (num == null) {
        num = 0;
      }
      let c15 = num;
      let c3 = effectiveSettings.effectiveSourceFingerprint;
      let prop;
      if (typeof effectiveSettings.effectiveSettingsAssignment === "string") {
        prop = effectiveSettings.effectiveSettingsAssignment;
      }
      c4 = prop;
      c16 = null == prop;
      const b64ToProto = user_settings_UserSettingsUtils.b64ToProto;
      let proto = effectiveSettings.proto;
      user_settings_UserSettingsUtils;
      const DeclarativeSettings = tmp9(15603).DeclarativeSettings;
      if (proto == null) {
        proto = null;
      }
      const b64ToProtoResult = b64ToProto(DeclarativeSettings, proto);
      if (null != b64ToProtoResult) {
        closure_11 = b64ToProtoResult;
      }
      const b64ToProto2 = user_settings_UserSettingsUtils.b64ToProto;
      let protoToSave = effectiveSettings.protoToSave;
      user_settings_UserSettingsUtils;
      const DeclarativeSettings2 = tmp9(15603).DeclarativeSettings;
      if (protoToSave == null) {
        protoToSave = null;
      }
      const b64ToProto2Result = b64ToProto2(DeclarativeSettings2, protoToSave);
      if (null != b64ToProto2Result) {
        const obj = { partialSettings: b64ToProto2Result, offlineEditDataVersion: num2, versionSource: str };
        num2 = effectiveSettings.offlineEditDataVersion;
        if (num2 == null) {
          num2 = 0;
        }
        str = "proto";
        if ("effective" === effectiveSettings.offlineEditVersionSource) {
          str = "effective";
        }
        let c13 = obj;
      }
    }
  }
  getState() {
    let obj2;
    let tmp3;
    const obj = { proto: obj2.protoToB64(notification_settings.DeclarativeSettings, closure_11), effectiveSettings: _undefined, effectiveFetchedAt, effectiveSourceFingerprint, effectiveSettingsAssignment: tmp3 };
    tmp3 = undefined;
    obj2 = user_settings_UserSettingsUtils;
    if (!c16) {
      tmp3 = c4;
    }
    let tmp4 = _undefined3;
    if (_undefined3 == null) {
      tmp4 = _undefined4;
    }
    if (null != tmp4) {
      if (null != _undefined3) {
        let partialSettings;
        if (null != _undefined4) {
          const DeclarativeSettings = tmp(15603).DeclarativeSettings;
          const cloneResult = DeclarativeSettings.clone(_undefined3.partialSettings);
          const DeclarativeSettings2 = tmp(15603).DeclarativeSettings;
          DeclarativeSettings2.mergePartial(cloneResult, _undefined4.partialSettings);
          partialSettings = cloneResult;
        }
        const tmpResult = user_settings_UserSettingsUtils;
        obj.protoToSave = tmpResult.protoToB64(notification_settings.DeclarativeSettings, partialSettings);
        ({ offlineEditDataVersion: obj.offlineEditDataVersion, versionSource: obj.offlineEditVersionSource } = tmp4);
      }
      partialSettings = tmp4.partialSettings;
    }
    return obj;
  }
  ownsEffectiveRequest(c1) {
    return c5 === c1;
  }
  getEffectiveSetting(arg0) {
    let closure_0 = arg0;
    if (hasValidEffectiveSettings()) {
      const _Object = Object;
      const values = Object.values(_undefined.preferences);
      return values.find((setting_id) => setting_id.setting_id === closure_0);
    }
  }
  getOptimisticSetting(arg0) {
    let tmp;
    if (_undefined4 != null) {
      tmp = _undefined4.partialSettings.values[arg0];
    }
    if (tmp == null) {
      let tmp2;
      if (_undefined3 != null) {
        tmp2 = _undefined3.partialSettings.values[arg0];
      }
      tmp = tmp2;
    }
    return tmp;
  }
  getOrCreatePendingEdit(arg0) {
    let DeclarativeSettings;
    let num;
    let str;
    let tmp = c13;
    if (c13 == null) {
      const obj = { partialSettings: DeclarativeSettings.create(), offlineEditDataVersion: num, versionSource: str };
      DeclarativeSettings = notification_settings.DeclarativeSettings;
      num = arg0;
      if (arg0 == null) {
        const versions = closure_11.versions;
        let dataVersion;
        if (versions != null) {
          dataVersion = versions.dataVersion;
        }
        num = dataVersion;
      }
      if (num == null) {
        num = 0;
      }
      str = "proto";
      if (null != arg0) {
        str = "effective";
      }
      tmp = obj;
    }
    return tmp;
  }
  getSetting(arg0) {
    let tmp;
    if (_undefined4 != null) {
      const partialSettings = _undefined4.partialSettings;
      if (partialSettings != null) {
        tmp = partialSettings.values[arg0];
      }
    }
    if (tmp == null) {
      let tmp2;
      if (_undefined3 != null) {
        const partialSettings2 = _undefined3.partialSettings;
        if (partialSettings2 != null) {
          tmp2 = partialSettings2.values[arg0];
        }
      }
      tmp = tmp2;
    }
    if (tmp == null) {
      tmp = closure_11.values[arg0];
    }
    return tmp;
  }
}
const prototype = NotifSettingsProtoStore.prototype;
Object.defineProperty(prototype, "hasLoaded", {
  get: function hasLoaded() {
    return c14;
  },
  set: undefined
});
Object.defineProperty(prototype, "pendingEdit", {
  get: function pendingEdit() {
    return c13;
  },
  set: undefined
});
Object.defineProperty(prototype, "applyingEdit", {
  get: function applyingEdit() {
    return c12;
  },
  set: undefined
});
Object.defineProperty(prototype, "isApplyingEdit", {
  get: function isApplyingEdit() {
    return null != this.applyingEdit;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasValidEffectiveSettings", {
  get: function hasValidEffectiveSettings() {
    return hasValidEffectiveSettings();
  },
  set: undefined
});
Object.defineProperty(prototype, "isEffectiveSettingsStale", {
  get: function isEffectiveSettingsStale() {
    const tmp = hasValidEffectiveSettings();
    let tmp2 = !tmp;
    if (tmp) {
      const _Date = Date;
      tmp2 = Date.now() - c15 > 300000;
    }
    return tmp2;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasCompletedEffectiveSettingsFetch", {
  get: function hasCompletedEffectiveSettingsFetch() {
    return c18;
  },
  set: undefined
});
Object.defineProperty(prototype, "isEffectiveSettingsLoading", {
  get: function isEffectiveSettingsLoading() {
    return c17;
  },
  set: undefined
});
Object.defineProperty(prototype, "isEffectiveSettingsScreenOpen", {
  get: function isEffectiveSettingsScreenOpen() {
    return closure_19 > 0;
  },
  set: undefined
});
Object.defineProperty(prototype, "effectiveSettingsScreenCount", {
  get: function effectiveSettingsScreenCount() {
    return closure_19;
  },
  set: undefined
});
Object.defineProperty(prototype, "isEffectiveTreatment", {
  get: function isEffectiveTreatment() {
    return enabled;
  },
  set: undefined
});
Object.defineProperty(prototype, "effectiveAssignment", {
  get: function effectiveAssignment() {
    return assignment;
  },
  set: undefined
});
Object.defineProperty(prototype, "effectiveDataVersion", {
  get: function effectiveDataVersion() {
    let tmp;
    if (hasValidEffectiveSettings()) {
      let prop;
      if (_undefined != null) {
        prop = _undefined.declarative_data_version;
      }
      tmp = prop;
    }
    return tmp;
  },
  set: undefined
});
Object.defineProperty(prototype, "dataVersion", {
  get: function dataVersion() {
    const versions = closure_11.versions;
    let num;
    if (versions != null) {
      num = versions.dataVersion;
    }
    if (num == null) {
      num = 0;
    }
    return num;
  },
  set: undefined
});
NotifSettingsProtoStore.displayName = "NotifSettingsProtoStore";
NotifSettingsProtoStore.persistKey = "NotifSettingsProtoStore-Cache";
const items = [
  (offlineEditVersionSource) => {
    let str;
    let tmp = offlineEditVersionSource;
    if (null != offlineEditVersionSource) {
      const obj = { offlineEditVersionSource: str, effectiveFetchedAt };
      const merged = Object.assign(offlineEditVersionSource);
      str = offlineEditVersionSource.offlineEditVersionSource;
      if (str == null) {
        str = "proto";
      }
      ({ effectiveSettings: obj.effectiveSettings, effectiveFetchedAt } = offlineEditVersionSource);
      if (effectiveFetchedAt == null) {
        effectiveFetchedAt = 0;
      }
      ({ effectiveSourceFingerprint: obj.effectiveSourceFingerprint, effectiveSettingsAssignment: obj.effectiveSettingsAssignment } = offlineEditVersionSource);
      tmp = obj;
    }
    return tmp;
  }
];
NotifSettingsProtoStore.migrations = items;
let obj = {
  CONNECTION_OPEN: function handleConnectionOpen(notificationSettings) {
    let declarativeSettings;
    notificationSettings = notificationSettings.notificationSettings;
    c5 = undefined;
    c17 = false;
    if (null != notificationSettings.declarativeSettings) {
      declarativeSettings = notificationSettings.declarativeSettings;
    }
    let tmp = null != _undefined4;
    if (tmp) {
      const versions = declarativeSettings.versions;
      let num;
      const offlineEditDataVersion = _undefined4.offlineEditDataVersion;
      const tmp3 = _undefined4;
      if (versions != null) {
        num = versions.dataVersion;
      }
      if (num == null) {
        num = 0;
      }
      let tmp5 = num;
      if ("proto" !== tmp3.versionSource) {
        let bound;
        if (null != _undefined) {
          if (_undefined.account_id === AuthenticationStore.getId()) {
            const _Math = Math;
            bound = Math.max(num, _undefined.declarative_data_version);
          }
        }
        tmp5 = bound;
      }
      tmp = offlineEditDataVersion !== tmp5;
    }
    if (tmp) {
      let timeout;
      if (_undefined4 != null) {
        timeout = _undefined4.timeout;
      }
      if (null != timeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(_undefined4.timeout);
        _undefined4.timeout = undefined;
      }
      _undefined4 = undefined;
    }
    let tmp17 = null != _undefined3;
    if (tmp17) {
      const versions2 = declarativeSettings.versions;
      let num2;
      const offlineEditDataVersion2 = _undefined3.offlineEditDataVersion;
      const tmp19 = _undefined3;
      if (versions2 != null) {
        num2 = versions2.dataVersion;
      }
      if (num2 == null) {
        num2 = 0;
      }
      let tmp21 = num2;
      if ("proto" !== tmp19.versionSource) {
        let bound1;
        if (null != _undefined) {
          if (_undefined.account_id === AuthenticationStore.getId()) {
            const _Math2 = Math;
            bound1 = Math.max(num2, _undefined.declarative_data_version);
          }
        }
        tmp21 = bound1;
      }
      tmp17 = offlineEditDataVersion2 !== tmp21;
    }
    if (tmp17) {
      _undefined3 = undefined;
    }
    c14 = true;
  },
  CONNECTION_CLOSED: function handleConnectionClosed() {
    let timeout;
    if (_undefined4 != null) {
      timeout = _undefined4.timeout;
    }
    if (null == timeout) {
      return false;
    } else {
      let timeout1;
      if (_undefined4 != null) {
        timeout1 = _undefined4.timeout;
      }
      if (null != timeout1) {
        const _clearTimeout = clearTimeout;
        clearTimeout(_undefined4.timeout);
        _undefined4.timeout = undefined;
      }
    }
  },
  NOTIFICATION_SETTINGS_UPDATE: function handleNotificationSettingsUpdate(settings) {
    const declarativeSettings = settings.settings.declarativeSettings;
    if (null == declarativeSettings) {
      return false;
    } else {
      closure_11 = declarativeSettings;
    }
  },
  DECLARATIVE_NOTIFICATION_SETTINGS_UPDATE: function handleDeclarativeNotificationSettingsUpdate(resetAnyPending) {
    let declarativeSettings;
    let effectiveSettings;
    let effectiveSettingsAssignment;
    let resetApplyingEdit;
    ({ declarativeSettings, resetApplyingEdit, effectiveSettings, effectiveSettingsAssignment } = resetAnyPending);
    let tmp = null != declarativeSettings;
    resetAnyPending = resetAnyPending.resetAnyPending;
    if (!tmp) {
      tmp = null != resetApplyingEdit;
    }
    if (tmp) {
      if (resetApplyingEdit === c12) {
        if (null != effectiveSettings) {
          const versions = closure_11.versions;
          let num;
          const declarative_data_version = effectiveSettings.declarative_data_version;
          if (versions != null) {
            num = versions.dataVersion;
          }
          if (num == null) {
            num = 0;
          }
          if (declarative_data_version < num) {
            c12 = undefined;
          }
        }
        if (null != declarativeSettings) {
          closure_11 = declarativeSettings;
        }
        c12 = undefined;
        const tmp5 = null != effectiveSettings && null != effectiveSettingsAssignment && effectiveSettingsAssignment === assignment;
        if (tmp5) {
          acceptEffectiveSettings(effectiveSettings);
        }
        if (resetAnyPending) {
          let timeout;
          if (_undefined4 != null) {
            timeout = _undefined4.timeout;
          }
          if (null != timeout) {
            const _clearTimeout = clearTimeout;
            clearTimeout(_undefined4.timeout);
            _undefined4.timeout = undefined;
          }
          _undefined4 = undefined;
        }
      }
      tmp = tmp3;
    }
    return tmp;
  },
  DECLARATIVE_NOTIFICATION_SETTINGS_EDIT: function handleEdit(edit) {
    let legacy_data_version;
    let max;
    let num2;
    let obj2;
    let tmp8;
    edit = edit.edit;
    if (true === edit.isApplying) {
      if (null != c12) {
        return false;
      } else {
        let tmp4;
        if (null != _undefined) {
          if (hasValidEffectiveSettings()) {
            const versions = UserSettingsProtoStore.settings.versions;
            const obj = { snapshot: _undefined, dataVersion: max(legacy_data_version, num2) + 1, fingerprint: obj2.legacySourceFingerprint(_undefined, tmp8.settings, edit.partialSettings.values) };
            num2 = undefined;
            const _Math = Math;
            max = Math.max;
            legacy_data_version = _undefined.legacy_data_version;
            tmp8 = UserSettingsProtoStore;
            if (versions != null) {
              num2 = versions.dataVersion;
            }
            if (num2 == null) {
              num2 = 0;
            }
            tmp4 = obj;
            obj2 = EffectiveNotifSettings;
          }
        }
        let c7 = tmp4;
        c12 = edit;
        let c13;
      }
    } else {
      c13 = edit;
    }
  },
  DECLARATIVE_NOTIFICATION_SETTINGS_EDIT_SKIPPED: function handleEditSkipped(edit) {
    if (edit.edit !== c12) {
      return false;
    } else {
      c12 = undefined;
    }
  },
  DECLARATIVE_NOTIFICATION_SETTINGS_EDIT_APPLY_FAILED: function handleEditApplyFailed(edit) {
    let cloneResult;
    edit = edit.edit;
    if (edit !== c12) {
      return false;
    } else {
      if (tmp) {
        let timeout;
        if (_undefined4 != null) {
          timeout = tmp16.timeout;
        }
        if (null != timeout) {
          const _clearTimeout = clearTimeout;
          clearTimeout(_undefined4.timeout);
          _undefined4.timeout = undefined;
        }
        _undefined4 = undefined;
      } else {
        let tmp2 = edit;
        if (null != _undefined4) {
          const obj = { partialSettings: cloneResult };
          const merged = Object.assign(_undefined4);
          const DeclarativeSettings = notification_settings.DeclarativeSettings;
          cloneResult = DeclarativeSettings.clone(edit.partialSettings);
          const DeclarativeSettings2 = notification_settings.DeclarativeSettings;
          DeclarativeSettings2.mergePartial(cloneResult, _undefined4.partialSettings);
          tmp2 = obj;
        }
        _undefined4 = tmp2;
      }
      c12 = undefined;
    }
  },
  LOGOUT: function handleLogout() {
    const DeclarativeSettings = notification_settings.DeclarativeSettings;
    closure_11 = DeclarativeSettings.create();
    let timeout;
    if (_undefined4 != null) {
      timeout = _undefined4.timeout;
    }
    if (null != timeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(_undefined4.timeout);
      _undefined4.timeout = undefined;
    }
    _undefined4 = undefined;
    let c12;
    c14 = false;
    let c2;
    let c15 = 0;
    let c3;
    c4 = undefined;
    c16 = false;
    c5 = undefined;
    c17 = false;
    c18 = false;
    closure_19 = 0;
    enabled = false;
    assignment = undefined;
    let c7;
  },
  USER_SETTINGS_PROTO_UPDATE(arg0) {
    if (null == _undefined) {
      return false;
    } else {
      const obj2 = EffectiveNotifSettings;
      const result = obj2.legacySourceFingerprint(_undefined, UserSettingsProtoStore.settings);
      const tmp24 = require;
      if (c3 === result) {
        return false;
      } else {
        if (!tmp2) {
          if (!tmp3) {
            if (tmp.type === UserSettingsTypes.PRELOADED_USER_SETTINGS) {
              if (hasCurrentEffectiveSnapshot()) {
                const versions = tmp27.settings.versions;
                let dataVersion1;
                if (versions != null) {
                  dataVersion1 = versions.dataVersion;
                }
                if (null != dataVersion1) {
                  if (dataVersion1 <= _undefined.legacy_data_version) {
                    c3 = result;
                    let snapshot;
                    if (_undefined2 != null) {
                      snapshot = _undefined2.snapshot;
                    }
                    const tmp17 = snapshot === _undefined && null != _undefined3;
                    if (tmp17) {
                      const tmp24Result = tmp24(15605);
                      const result1 = tmp24Result.legacySourceFingerprint(_undefined, tmp27.settings, _undefined3.partialSettings.values);
                      _undefined2.fingerprint = result1;
                    }
                  }
                }
                let tmp8 = null != _undefined3 && null != _undefined2 && _undefined2.snapshot === _undefined;
                if (tmp8) {
                  const versions2 = tmp27.settings.versions;
                  let dataVersion2;
                  const dataVersion = _undefined2.dataVersion;
                  if (versions2 != null) {
                    dataVersion2 = versions2.dataVersion;
                  }
                  tmp8 = dataVersion === dataVersion2;
                }
                if (tmp8) {
                  tmp8 = _undefined2.fingerprint === result;
                }
                if (tmp8) {
                  return false;
                }
              }
            }
          }
        }
        c18 = false;
        c16 = true;
        c5 = undefined;
        c17 = false;
      }
    }
  },
  EFFECTIVE_NOTIFICATION_SETTINGS_FETCH_START(requestId) {
    requestId = requestId.requestId;
    c17 = true;
  },
  EFFECTIVE_NOTIFICATION_SETTINGS_FETCH_SUCCESS(requestId) {
    if (requestId.requestId !== c5) {
      return false;
    } else {
      c18 = true;
      c17 = false;
      c5 = undefined;
      acceptEffectiveSettings(tmp);
    }
  },
  EFFECTIVE_NOTIFICATION_SETTINGS_FETCH_FAILURE(requestId) {
    if (requestId.requestId !== c5) {
      return false;
    } else {
      c5 = undefined;
      c17 = false;
      c18 = true;
    }
  },
  EFFECTIVE_NOTIFICATION_SETTINGS_SCREEN_OPEN() {
    closure_19 = closure_19 + 1;
  },
  EFFECTIVE_NOTIFICATION_SETTINGS_SCREEN_CLOSE() {
    closure_19 = Math.max(0, closure_19 - 1);
  },
  EFFECTIVE_NOTIFICATION_SETTINGS_ARM_CHANGE(arg0) {
    ({ enabled, assignment } = arg0);
    let tmp = null != assignment && assignment !== assignment;
    if (!tmp) {
      tmp = null == assignment || c4 !== assignment;
      const tmp3 = null == assignment || c4 !== assignment;
    }
    if (!tmp) {
      let arm;
      if (_undefined != null) {
        arm = _undefined.arm;
      }
      let str = "control";
      if (enabled) {
        str = "treatment";
      }
      tmp = arm !== str;
    }
    if (tmp) {
      c18 = false;
      c16 = true;
      c5 = undefined;
      c17 = false;
    }
  }
};
const notifSettingsProtoStore = new NotifSettingsProtoStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/notifications/settings/NotifSettingsProtoStore.tsx");

export default notifSettingsProtoStore;
export function createPendingEdit(arg0) {
  let DeclarativeSettings;
  let num;
  let str;
  const obj = { partialSettings: DeclarativeSettings.create(), offlineEditDataVersion: num, versionSource: str };
  DeclarativeSettings = notification_settings.DeclarativeSettings;
  num = arg0;
  if (arg0 == null) {
    const versions = closure_11.versions;
    let dataVersion;
    if (versions != null) {
      dataVersion = versions.dataVersion;
    }
    num = dataVersion;
  }
  if (num == null) {
    num = 0;
  }
  str = "proto";
  if (null != arg0) {
    str = "effective";
  }
  return obj;
}
