// Module ID: 8899
// Function ID: 8900
// Name: UserProfileSettingsStore
// Dependencies: [1071, 5597, 8900, 1072, 504, 8901, 572, 2]

// Module 8899 (UserProfileSettingsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import RouteConstants from "RouteConstants" /* 1072 */;
import FavoritesConstants from "FavoritesConstants" /* 5597 */;
import NotificationsInboxConstants from "NotificationsInboxConstants" /* 8900 */;
import BioMaxLengthExperiment from "BioMaxLengthExperiment" /* 8901 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
function handleFormOpen() {
  CLOSED = FormStates.OPEN;
  closure_14 = {};
}
function handleReset() {
  closure_10 = {};
  closure_14 = {};
  CLOSED = FormStates.CLOSED;
  closure_14 = {};
}
const FormStates = Constants.FormStates;
({ ME: c3, UserSettingsSections: closure_4 } = Constants);
const FAVORITES_RAW_GUILD_ID = FavoritesConstants.FAVORITES_RAW_GUILD_ID;
let closure_5 = {};
let obj = {};
let closure_7 = {};
let closure_8 = { pendingGlobalName: "global_name", pendingNickname: "nick", pendingPronouns: "pronouns", pendingBio: "bio" };
let items = [...RouteConstants.PSEUDO_GUILD_IDS, FAVORITES_RAW_GUILD_ID, NotificationsInboxConstants.NOTIFICATIONS_INBOX_RAW_GUILD_ID];
const set = new Set(items);
let closure_10 = {};
let guildId;
let CLOSED = FormStates.CLOSED;
let closure_14 = {};
const Store = get_initializedDefault.Store;
class UserProfileSettingsStore extends Store {
  getFormState() {
    return CLOSED;
  }
  getErrors(arg0) {
    let tmp = arg0;
    const tmp2 = closure_14;
    if (arg0 == null) {
      tmp = _false;
    }
    let tmp3 = tmp2[tmp];
    if (tmp3 == null) {
      tmp3 = closure_7;
    }
    return tmp3;
  }
  getPendingChanges(guildId) {
    let tmp = guildId;
    const tmp2 = closure_10;
    if (guildId == null) {
      tmp = _false;
    }
    let tmp3 = tmp2[tmp];
    if (tmp3 == null) {
      tmp3 = closure_5;
    }
    return tmp3;
  }
  getTryItOutChanges() {
    return obj;
  }
  hasTryItOutChanges() {
    const values = Object.values(obj);
    return values.some((item) => undefined !== item);
  }
  hasUnsavedChanges() {
    let values = Object.values(closure_10);
    return values.some((item) => {
      const values = Object.values(item);
      return values.some((item) => undefined !== item);
    });
  }
  showNotice() {
    const self = this;
    const values = Object.values(this.getPendingChanges(_false));
    let someResult = values.some((item) => undefined !== item);
    if (!someResult) {
      const _Object = Object;
      const values2 = Object.values(self.getPendingChanges(guildId));
      someResult = values2.some((item) => undefined !== item);
    }
    return someResult;
  }
  canSubmit() {
    const self = this;
    BioMaxLengthExperiment;
    const items = [_false, guildId];
    for (const item10016 of items) {
      let pendingChanges = self.getPendingChanges(item10016);
      if (undefined !== pendingChanges.pendingBio) {
        if (tmp4.pendingBio.length > tmp2) {
          obj.return();
          let flag = false;
          return false;
        }
      }
      continue;
    }
    return true;
  }
}
Object.defineProperty(UserProfileSettingsStore.prototype, "selectedGuildId", {
  get: function selectedGuildId() {
    return guildId;
  },
  set: undefined
});
UserProfileSettingsStore.displayName = "UserProfileSettingsStore";
let obj2 = {
  USER_SETTINGS_MODAL_INIT: handleFormOpen,
  USER_SETTINGS_MODAL_OPEN: handleFormOpen,
  USER_SETTINGS_MODAL_SET_SECTION: function handleSectionChange(section) {
    if (section.section !== constants.ACCOUNT) {
      return false;
    } else {
      CLOSED = FormStates.OPEN;
      closure_14 = {};
    }
  },
  USER_PROFILE_SETTINGS_INIT: function handleInit(guildId) {
    guildId = guildId.guildId;
    let tmp;
    if (null != guildId) {
      if (!set.has(guildId)) {
        tmp = guildId;
      }
    }
    guildId = tmp;
    CLOSED = FormStates.OPEN;
    closure_14 = {};
  },
  USER_PROFILE_SETTINGS_SET_GUILD: function handleSetGuild(guildId) {
    guildId = guildId.guildId;
    let tmp;
    if (null != guildId) {
      if (!set.has(guildId)) {
        tmp = guildId;
      }
    }
    guildId = tmp;
    closure_14 = {};
  },
  USER_PROFILE_SETTINGS_CLOSE: function handleFormClose() {
    CLOSED = FormStates.CLOSED;
    closure_14 = {};
  },
  USER_PROFILE_SETTINGS_RESET_AND_CLOSE_FORM: handleReset,
  USER_PROFILE_SETTINGS_SUBMIT: function handleFormSubmit() {
    CLOSED = FormStates.SUBMITTING;
    closure_14 = {};
  },
  USER_PROFILE_SETTINGS_SUBMIT_SUCCESS: function handleFormSubmitSuccess(guildId) {
    guildId = guildId.guildId;
    if (CLOSED !== FormStates.SUBMITTING) {
      return false;
    } else {
      CLOSED = tmp.OPEN;
      const tmp2 = closure_14;
      if (guildId == null) {
        guildId = _false;
      }
      tmp2[guildId] = closure_7;
    }
  },
  USER_PROFILE_SETTINGS_SUBMIT_FAILURE: function handleFormSubmitFailure(arg0) {
    let errors;
    ({ guildId, errors } = arg0);
    if (CLOSED !== FormStates.SUBMITTING) {
      return false;
    } else {
      CLOSED = tmp.OPEN;
      const tmp2 = closure_14;
      if (guildId == null) {
        guildId = _false;
      }
      if (errors == null) {
        errors = closure_7;
      }
      tmp2[guildId] = errors;
    }
  },
  USER_PROFILE_SETTINGS_SET_PENDING_CHANGES: function handleSetPendingChanges(arg0) {
    let type;
    function clearStaleFieldErrors(guildId, merged) {
      const tmp = closure_14[guildId];
      let closure_0 = tmp;
      if (null != tmp) {
        const _Object2 = Object;
        const keys = Object.keys(merged);
        const mapped = keys.map((item) => closure_1_8[item]);
        const found = mapped.filter((item) => null != item && item in closure_0);
        if (0 !== found.length) {
          obj = {};
          merged = Object.assign(tmp);
          for (const item10012 of found) {
            delete obj[item10012];
            continue;
          }
          const _Object = Object;
          const tmp7 = closure_14;
          if (Object.keys(obj).length <= 0) {
            obj = closure_7;
          }
          tmp7[guildId] = obj;
        }
      }
    }
    ({ type, guildId } = arg0);
    let merged = Object.assign(arg0, Object.assign({ type: 0, guildId: 0 }));
    if (guildId == null) {
      guildId = _false;
    }
    obj = {};
    const merged1 = Object.assign(closure_10[guildId]);
    const merged2 = Object.assign(merged);
    closure_10[guildId] = obj;
    clearStaleFieldErrors(guildId, merged);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_AVATAR: function handleSetTryItOutAvatar(avatar) {
    obj = { tryItOutAvatar: avatar };
    avatar = avatar.avatar;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_AVATAR_DECORATION: function handleSetTryItOutAvatarDecoration(avatarDecoration) {
    obj = { tryItOutAvatarDecoration: avatarDecoration };
    avatarDecoration = avatarDecoration.avatarDecoration;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_PROFILE_EFFECT: function handleSetTryItOutProfileEffect(profileEffect) {
    obj = { tryItOutProfileEffect: profileEffect };
    profileEffect = profileEffect.profileEffect;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_BANNER: function handleSetTryItOutBanner(banner) {
    obj = { tryItOutBanner: banner };
    banner = banner.banner;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_THEME_COLORS: function handleSetTryItOutThemeColors(themeColors) {
    obj = { tryItOutThemeColors: themeColors };
    themeColors = themeColors.themeColors;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_DISPLAY_NAME_STYLES: function handleSetTryItOutDisplayNameStyles(displayNameStyles) {
    obj = { tryItOutDisplayNameStyles: displayNameStyles };
    displayNameStyles = displayNameStyles.displayNameStyles;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_CUSTOM_TYPING_INDICATOR_STYLE: function handleSetTryItOutCustomTypingIndicatorStyle(customTypingIndicatorStyle) {
    obj = { tryItOutCustomTypingIndicatorStyle: customTypingIndicatorStyle };
    customTypingIndicatorStyle = customTypingIndicatorStyle.customTypingIndicatorStyle;
    const merged = Object.assign(obj);
  },
  USER_PROFILE_SETTINGS_SET_TRY_IT_OUT_PRESET: function handleSetTryItOutPreset(arg0) {
    let avatarDecoration;
    let banner;
    let displayNameStyles;
    let lastPreset;
    let themeColors;
    ({ lastPreset, avatarDecoration } = arg0);
    obj = { tryItOutLastPreset: lastPreset, tryItOutBanner: banner, tryItOutThemeColors: themeColors, tryItOutAvatarDecoration: avatarDecoration, tryItOutDisplayNameStyles: displayNameStyles };
    ({ banner, themeColors, displayNameStyles } = arg0);
    const merged = Object.assign(obj);
    if (undefined === lastPreset) {
      lastPreset = obj.tryItOutLastPreset;
    }
    if (undefined === avatarDecoration) {
      avatarDecoration = obj.tryItOutAvatarDecoration;
    }
  },
  USER_PROFILE_SETTINGS_CLEAR_ERRORS: function handleResetErrors() {
    closure_14 = {};
  },
  USER_PROFILE_SETTINGS_RESET_PENDING_ACCOUNT_CHANGES: function handleResetPendingAccountChanges() {
    const entries = Object.entries(closure_10);
    closure_10 = fromEntries(entries.map((item) => {
      let tmp;
      let tmp2;
      [tmp, tmp2] = item;
      const items = [tmp, ];
      obj = { pendingGlobalName: undefined, pendingNickname: undefined, pendingDisplayNameStyles: undefined, pendingCustomTypingIndicatorStyle: undefined, pendingAvatar: undefined, pendingAvatarDecoration: undefined, pendingNameplate: undefined };
      const merged = Object.assign(tmp2);
      items[1] = obj;
      return items;
    }));
  },
  USER_PROFILE_SETTINGS_RESET_PENDING_PROFILE_CHANGES: function handleResetPendingProfileChanges() {
    const entries = Object.entries(closure_10);
    closure_10 = fromEntries(entries.map((item) => {
      let tmp;
      let tmp2;
      [tmp, tmp2] = item;
      const items = [tmp, ];
      obj = { pendingPronouns: undefined, pendingProfileEffect: undefined, pendingProfileFrame: undefined, pendingBanner: undefined, pendingAccentColor: undefined, pendingThemeColors: undefined, pendingBio: undefined };
      const merged = Object.assign(tmp2);
      items[1] = obj;
      return items;
    }));
  },
  USER_PROFILE_SETTINGS_RESET_PENDING_CHANGES: function handleResetPendingChanges() {
    closure_10 = {};
    closure_14 = {};
  },
  USER_PROFILE_SETTINGS_RESET_TRY_IT_OUT_CHANGES: function handleResetTryItOutChanges() {

  },
  USER_PROFILE_SETTINGS_RESET_PENDING_LEGACY_USERNAME_DISABLED: function handleResetPendingLegacyUsernameDisabled() {
    obj = closure_10[_false];
    if (obj == null) {
      obj = {};
    }
    let prop;
    if (obj != null) {
      prop = obj.pendingLegacyUsernameDisabled;
    }
    if (undefined === prop) {
      return false;
    } else {
      const obj2 = { pendingLegacyUsernameDisabled: undefined };
      const merged = Object.assign(closure_10[tmp]);
      closure_10[_false] = obj2;
    }
  },
  USER_PROFILE_SETTINGS_RESET_PENDING_PRIMARY_GUILD_CHANGES: function handleResetPendingPrimaryGuildChanges() {
    obj = closure_10[_false];
    if (obj == null) {
      obj = {};
    }
    let prop;
    if (obj != null) {
      prop = obj.pendingPrimaryGuildId;
    }
    if (undefined === prop) {
      return false;
    } else {
      const obj2 = { pendingPrimaryGuildId: undefined };
      const merged = Object.assign(closure_10[tmp]);
      closure_10[_false] = obj2;
    }
  },
  USER_PROFILE_UPDATE_FAILURE: function handleProfileUpdateFailure(arg0) {
    let errors;
    ({ guildId, errors } = arg0);
    CLOSED = FormStates.OPEN;
    const tmp = closure_14;
    if (guildId == null) {
      guildId = _false;
    }
    if (errors == null) {
      errors = closure_7;
    }
    tmp[guildId] = errors;
  },
  LOGOUT: handleReset
};
const userProfileSettingsStore = new UserProfileSettingsStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/user_profile/UserProfileSettingsStore.tsx");

export default userProfileSettingsStore;
export const IGNORE_GUILD_IDS = set;
