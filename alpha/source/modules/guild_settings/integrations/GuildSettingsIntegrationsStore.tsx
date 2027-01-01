// Module ID: 21113
// Function ID: 21114
// Name: GuildSettingsIntegrationsStore
// Dependencies: [5330, 20260, 9449, 1071, 20261, 12, 504, 572, 2]

// Module 21113 (GuildSettingsIntegrationsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import WebhooksActionCreatorsDefault from "WebhooksActionCreators" /* 20261 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import WebhooksStore from "WebhooksStore" /* 20260 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9449 */;
import Constants from "Constants" /* 1071 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

let _null, closure_11, closure_12, importDefault, user;

let FormStates;
let c10;
let c9;
let metroImportDefault;
function handleSetSection(section) {
  if (section.section !== metroImportDefault.INTEGRATIONS) {
    return false;
  } else if (null == c2) {
    const guildId = GuildSettingsStore.getGuildId();
    if (null != guildId) {
      const obj = WebhooksActionCreatorsDefault;
      const forGuild = obj.fetchForGuild(guildId);
      c16 = true;
    }
    handleInit(false);
  }
}
function handleInit(arg0) {
  const guild = GuildSettingsStore.getProps().guild;
  _null = guild;
  const obj = GuildSettingsStore;
  if (null != guild) {
    if (PermissionStore.can(constants2.MANAGE_GUILD, _null)) {
      integrations = obj.getProps().integrations;
      if (null == integrations) {
        c17 = true;
      }
      if (integrations == null) {
        integrations = [];
      }
      closure_11 = integrations;
    }
    if (null != _null) {
      let webhooksForGuild;
      if (PermissionStore.can(constants2.MANAGE_WEBHOOKS, _null)) {
        webhooksForGuild = WebhooksStore.getWebhooksForGuild(_null.id);
      }
      closure_12 = webhooksForGuild;
      if (!arg0) {
        if (null != user) {
          let id = user.id;
          const found = closure_11.find((id) => id.id === integrationId);
          if (null != found) {
            user = found;
          }
        }
      }
      if (null != user2) {
        id = user2.id;
        const found1 = closure_12.find((id) => id.id === webhookId);
        if (null != found1) {
          user2 = found1;
        }
      }
      c13 = null;
      CLOSED = FormStates.OPEN;
      errors = {};
      c20 = false;
    }
    webhooksForGuild = [];
  }
  closure_11 = [];
}
({ GuildSettingsSections: metroImportDefault, FormStates } = Constants);
({ Permissions: c9, IntegrationSettingsSections: c10 } = Constants);
const unpackModuleId = [];
const authStore2 = [];
let c13 = null;
let c14 = null;
let c15 = null;
let c16 = false;
let c17 = false;
let CLOSED = FormStates.CLOSED;
let errors = {};
let c20 = false;
let c21 = null;
let closure_23 = module_12.debounce(() => {
  const tmp = c20;
  if (tmp) {
    if (null != user) {
      let id = user.id;
      const obj2 = module_12;
      if (obj2.isEqual(user, closure_11.find((id) => id.id === integrationId))) {
        c20 = false;
      }
    } else {
      let isEqualResult = null != user2;
      if (isEqualResult) {
        id = user2.id;
        const obj = module_12;
        isEqualResult = obj.isEqual(user2, closure_12.find((id) => id.id === webhookId));
      }
      if (isEqualResult) {
        c20 = false;
      }
    }
    const tmp14 = c20;
    if (!tmp14) {
      guildSettingsIntegrationsStore.emitChange();
    }
  }
}, 500);
const Store = get_initializedDefault.Store;
class GuildSettingsIntegrationsStore extends Store {
  initialize() {
    this.waitFor(GuildSettingsStore, WebhooksStore, PermissionStore);
  }
  hasChanges() {
    return c20;
  }
  getErrors() {
    return errors;
  }
  getSection() {
    let OVERVIEW = _false;
    if (_false == null) {
      OVERVIEW = constants3.OVERVIEW;
    }
    return OVERVIEW;
  }
  getSectionId() {
    return c21;
  }
  getIntegration(arg0) {
    let closure_0 = arg0;
    return closure_11.find((id) => id.id === integrationId);
  }
  getWebhook(arg0) {
    let closure_0 = arg0;
    return closure_12.find((id) => id.id === webhookId);
  }
  isFetching() {
    return c17 || c16;
  }
  showNotice() {
    return this.hasChanges();
  }
  getApplication(arg0) {
    let closure_0 = arg0;
    const found = closure_11.find((application) => {
      application = application.application;
      let id;
      if (application != null) {
        id = application.id;
      }
      return id === closure_0;
    });
    let application;
    if (found != null) {
      application = found.application;
    }
    return application;
  }
}
const prototype = GuildSettingsIntegrationsStore.prototype;
Object.defineProperty(prototype, "guild", {
  get: function guild() {
    return c2;
  },
  set: undefined
});
Object.defineProperty(prototype, "integrations", {
  get: function integrations() {
    return closure_11;
  },
  set: undefined
});
Object.defineProperty(prototype, "webhooks", {
  get: function webhooks() {
    return closure_12;
  },
  set: undefined
});
Object.defineProperty(prototype, "editedCommandId", {
  get: function editedCommandId() {
    return c13;
  },
  set: undefined
});
Object.defineProperty(prototype, "editedIntegration", {
  get: function editedIntegration() {
    return c14;
  },
  set: undefined
});
Object.defineProperty(prototype, "editedWebhook", {
  get: function editedWebhook() {
    return c15;
  },
  set: undefined
});
Object.defineProperty(prototype, "formState", {
  get: function formState() {
    return CLOSED;
  },
  set: undefined
});
GuildSettingsIntegrationsStore.displayName = "GuildSettingsIntegrationsStore";
let obj = {
  INTEGRATION_SETTINGS_INIT: function handleIntegrationSettingsInit() {
    handleInit(false);
  },
  INTEGRATION_SETTINGS_SAVE_SUCCESS: function handleIntegrationSettingsSaveSuccess() {
    handleInit(true);
  },
  GUILD_SETTINGS_INIT: handleSetSection,
  GUILD_SETTINGS_SET_SECTION: handleSetSection,
  INTEGRATION_SETTINGS_SET_SECTION: function handleSetSubSection(arg0) {
    let closure_1_3;
    ({ section: closure_1_3, sectionId: c21 } = arg0);
  },
  INTEGRATION_SETTINGS_START_EDITING_COMMAND: function handleStartEditingCommand(commandId) {
    commandId = commandId.commandId;
    let c14 = null;
    let c15 = null;
    errors = {};
    c20 = true;
  },
  INTEGRATION_SETTINGS_STOP_EDITING_COMMAND: function handleStopEditingCommand(arg0) {
    if (null != c13) {
      if (c13 === tmp) {
        c13 = null;
        errors = {};
        c20 = false;
      }
    }
    return false;
  },
  INTEGRATION_SETTINGS_START_EDITING_INTEGRATION: function handleStartEditingIntegration(integrationId) {
    integrationId = integrationId.integrationId;
    const found = closure_11.find((id) => id.id === integrationId);
    if (null == found) {
      return false;
    } else {
      let c14 = found;
      c13 = null;
      let c15 = null;
      errors = {};
      c20 = false;
    }
  },
  INTEGRATION_SETTINGS_STOP_EDITING_INTEGRATION: function handleStopEditingIntegration() {
    let c14 = null;
    errors = {};
    c20 = false;
  },
  INTEGRATION_SETTINGS_UPDATE_INTEGRATION: function handleUpdateIntegrationSettings(settings) {
    settings = settings.settings;
    if (null == user) {
      return false;
    } else {
      const obj = {};
      const merged = Object.assign(user);
      user = obj;
      const tmp2 = null != settings.enableEmoticons && user.enable_emoticons !== settings.enableEmoticons;
      if (tmp2) {
        user.enable_emoticons = settings.enableEmoticons;
        c20 = true;
      }
      const tmp4 = null != settings.expireBehavior && user.expire_behavior !== settings.expireBehavior;
      if (tmp4) {
        user.expire_behavior = settings.expireBehavior;
        c20 = true;
      }
      const tmp7 = null != settings.expireGracePeriod && user.expire_grace_period !== settings.expireGracePeriod;
      if (tmp7) {
        user.expire_grace_period = settings.expireGracePeriod;
        c20 = true;
      }
      const tmp10 = c20;
      if (tmp10) {
        closure_23();
      }
    }
  },
  INTEGRATION_SETTINGS_UPDATE_WEBHOOK: function handleUpdateWebhookSettings(settings) {
    settings = settings.settings;
    if (null == user2) {
      return false;
    } else {
      const obj = {};
      const merged = Object.assign(user2);
      user2 = obj;
      const tmp2 = null != settings.name && user2.name !== settings.name;
      if (tmp2) {
        user2.name = settings.name;
        c20 = true;
      }
      const tmp4 = undefined !== settings.avatar && user2.avatar !== settings.avatar;
      if (tmp4) {
        user2.avatar = settings.avatar;
        c20 = true;
      }
      const tmp7 = null != settings.channelId && user2.channel_id !== settings.channelId;
      if (tmp7) {
        user2.channel_id = settings.channelId;
        c20 = true;
      }
      const tmp10 = c20;
      if (tmp10) {
        closure_23();
      }
    }
  },
  INTEGRATION_SETTINGS_START_EDITING_WEBHOOK: function handleStartEditingWebhook(webhookId) {
    webhookId = webhookId.webhookId;
    const found = closure_12.find((id) => id.id === webhookId);
    if (null == found) {
      return false;
    } else {
      let c15 = found;
      c13 = null;
      let c14 = null;
      errors = {};
      c20 = false;
    }
  },
  INTEGRATION_SETTINGS_STOP_EDITING_WEBHOOK: function handleStopEditingWebhook() {
    let c15 = null;
    errors = {};
    c20 = false;
  },
  GUILD_SETTINGS_CLOSE: function handleClose() {
    let c2 = null;
    closure_11 = [];
    closure_12 = [];
    c13 = null;
    let c14 = null;
    let c15 = null;
    CLOSED = FormStates.CLOSED;
    c20 = false;
  },
  GUILD_SETTINGS_LOADED_INTEGRATIONS: function handleLoadedIntegrationsUpdate(integrations) {
    let items;
    function _loop2() {
      let closure_0 = tmp2;
      const found = integrations.find((id) => {
        if (id.id === id.id) {
          return true;
        }
      });
      if (null != found) {
        const obj = {};
        const merged = Object.assign(tmp2);
        const merged1 = Object.assign(found);
        let id;
        if (user != null) {
          id = user.id;
        }
        if (id === obj.id) {
          if (false === obj.enabled) {
            user = null;
          } else {
            const tmp14 = c20;
            if (!tmp14) {
              user = obj;
            }
          }
        }
        items[diff1] = obj;
      } else {
        let id1;
        if (user != null) {
          id1 = user.id;
        }
        if (id1 === items[diff1].id) {
          user = null;
        }
        items.splice(diff1, 1);
      }
    }
    integrations = integrations.integrations;
    let diff1;
    if (null != _null) {
      if (tmp2 === _null.id) {
        if (CLOSED !== FormStates.SUBMITTING) {
          const flag = false;
          c17 = false;
          function _loop(iter) {
            let closure_0 = iter;
            if (null == items.find((id) => {
              if (id.id === id.id) {
                return true;
              }
            })) {
              items.push(iter);
              let type1;
              const type = iter.type;
              if (user != null) {
                type1 = user.type;
              }
              let tmp4 = type === type1;
              if (tmp4) {
                const account = iter.account;
                let id;
                if (account != null) {
                  id = account.id;
                }
                const account2 = user.account;
                let id1;
                if (account2 != null) {
                  id1 = account2.id;
                }
                tmp4 = id === id1;
              }
              if (tmp4) {
                user = iter;
              }
            }
          }
          const iter = integrations[Symbol.iterator]();
          let tmp4 = iter;
          while (iter !== undefined) {
            let _loopResult = _loop(iter.next());
            continue;
          }
          let diff = items.length - 1;
          diff1 = diff;
          if (0 <= diff) {
            do {
              let tmp8 = _loop2();
              diff1 = diff - 1;
              diff = diff1;
            } while (0 <= diff1);
          }
          items = [];
          HermesBuiltin.arraySpread(items, items, 0);
          let tmp14 = closure_23();
        }
      }
    }
    return false;
  },
  WEBHOOKS_UPDATE: function handleWebhooksUpdate(arg0) {
    let items;
    let webhooks;
    function _loop3() {
      importDefault = tmp2;
      if (null != importDefault) {
        let channel_id;
        if (items[diff1] != null) {
          channel_id = tmp2.channel_id;
        }
        if (channel_id !== tmp3) {
          return 1;
        }
      }
      const found = webhooks.find((id) => {
        if (id.id === id.id) {
          return true;
        }
      });
      if (null != found) {
        const obj = {};
        const merged = Object.assign(tmp2);
        const merged1 = Object.assign(found);
        items[diff1] = obj;
        let tmp16 = c20;
        if (!tmp16) {
          let id;
          if (user != null) {
            id = user.id;
          }
          tmp16 = id !== obj.id;
        }
        if (!tmp16) {
          user = obj;
        }
      } else {
        let id1;
        if (user != null) {
          id1 = user.id;
        }
        if (id1 === items[diff1].id) {
          user = null;
        }
        items.splice(diff1, 1);
      }
    }
    function _loop4(item10015) {
      let closure_0 = item10015;
      if (null == items.find((id) => {
        if (id.id === id.id) {
          return true;
        }
      })) {
        items.push(item10015);
      }
    }
    ({ channelId: importDefault, webhooks } = arg0);
    let diff1;
    c16 = false;
    if (null != diff1) {
      if (tmp2 === diff1.id) {
        if (null != webhooks) {
          let tmp16 = FormStates;
          if (CLOSED !== FormStates.SUBMITTING) {
            let diff = items.length - 1;
            diff1 = diff;
            if (0 <= diff) {
              do {
                let tmp3 = _loop3();
                diff1 = diff - 1;
                diff = diff1;
              } while (0 <= diff1);
            }
            for (const item10015 of webhooks) {
              let tmp8 = _loop4(item10015);
              continue;
            }
            items = [];
            HermesBuiltin.arraySpread(items, items, 0);
            closure_23();
          }
        }
      }
    }
  },
  INTEGRATION_SETTINGS_SUBMITTING: function handleSubmitting() {
    CLOSED = FormStates.SUBMITTING;
    errors = {};
  },
  INTEGRATION_SETTINGS_SAVE_FAILURE: function handleSaveFailure(errors) {
    if (CLOSED !== FormStates.SUBMITTING) {
      return false;
    } else {
      CLOSED = tmp.OPEN;
      errors = errors.errors;
      if (errors == null) {
        errors = {};
      }
    }
  }
};
const guildSettingsIntegrationsStore = new GuildSettingsIntegrationsStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/guild_settings/integrations/GuildSettingsIntegrationsStore.tsx");

export default guildSettingsIntegrationsStore;
