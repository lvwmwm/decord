// Module ID: 12579
// Function ID: 12580
// Name: InteractionModalUtils
// Dependencies: [5, 32, 19, 502, 5162, 8354, 5223, 5342, 8361, 12580, 8760, 1071, 8759, 2124, 1417, 5504, 7813, 504, 6789, 11, 572, 10067, 1114, 38, 6242, 11163, 8763, 6247, 6641, 1288, 1088, 2]
// Exports: useIframeModalState, useIsFirstTextInputInModal, useModalState

// Module 12579 (InteractionModalUtils)
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1417 */;
import Server from "Server" /* 2124 */;
import DraftStore from "DraftStore" /* 8354 */;
import ComponentStateContext from "ComponentStateContext" /* 8759 */;
import UploadAttachmentActionCreatorsDefault from "UploadAttachmentActionCreators" /* 10067 */;
import InteractionModalStore2 from "InteractionModalStore" /* 12580 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import GuildMemberStore from "GuildMemberStore" /* 5223 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8361 */;
import LocalInteractionComponentStateStore from "LocalInteractionComponentStateStore" /* 8760 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const InteractionModalStore = InteractionModalStore2;
let _require, c0, c1, c5, c6, importDefault, set;

let tmp5;
const getURLForApplicationDefault = tmp5(5504);
function getData(arg0, arr, arg2) {
  const f104841 = (type) => {
    let components;
    let items;
    let mapped;
    let mapped1;
    let type6;
    let value;
    let value3;
    let value4;
    let values;
    let values2;
    type = type.type;
    if (Server.ComponentType.ACTION_ROW === type) {
      const obj5 = { type: type.type, components: components.map(f104841) };
      components = type.components;
      return obj5;
    } else if (Server.ComponentType.TEXT_INPUT === type) {
      const iter4 = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
      const obj6 = { type: null, custom_id: null, value };
      ({ type: obj10.type, customId: obj10.custom_id } = type);
      let type1;
      if (iter4 != null) {
        type1 = iter4.type;
      }
      value = null;
      if (type1 === type.type) {
        value = iter4.value;
      }
      return obj6;
    } else if (Server.ComponentType.FILE_UPLOAD === type) {
      const interactionComponentState = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
      let type2;
      if (interactionComponentState != null) {
        type2 = interactionComponentState.type;
      }
      let uploadIds = null;
      if (type2 === type.type) {
        uploadIds = interactionComponentState.uploadIds;
      }
      const obj11 = { type: null, custom_id: null, values: mapped };
      ({ type: obj9.type, customId: obj9.custom_id } = type);
      mapped = undefined;
      if (uploadIds != null) {
        mapped = uploadIds.map((item) => {
          closure_0 = item;
          uploads = uploads.uploads;
          return uploads.findIndex((id) => id.id === closure_0);
        });
      }
      if (mapped == null) {
        mapped = null;
      }
      return obj11;
    } else if (Server.ComponentType.STRING_SELECT === type) {
      const interactionComponentState1 = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
      const obj21 = { type: null, custom_id: null, values };
      ({ type: obj8.type, customId: obj8.custom_id } = type);
      let type3;
      if (interactionComponentState1 != null) {
        type3 = interactionComponentState1.type;
      }
      values = null;
      if (type3 === type.type) {
        values = interactionComponentState1.values;
      }
      return obj21;
    } else {
      if (Server.ComponentType.USER_SELECT !== type) {
        if (Server.ComponentType.ROLE_SELECT !== type) {
          if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
            if (Server.ComponentType.CHANNEL_SELECT !== type) {
              if (Server.ComponentType.TEXT_DISPLAY === type) {
                return { type: type.type };
              } else if (Server.ComponentType.LABEL === type) {
                const obj23 = { type: type.type, component: items.map(f104841)[0] };
                items = [type.component];
                return obj23;
              } else if (Server.ComponentType.RADIO_GROUP === type) {
                const iter3 = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
                const obj24 = { type: null, custom_id: null, value: value3 };
                ({ type: obj4.type, customId: obj4.custom_id } = type);
                let type4;
                if (iter3 != null) {
                  type4 = iter3.type;
                }
                value3 = null;
                if (type4 === type.type) {
                  value3 = iter3.value;
                }
                return obj24;
              } else if (Server.ComponentType.CHECKBOX_GROUP === type) {
                const interactionComponentState2 = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
                const obj25 = { type: null, custom_id: null, values: values2 };
                ({ type: obj3.type, customId: obj3.custom_id } = type);
                let type5;
                if (interactionComponentState2 != null) {
                  type5 = interactionComponentState2.type;
                }
                values2 = null;
                if (type5 === type.type) {
                  values2 = interactionComponentState2.values;
                }
                return obj25;
              } else if (Server.ComponentType.CHECKBOX === type) {
                const iter2 = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
                const obj26 = { type: null, custom_id: null, value: type6 === type.type && iter2.value };
                ({ type: obj2.type, customId: obj2.custom_id } = type);
                type6 = undefined;
                if (iter2 != null) {
                  type6 = iter2.type;
                }
                return obj26;
              } else if (Server.ComponentType.COLOR_PICKER === type) {
                const iter = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
                obj = { type: null, custom_id: null, value: value4 };
                ({ type: obj.type, customId: obj.custom_id } = type);
                let type7;
                if (iter != null) {
                  type7 = iter.type;
                }
                value4 = null;
                if (type7 === type.type) {
                  value4 = iter.value;
                }
                return obj;
              } else {
                _modDef38(false, "unreachable");
              }
            }
          }
        }
      }
      const interactionComponentState3 = LocalInteractionComponentStateStore.getInteractionComponentState(closure_0, type.id);
      const obj27 = { type: null, custom_id: null, values: mapped1 };
      ({ type: obj7.type, customId: obj7.custom_id } = type);
      let type8;
      if (interactionComponentState3 != null) {
        type8 = interactionComponentState3.type;
      }
      mapped1 = null;
      if (type8 === type.type) {
        const selectedOptions = interactionComponentState3.selectedOptions;
        mapped1 = selectedOptions.map((value) => value.value);
      }
      return obj27;
    }
  };
  let closure_0 = arg0;
  let closure_1 = arg2;
  return arr.map(f104841);
}
function getUploadsForModal(id, arg1) {
  let closure_0 = arg1;
  const uploads = UploadAttachmentStore.getUploads(id, DraftType.InteractionModal);
  return uploads.filter((id) => {
    obj = components(customId[24]);
    const result = obj.deserializeComponentUploadId(id.id);
    let containerId;
    if (result != null) {
      containerId = result.containerId;
    }
    return containerId === closure_0;
  });
}
function submitModal() {
  return obj(...arguments);
}
let obj = function _submitModal() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_1;
    let closure_2;
    let constants;
    let obj5;
    let tmp;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const tmp13 = tmp3;
      if (tmp4 === 3) {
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
          let arr;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_4 = tmp2;
              let closure_3 = tmp;
              channel = undefined;
              let length;
              let components;
              const channelId = closure_0.channelId;
              channel = channel.getChannel(channelId);
              _modDef38(null != channel, "expected channel");
              arr = getUploadsForModal(channelId, closure_0.customId);
              let tmp6;
              const tmp22 = closure_0;
              const tmp24 = nonce;
              const tmp27 = importDefault;
              if (arr.length > 0) {
                tmp6 = tmp27(tmp28[25])(arr);
              }
              const tmp8 = require("InteractionActionCreators");
              const obj4 = { data: obj5, preflight: tmp6 };
              obj5 = { interactionType: require("InteractionTypes").InteractionTypes.MODAL_SUBMIT, applicationId: tmp22.application.id };
              const addQueued = tmp8.addQueued;
              addQueued(tmp24, obj4);
              c5 = 1;
              c6 = 1;
              const obj6 = { value: tmp6, done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            length = arr.map((item, index) => {
              obj = closure_1_0(nonce[28]);
              return obj.getAttachmentPayload(item, index);
            });
            const obj7 = { uploads: arr };
            components = closure_132_16(closure_0.customId, closure_0.components, obj7);
            function send() {
              let body;
              let obj5;
              let tmp9;
              const tmp = closure_1_3;
              if (null != closure_1_3) {
                let aborted;
                if (signal != null) {
                  aborted = tmp13.aborted;
                }
                if (!aborted) {
                  const HTTP = closure_0(nonce[29]).HTTP;
                  const request = { url: constants.INTERACTIONS, body, signal, rejectWithError: false };
                  body = { type: closure_0(nonce[27]).InteractionTypes.MODAL_SUBMIT, application_id: closure_1_0.application.id, channel_id: null, guild_id: null, data: obj5, session_id: components.getSessionId(), nonce };
                  const post = HTTP.post;
                  ({ id: obj2.channel_id, guild_id: obj2.guild_id } = tmp);
                  obj5 = { id: null, custom_id: null, components, attachments: tmp9 };
                  ({ id: obj3.id, customId: obj3.custom_id } = closure_1_0);
                  tmp9 = undefined;
                  if (length.length > 0) {
                    tmp9 = length;
                  }
                  const postResult = post(request);
                  postResult.catch((error) => {
                    if (429 === error.status) {
                      const _setTimeout = setTimeout;
                      const timerId = setTimeout(closure_1_7, error.body.retry_after * signal(nonce[30]).Millis.SECOND);
                    } else {
                      obj = closure_2_0(nonce[26]);
                      obj.setFailed(closure_1_2);
                    }
                  });
                }
              }
            }
            send();
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp10) {
          c6 = 3;
          throw tmp10;
        }
      }
    }
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
const DraftType = DraftStore.DraftType;
const InteractionModalState = InteractionModalStore2.InteractionModalState;
const Endpoints = Constants.Endpoints;
let result = size.fileFinishedImporting("modules/interaction_components/InteractionModalUtils.tsx");

export function useIsFirstTextInputInModal(id) {
  obj = ComponentStateContext;
  const componentStateContext = obj.useComponentStateContext();
  let first;
  if (componentStateContext != null) {
    const modal = componentStateContext.modal;
    if (modal != null) {
      first = modal.components[0];
    }
  }
  let type;
  if (first != null) {
    type = first.type;
  }
  let tmp6 = type === tmp(2124).ComponentType.ACTION_ROW;
  if (tmp6) {
    const first1 = first.components[0];
    id = undefined;
    if (first1 != null) {
      id = first1.id;
    }
    tmp6 = id === id;
  }
  if (!tmp6) {
    let type1;
    if (first != null) {
      type1 = first.type;
    }
    tmp6 = type1 === Server.ComponentType.LABEL && first.component.id === id;
    type1 === Server.ComponentType.LABEL && first.component.id === id;
  }
  return tmp6;
}
export function useModalState(components, arg1) {
  let application;
  let closure_1;
  let closure_3;
  let closure_6;
  let customId;
  let first;
  let tmp3;
  let tmp7;
  let tmp8;
  _require = components;
  importDefault = arg1;
  ({ application, customId } = components);
  components = components.components;
  let tmp = require("useUnmountAbortSignal")();
  _asyncToGenerator = tmp;
  let tmp2 = _slicedToArray(first.useState(null), 2);
  [tmp3, _slicedToArray] = tmp2;
  [first, closure_6] = first.useState(null);
  [tmp7, tmp8] = _slicedToArray(first.useState({}), 2);
  const tmp6 = _slicedToArray(first.useState({}), 2);
  obj = require("get initialized");
  const items = [InteractionModalStore];
  const items1 = [first];
  const stateFromStores = obj.useStateFromStores(items, () => InteractionModalStore.getModalState(first), items1);
  const tmp10 = require("react")(() => {
    set = new Set();
    return set;
  });
  let closure_8 = tmp10;
  const items2 = [tmp, components, tmp10];
  const items3 = [first, stateFromStores, arg1, customId, components.channelId];
  const callback = first.useCallback(_asyncToGenerator(async (arg0, value) => {
    let v1;
    function validate(arr) {
      c0 = true;
      const item = arr.forEach((fn) => {
        if (!fn()) {
          c0 = false;
        }
      });
      return c0;
    }
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            _slicedToArray(null);
            closure_6(null);
            const tmp19 = closure_6;
            if (validate(closure_8)) {
              const _Date = Date;
              const obj2 = c1(customId[19]);
              const fromTimestampResult = obj2.fromTimestamp(Date.now());
              tmp19(fromTimestampResult);
              c1 = 1;
              c0 = 1;
              const obj5 = { value: submitModal(components, closure_3, fromTimestampResult), done: false };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          obj = { value, done: true };
          return obj;
        }
        c0 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp12) {
        c0 = 3;
        throw tmp12;
      }
    }
  }), items2);
  const effect = first.useEffect(() => {
    const tmp = stateFromStores;
    const tmp2 = InteractionModalState;
    if (stateFromStores === InteractionModalState.SUCCEEDED) {
      obj = DispatcherDefault;
      const obj2 = { type: "CLEAR_INTERACTION_MODAL_STATE", customId };
      obj.dispatch(obj2);
      components = customId;
      const removeFiles = UploadAttachmentActionCreatorsDefault.removeFiles;
      const channelId = components.channelId;
      UploadAttachmentActionCreatorsDefault;
      const uploads = UploadAttachmentStore.getUploads(components.channelId, DraftType.InteractionModal);
      const found = uploads.filter((id) => {
        obj = components(customId[24]);
        const result = obj.deserializeComponentUploadId(id.id);
        let containerId;
        if (result != null) {
          containerId = result.containerId;
        }
        return containerId === closure_0;
      });
      removeFiles(channelId, found.map((id) => id.id), DraftType.InteractionModal);
      closure_1();
    }
    if (tmp === tmp2.ERRORED) {
      const intl = intl2.intl;
      _slicedToArray(intl.string(intl2.t.uJgdEu));
    }
  }, items3);
  const items4 = [, , , ];
  ({ id: arr5[0], icon: arr5[1], name: arr5[2], bot: arr5[3] } = application);
  const memo = first.useMemo(() => {
    let bot;
    let name;
    const guildId = SelectedGuildStore.getGuildId();
    let member;
    if (null != guildId) {
      if (null != application.bot) {
        member = GuildMemberStore.getMember(guildId, tmp3.bot.id);
      }
    }
    obj = { id: application.id, icon: application.icon, botIconFirst: true, bot, guildMember: member };
    bot = undefined;
    const getApplicationIconURL = AvatarUtilsDefault.getApplicationIconURL;
    AvatarUtilsDefault;
    if (null != member) {
      bot = tmp8.bot;
    }
    let nick;
    const obj2 = { applicationIconURL: getApplicationIconURL(obj), applicationName: name, applicationBaseUrl: getURLForApplicationDefault(application.id) };
    if (member != null) {
      nick = member.nick;
    }
    if (null != nick) {
      name = member.nick;
    } else if (null != application.bot) {
      name = tmp8.bot.username;
    } else {
      name = tmp8.name;
    }
    return obj2;
  }, items4);
  let obj2 = { components, applicationIconURL: memo.applicationIconURL, applicationName: memo.applicationName, submissionState: stateFromStores, error: tmp3, validators: tmp10, validationErrors: tmp7, setValidationErrors: tmp8, onSubmit: callback };
  return obj2;
}
export function useIframeModalState(channelId) {
  let application;
  let applicationIconURL;
  let applicationName;
  let customId;
  ({ application, customId } = channelId);
  const items = [, , , ];
  ({ id: arr[0], icon: arr[1], name: arr[2], bot: arr[3] } = application);
  const memo = react.useMemo(() => {
    let bot;
    let name;
    const guildId = SelectedGuildStore.getGuildId();
    let member;
    if (null != guildId) {
      if (null != application.bot) {
        member = GuildMemberStore.getMember(guildId, tmp3.bot.id);
      }
    }
    obj = { id: application.id, icon: application.icon, botIconFirst: true, bot, guildMember: member };
    bot = undefined;
    const getApplicationIconURL = AvatarUtilsDefault.getApplicationIconURL;
    AvatarUtilsDefault;
    if (null != member) {
      bot = tmp8.bot;
    }
    let nick;
    const obj2 = { applicationIconURL: getApplicationIconURL(obj), applicationName: name, applicationBaseUrl: getURLForApplicationDefault(application.id) };
    if (member != null) {
      nick = member.nick;
    }
    if (null != nick) {
      name = member.nick;
    } else if (null != application.bot) {
      name = tmp8.bot.username;
    } else {
      name = tmp8.name;
    }
    return obj2;
  }, items);
  const applicationBaseUrl = memo.applicationBaseUrl;
  ({ applicationIconURL, applicationName } = memo);
  const channel = ChannelStore.getChannel(channelId.channelId);
  const tmp3 = _modDef38(null != channel, "channel should not be null");
  const queryParams = { instance_id: "" + channelId.channelId + ":" + application.id + ":" + customId, custom_id: customId, channel_id: channelId.channelId };
  const tmp4 = null != channel.guild_id && "" !== channel.guild_id;
  if (tmp4) {
    queryParams.guild_id = channel.guild_id;
  }
  let str = applicationBaseUrl;
  const _URL = URL;
  if (applicationBaseUrl == null) {
    str = "";
  }
  const str2 = new _URL(str);
  str2.pathname = channelId.iframePath;
  let obj2 = { applicationIconURL, applicationName, applicationBaseUrl, queryParams, iframeUrl: str2.toString() };
  return obj2;
}
export { submitModal };
