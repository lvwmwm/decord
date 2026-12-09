// Module ID: 6135
// Function ID: 6136
// Name: InteractionComponentUtils
// Dependencies: [6136, 3, 1416, 1113, 6138, 6140, 6141, 2123, 6142, 6143, 1271, 1257, 6144, 6145, 6158, 2]
// Exports: canSelectBeEmpty, deserializeComponentUploadId, getAllTextDisplayContent, getFileUploadComponentSubtitle, getFirstInteractionComponentMedia, getLayoutComponentErrorText, getOverflowMenuComponentActionSheetKey, getParents, getSelectPlaceholder, isActionComponent, makeComponentUploadId, transformComponents

// Module 6135 (InteractionComponentUtils)
import LoggerDefault from "Logger" /* 3 */;
import intl7 from "intl" /* 1113 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import v1 from "v1" /* 1271 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import Server from "Server" /* 2123 */;
import CheckpointConstants from "CheckpointConstants" /* 6136 */;
import interactionCallbackErrorReason from "interactionCallbackErrorReason" /* 6138 */;
import InteractionTypes from "InteractionTypes" /* 6140 */;
import interactions_InteractionTypes from "interactions/InteractionTypes" /* 6141 */;
import getComponentChildren from "getComponentChildren" /* 6142 */;
import InteractionComponentTypes from "InteractionComponentTypes" /* 6144 */;
import size from "module_2" /* 2 */;

let importDefault;

function flattenComponents(components) {
  map = new Map();
  const tmp2 = components[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = flattenComponent(map, tmp3);
    continue;
  }
  return map;
}
function flattenComponent(map, id) {
  const result = map.set(id.id, id);
  const obj = getComponentChildren;
  const componentChildren = obj.getComponentChildren(id);
  const tmp3 = componentChildren[Symbol.iterator]();
  while (tmp3 !== undefined) {
    let tmp6 = flattenComponent(map, tmp4);
    continue;
  }
}
function findChildComponent(accessory, componentId) {
  const obj = getComponentChildren;
  const componentChildren = obj.getComponentChildren(accessory);
  const iter = componentChildren[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if (nextResult.id === componentId) {
      iter.return();
      return nextResult;
    } else {
      let tmp6 = findChildComponent(tmp3, componentId);
      if (null != tmp6) {
        iter.return();
        return tmp6;
      }
    }
  }
  return null;
}
function transformComponent(type) {
  let SMALL;
  let animated;
  let animated2;
  let c1;
  let divider;
  let emojiURL;
  let emojiURL2;
  let found;
  let found2;
  let items;
  let mapped3;
  let options;
  let required;
  let required10;
  let required2;
  let required3;
  let required4;
  let required5;
  let required6;
  let required7;
  let required8;
  let required9;
  let tmp18;
  let tmpResult;
  let tmpResult4;
  let tmpResult5;
  function getChildComponent(dependencyMap) {
    const tmp = transformComponent(dependencyMap);
    let tmp2 = null;
    if (null != tmp) {
      tmp2 = tmp;
    }
    return tmp2;
  }
  type = type.type;
  let tmp = getChildComponent;
  let tmp2 = dependencyMap;
  let flag = false;
  if (getChildComponent(2123).ComponentType.UNKNOWN !== type) {
    if (tmp(2123).ComponentType.ACTION_ROW !== type) {
      if (tmp(2123).ComponentType.BUTTON !== type) {
        if (tmp(2123).ComponentType.STRING_SELECT !== type) {
          if (tmp(2123).ComponentType.TEXT_INPUT !== type) {
            if (tmp(2123).ComponentType.USER_SELECT !== type) {
              if (tmp(2123).ComponentType.ROLE_SELECT !== type) {
                if (tmp(2123).ComponentType.MENTIONABLE_SELECT !== type) {
                  if (tmp(2123).ComponentType.CHANNEL_SELECT !== type) {
                    if (tmp(2123).ComponentType.SECTION !== type) {
                      if (tmp(2123).ComponentType.TEXT_DISPLAY !== type) {
                        if (tmp(2123).ComponentType.THUMBNAIL !== type) {
                          if (tmp(2123).ComponentType.MEDIA_GALLERY !== type) {
                            if (tmp(2123).ComponentType.FILE !== type) {
                              if (tmp(2123).ComponentType.SEPARATOR !== type) {
                                if (tmp(2123).ComponentType.CONTENT_INVENTORY_ENTRY !== type) {
                                  if (tmp(2123).ComponentType.CONTAINER !== type) {
                                    if (tmp(2123).ComponentType.LABEL !== type) {
                                      if (tmp(2123).ComponentType.FILE_UPLOAD !== type) {
                                        if (tmp(2123).ComponentType.CHECKPOINT_CARD !== type) {
                                          if (tmp(2123).ComponentType.RADIO_GROUP !== type) {
                                            if (tmp(2123).ComponentType.CHECKBOX_GROUP !== type) {
                                              if (tmp(2123).ComponentType.CHECKBOX !== type) {
                                                if (tmp(2123).ComponentType.COLLAPSIBLE !== type) {
                                                  if (tmp(2123).ComponentType.OVERFLOW_MENU !== type) {
                                                    if (tmp(2123).ComponentType.MENU_ACTION_ITEM !== type) {
                                                      if (tmp(2123).ComponentType.COLOR_PICKER !== type) {
                                                        flag = false;
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    flag = true;
  }
  if (flag) {
    importDefault = true;
    const type2 = type.type;
    if (tmp(2123).ComponentType.ACTION_ROW === type2) {
      let components = type.components;
      let mapped = components.map(getChildComponent);
      let obj6 = { type: tmp(2123).ComponentType.ACTION_ROW, id: type.id, components: found };
      found = mapped.filter(tmp(1257).isNotNullish);
      return obj6;
    } else if (tmp(2123).ComponentType.BUTTON === type2) {
      let tmp53;
      if (null != type.emoji) {
        const emoji2 = type.emoji;
        if (typeof getEmoji === "function") {
          const obj7 = { id: null, name: null, animated: null, src: emojiURL2 };
          ({ id: obj32.id, name: obj32.name, animated: obj32.animated } = emoji2);
          emojiURL2 = undefined;
          if (null != emoji2.id) {
            const obj13 = { id: null, animated: animated2, size: 48 };
            ({ id: obj33.id, animated: animated2 } = emoji2);
            const getEmojiURL2 = AvatarUtilsDefault.getEmojiURL;
            AvatarUtilsDefault;
            if (!animated2) {
              animated2 = false;
            }
            emojiURL2 = getEmojiURL2(obj13);
          }
          tmp53 = obj7;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
      ({ id: obj34.id, custom_id: obj34.customId, style: obj34.style, disabled: obj34.disabled, url: obj34.url, label: obj34.label } = type);
      const obj20 = { type: tmp(2123).ComponentType.BUTTON, id: null, customId: null, style: null, disabled: null, url: null, label: null, emoji: tmp53, skuId: type.sku_id };
      return obj20;
    } else if (tmp(2123).ComponentType.STRING_SELECT === type2) {
      const obj23 = {
        type: tmp(2123).ComponentType.STRING_SELECT,
        id: null,
        customId: null,
        disabled: null,
        required: required10,
        options: options.map((label) => {
              let animated;
              let emojiURL;
              let tmp2;
              const obj = { type: InteractionComponentTypes.SelectOptionType.STRING, label: label.label, value: label.value, default: label.default, description: label.description, emoji: tmp2 };
              tmp2 = undefined;
              if (null != label.emoji) {
                const emoji = label.emoji;
                if (typeof getEmoji === "function") {
                  const obj5 = { id: null, name: null, animated: null, src: emojiURL };
                  ({ id: obj2.id, name: obj2.name, animated: obj2.animated } = emoji);
                  emojiURL = undefined;
                  if (tmp4) {
                    if (null != emoji.id) {
                      const obj6 = { id: null, animated, size: 48 };
                      ({ id: obj3.id, animated } = emoji);
                      const getEmojiURL = AvatarUtilsDefault.getEmojiURL;
                      AvatarUtilsDefault;
                      if (!animated) {
                        animated = false;
                      }
                      emojiURL = getEmojiURL(obj6);
                    }
                  }
                  tmp2 = obj5;
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }
              return obj;
            }),
        placeholder: null,
        minValues: null,
        maxValues: null
      };
      ({ id: obj31.id, custom_id: obj31.customId, disabled: obj31.disabled, required: required10 } = type);
      if (required10 == null) {
        required10 = false;
      }
      options = type.options;
      ({ placeholder: obj31.placeholder, min_values: obj31.minValues, max_values: obj31.maxValues } = type);
      return obj23;
    } else if (tmp(2123).ComponentType.TEXT_INPUT === type2) {
      const obj25 = { type: null, id: null, style: null, customId: null, label: null, value: null, placeholder: null, disabled: null, required: required9, minLength: null, maxLength: null };
      ({ type: obj30.type, id: obj30.id, style: obj30.style, custom_id: obj30.customId, label: obj30.label, value: obj30.value, placeholder: obj30.placeholder, disabled: obj30.disabled, required: required9 } = type);
      if (required9 == null) {
        required9 = false;
      }
      ({ min_length: obj30.minLength, max_length: obj30.maxLength } = type);
      return obj25;
    } else if (tmp(2123).ComponentType.USER_SELECT === type2) {
      const obj35 = { type: tmp(2123).ComponentType.USER_SELECT, id: null, customId: null, disabled: null, required: required8, placeholder: null, minValues: null, maxValues: null, defaultValues: null };
      ({ id: obj29.id, custom_id: obj29.customId, disabled: obj29.disabled, required: required8 } = type);
      if (required8 == null) {
        required8 = false;
      }
      ({ placeholder: obj29.placeholder, min_values: obj29.minValues, max_values: obj29.maxValues, default_values: obj29.defaultValues } = type);
      return obj35;
    } else if (tmp(2123).ComponentType.ROLE_SELECT === type2) {
      const obj36 = { type: tmp(2123).ComponentType.ROLE_SELECT, id: null, customId: null, disabled: null, required: required7, placeholder: null, minValues: null, maxValues: null, defaultValues: null };
      ({ id: obj28.id, custom_id: obj28.customId, disabled: obj28.disabled, required: required7 } = type);
      if (required7 == null) {
        required7 = false;
      }
      ({ placeholder: obj28.placeholder, min_values: obj28.minValues, max_values: obj28.maxValues, default_values: obj28.defaultValues } = type);
      return obj36;
    } else if (tmp(2123).ComponentType.MENTIONABLE_SELECT === type2) {
      const obj67 = { type: tmp(2123).ComponentType.MENTIONABLE_SELECT, id: null, customId: null, disabled: null, required: required6, placeholder: null, minValues: null, maxValues: null, defaultValues: null };
      ({ id: obj27.id, custom_id: obj27.customId, disabled: obj27.disabled, required: required6 } = type);
      if (required6 == null) {
        required6 = false;
      }
      ({ placeholder: obj27.placeholder, min_values: obj27.minValues, max_values: obj27.maxValues, default_values: obj27.defaultValues } = type);
      return obj67;
    } else if (tmp(2123).ComponentType.CHANNEL_SELECT === type2) {
      const obj68 = { type: tmp(2123).ComponentType.CHANNEL_SELECT, id: null, customId: null, disabled: null, required: required5, placeholder: null, minValues: null, maxValues: null, channelTypes: null, defaultValues: null };
      ({ id: obj26.id, custom_id: obj26.customId, disabled: obj26.disabled, required: required5 } = type);
      if (required5 == null) {
        required5 = false;
      }
      ({ placeholder: obj26.placeholder, min_values: obj26.minValues, max_values: obj26.maxValues, channel_types: obj26.channelTypes, default_values: obj26.defaultValues } = type);
      return obj68;
    } else if (tmp(2123).ComponentType.SECTION === type2) {
      const components1 = type.components;
      const mapped1 = components1.map(getChildComponent);
      const found1 = mapped1.filter(tmp(1257).isNotNullish);
      if (0 === found1.length) {
        return null;
      } else {
        let tmp41 = null;
        if (null != type.accessory) {
          const tmp43 = transformComponent(type.accessory);
          let tmp44 = null;
          if (null != tmp43) {
            tmp44 = tmp43;
          }
          tmp41 = tmp44;
        }
        const obj69 = { type: tmp(2123).ComponentType.SECTION, id: type.id, components: found1, accessory: tmp41 };
        return obj69;
      }
    } else if (tmp(2123).ComponentType.TEXT_DISPLAY === type2) {
      ({ id: obj24.id, content: obj24.content } = type);
      const obj70 = { type: tmp(2123).ComponentType.TEXT_DISPLAY, id: null, content: null };
      return obj70;
    } else if (tmp(2123).ComponentType.THUMBNAIL === type2) {
      const obj71 = { type: tmp(2123).ComponentType.THUMBNAIL, id: type.id, media: tmpResult.toUnfurledMediaItem(type.media), description: null, spoiler: null, size: null };
      ({ description: obj22.description, spoiler: obj22.spoiler, size: obj22.size } = type);
      tmpResult = tmp(6143);
      return obj71;
    } else if (tmp(2123).ComponentType.MEDIA_GALLERY === type2) {
      const obj72 = {
        type: tmp(2123).ComponentType.MEDIA_GALLERY,
        id: null,
        items: items.map((media) => {
              let obj2;
              const obj = { media: obj2.toUnfurledMediaItem(media.media), description: null, spoiler: null };
              ({ description: obj.description, spoiler: obj.spoiler } = media);
              obj2 = getChildComponent(dependencyMap[9]);
              return obj;
            })
      };
      ({ id: obj21.id, items } = type);
      return obj72;
    } else if (tmp(2123).ComponentType.FILE === type2) {
      const obj73 = { type: tmp(2123).ComponentType.FILE, id: type.id, file: tmpResult4.toUnfurledMediaItem(type.file), name: null, size: null, spoiler: null };
      ({ name: obj19.name, size: obj19.size, spoiler: obj19.spoiler } = type);
      tmpResult4 = tmp(6143);
      return obj73;
    } else if (tmp(2123).ComponentType.SEPARATOR === type2) {
      const obj74 = { type: tmp(2123).ComponentType.SEPARATOR, id: null, divider, spacing: SMALL };
      ({ id: obj18.id, divider } = type);
      if (divider == null) {
        divider = true;
      }
      SMALL = type.spacing;
      if (SMALL == null) {
        SMALL = tmp(2123).SeparatorSpacingSize.SMALL;
      }
      return obj74;
    } else if (tmp(2123).ComponentType.CONTENT_INVENTORY_ENTRY === type2) {
      let tmp38 = null;
      if (null != type.content_inventory_entry) {
        ({ id: obj17.id, content_inventory_entry: obj17.contentInventoryEntry } = type);
        tmp38 = { type: tmp(2123).ComponentType.CONTENT_INVENTORY_ENTRY, id: null, contentInventoryEntry: null };
        const obj75 = { type: tmp(2123).ComponentType.CONTENT_INVENTORY_ENTRY, id: null, contentInventoryEntry: null };
      }
      return tmp38;
    } else if (tmp(2123).ComponentType.CONTAINER === type2) {
      const components2 = type.components;
      const mapped2 = components2.map(getChildComponent);
      const obj76 = { type: tmp(2123).ComponentType.CONTAINER, id: null, accentColor: null, spoiler: null, components: found2 };
      found2 = mapped2.filter(tmp(1257).isNotNullish);
      ({ id: obj16.id, accent_color: obj16.accentColor, spoiler: obj16.spoiler } = type);
      return obj76;
    } else if (tmp(2123).ComponentType.LABEL === type2) {
      const tmp33 = transformComponent(type.component);
      let tmp35 = null;
      if (null != tmp33) {
        tmp35 = tmp33;
      }
      let tmp36 = null;
      if (null != tmp35) {
        ({ id: obj15.id, label: obj15.label, description: obj15.description } = type);
        tmp36 = { type: tmp(2123).ComponentType.LABEL, id: null, label: null, description: null, component: tmp35 };
        const obj77 = { type: tmp(2123).ComponentType.LABEL, id: null, label: null, description: null, component: tmp35 };
      }
      return tmp36;
    } else if (tmp(2123).ComponentType.FILE_UPLOAD === type2) {
      const obj78 = { type: null, id: null, customId: null, disabled: null, required: required4, minValues: null, maxValues: null, fileTypes: null };
      ({ type: obj14.type, id: obj14.id, custom_id: obj14.customId, disabled: obj14.disabled, required: required4 } = type);
      if (required4 == null) {
        required4 = false;
      }
      ({ min_values: obj14.minValues, max_values: obj14.maxValues, file_types: obj14.fileTypes } = type);
      return obj78;
    } else if (tmp(2123).ComponentType.CHECKPOINT_CARD === type2) {
      let tmp29;
      const checkpoint_data = type.checkpoint_data;
      const version = checkpoint_data.version;
      if (CheckpointVersions.V2025 === version) {
        ({ type: obj12.type, id: obj12.id } = type);
        const obj79 = { type: null, id: null, checkpointData: tmpResult5.transformCheckpoint2025CardComponent(checkpoint_data) };
        tmp29 = obj79;
        tmpResult5 = tmp(6145);
      } else {
        tmp29 = null;
        if (tmp27.V2026 === version) {
          const tmpResult6 = tmp(6158);
          const result = tmpResult6.transformCheckpoint2026CardComponent(checkpoint_data);
          let tmp30 = null;
          if (null != result) {
            const obj80 = { type: null, id: null, checkpointData: result };
            ({ type: obj11.type, id: obj11.id } = type);
            tmp30 = obj80;
          }
          tmp29 = tmp30;
        }
      }
      return tmp29;
    } else if (tmp(2123).ComponentType.RADIO_GROUP === type2) {
      const obj81 = { type: null, id: null, customId: null, options: null, required: required3 };
      ({ type: obj10.type, id: obj10.id, custom_id: obj10.customId, options: obj10.options, required: required3 } = type);
      if (required3 == null) {
        required3 = false;
      }
      return obj81;
    } else if (tmp(2123).ComponentType.CHECKBOX_GROUP === type2) {
      const obj82 = { type: null, id: null, customId: null, options: null, minValues: null, maxValues: null, required: required2 };
      ({ type: obj9.type, id: obj9.id, custom_id: obj9.customId, options: obj9.options, min_values: obj9.minValues, max_values: obj9.maxValues, required: required2 } = type);
      if (required2 == null) {
        required2 = false;
      }
      return obj82;
    } else if (tmp(2123).ComponentType.CHECKBOX === type2) {
      const obj83 = { type: null, id: null, customId: null, default: null };
      ({ type: obj8.type, id: obj8.id, custom_id: obj8.customId, default: obj8.default } = type);
      return obj83;
    } else if (tmp(2123).ComponentType.COLLAPSIBLE === type2) {
      const items1 = type.items;
      const obj84 = { type: tmp(2123).ComponentType.COLLAPSIBLE, id: type.id, items: mapped3 };
      mapped3 = items1.map((label) => {
        let flag;
        let mapped;
        const obj = { label: label.label, description: label.description, expanded: flag, components: mapped.filter(GlobalUtils.isNotNullish) };
        flag = label.expanded;
        if (flag == null) {
          flag = false;
        }
        const components = label.components;
        mapped = components.map(getChildComponent);
        return obj;
      });
      return obj84;
    } else if (tmp(2123).ComponentType.OVERFLOW_MENU === type2) {
      const groups = type.groups;
      const mapped4 = groups.map((label) => {
        let mapped;
        const components = label.components;
        const obj = { label: label.label, components: mapped.filter(GlobalUtils.isNotNullish) };
        mapped = components.map(getChildComponent);
        return obj;
      });
      const found3 = mapped4.filter((components) => components.components.length > 0);
      let tmp23 = null;
      if (0 !== found3.length) {
        tmp23 = { type: tmp(2123).ComponentType.OVERFLOW_MENU, id: type.id, groups: found3 };
        const obj85 = { type: tmp(2123).ComponentType.OVERFLOW_MENU, id: type.id, groups: found3 };
      }
      return tmp23;
    } else if (tmp(2123).ComponentType.MENU_ACTION_ITEM === type2) {
      ({ id: obj3.id, custom_id: obj3.customId, disabled: obj3.disabled, label: obj3.label, style: obj3.style, description: obj3.description, url: obj3.url } = type);
      const obj86 = { type: tmp(2123).ComponentType.MENU_ACTION_ITEM, id: null, customId: null, disabled: null, label: null, style: null, description: null, url: null, emoji: tmp18 };
      tmp18 = undefined;
      if (null != type.emoji) {
        let emoji = type.emoji;
        if (typeof getEmoji === "function") {
          const obj87 = { id: null, name: null, animated: null, src: emojiURL };
          ({ id: obj4.id, name: obj4.name, animated: obj4.animated } = emoji);
          emojiURL = undefined;
          if (null != emoji.id) {
            const obj88 = { id: null, animated, size: 48 };
            ({ id: obj5.id, animated } = emoji);
            let getEmojiURL = AvatarUtilsDefault.getEmojiURL;
            AvatarUtilsDefault;
            if (!animated) {
              animated = false;
            }
            emojiURL = getEmojiURL(obj88);
          }
          tmp18 = obj87;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
      return obj86;
    } else if (tmp(2123).ComponentType.COLOR_PICKER === type2) {
      const obj89 = { type: null, id: null, customId: null, required, default: type.default };
      ({ type: obj2.type, id: obj2.id, custom_id: obj2.customId, required } = type);
      if (required == null) {
        required = false;
      }
      return obj89;
    } else if (tmp(2123).ComponentType.SECTION_V2 === type2) {
      const components3 = type.components;
      const mapped5 = components3.map(getChildComponent);
      const found4 = mapped5.filter(tmp(1257).isNotNullish);
      if (0 === found4.length) {
        return null;
      } else {
        let tmp10 = null;
        if (null != type.leading_accessory) {
          const tmp8 = transformComponent(type.leading_accessory);
          let tmp9 = null;
          if (null != tmp8) {
            tmp9 = tmp8;
          }
          tmp10 = tmp9;
        }
        let tmp11 = null;
        if (null != type.trailing_accessory) {
          const tmp13 = transformComponent(type.trailing_accessory);
          let tmp14 = null;
          if (null != tmp13) {
            tmp14 = tmp13;
          }
          tmp11 = tmp14;
        }
        let obj = { type: tmp(2123).ComponentType.SECTION_V2, id: type.id, components: found4, leadingAccessory: tmp10, trailingAccessory: tmp11 };
        return obj;
      }
    } else {
      const tmp4 = logger;
      logger.warn("transformComponent: Unknown component type", type.type);
      return null;
    }
  } else {
    return null;
  }
}
const CheckpointVersions = CheckpointConstants.CheckpointVersions;
let tmp2 = new LoggerDefault("InteractionComponentUtils");
const logger = tmp2;
function getEmoji(arg0, arg1) {

}
let result = size.fileFinishedImporting("modules/interaction_components/InteractionComponentUtils.tsx");

export function getLayoutComponentErrorText(interaction, message, accessory) {
  let interactionType;
  if (interaction != null) {
    interactionType = interaction.data.interactionType;
  }
  let componentId = null;
  if (interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT) {
    let state;
    if (interaction != null) {
      state = interaction.state;
    }
    componentId = null;
    if (state === interactions_InteractionTypes.InteractionState.FAILED) {
      componentId = interaction.data.componentId;
    }
  }
  let tmp6 = null;
  if (null != componentId) {
    tmp6 = findChildComponent(accessory, componentId);
  }
  if (null != tmp6) {
    let interactionError;
    if (message != null) {
      interactionError = message.interactionError;
    }
    if (interactionError == null) {
      let stringResult;
      let errorCode;
      if (interaction != null) {
        errorCode = interaction.errorCode;
      }
      if (429 === errorCode) {
        const intl2 = tmp2(1113).intl;
        stringResult = intl2.string(tmp2(1113).t.fitPBS);
      } else {
        let reasonCode;
        if (interaction != null) {
          reasonCode = interaction.reasonCode;
        }
        if (null == reasonCode) {
          const intl = tmp2(1113).intl;
          stringResult = intl.string(tmp2(1113).t.VCsUJu);
        } else {
          const tmp2Result = interactionCallbackErrorReason;
          stringResult = tmp2Result.interactionCallbackErrorReason(interaction.reasonCode, interaction.data.applicationId);
        }
      }
      interactionError = stringResult;
    }
    return interactionError;
  }
}
export function getSelectPlaceholder(placeholder) {
  placeholder = placeholder.placeholder;
  if (placeholder == null) {
    const intl = intl7.intl;
    placeholder = intl.string(intl7.t.Otr6W2);
  }
  return placeholder;
}
export function canSelectBeEmpty(value, modal) {
  let tmp2;
  if ("modal" === modal) {
    tmp2 = !value.required;
  } else {
    tmp2 = 0 === tmp;
  }
  return tmp2;
}
export { flattenComponents };
export { findChildComponent };
export function getAllTextDisplayContent(components) {
  const obj = flattenComponents(components);
  const arr = Array.from(obj.values());
  const found = arr.filter((type) => type.type === Server.ComponentType.TEXT_DISPLAY);
  const mapped = found.map((content) => content.content);
  const joined = mapped.join("\n");
  let tmp2 = null;
  if ("" !== joined) {
    tmp2 = joined;
  }
  return tmp2;
}
export function getFirstInteractionComponentMedia(components) {
  const obj = flattenComponents(components);
  const values = obj.values();
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let tmp4 = require;
    if (nextResult.type === Server.ComponentType.MEDIA_GALLERY) {
      let first = tmp3.items[0];
      let tmp14 = first;
      if (null == first) {
        continue;
      } else {
        let tmp4Result = tmp4(6143);
        let unfurledMediaItemType = tmp4Result.getUnfurledMediaItemType(tmp14.media);
        if ("INVALID" !== unfurledMediaItemType) {
          let obj2 = { type: tmp17, alt: tmp14.description };
          let merged = Object.assign(tmp14.media);
          iter.return();
          return obj2;
        }
      }
    } else if (tmp3.type === tmp4(2123).ComponentType.THUMBNAIL) {
      let tmp4Result2 = tmp4(6143);
      let unfurledMediaItemType1 = tmp4Result2.getUnfurledMediaItemType(tmp3.media);
      if ("INVALID" !== unfurledMediaItemType1) {
        let obj3 = { type: tmp25, alt: tmp3.description };
        let merged1 = Object.assign(tmp3.media);
        iter.return();
        return obj3;
      }
    }
    continue;
  }
  return null;
}
export function getParents(arg0, arg1) {
  let closure_0 = arg1;
  function search(arg0) {
    let id;
    let items = arg1;
    if (arg1 === undefined) {
      items = [];
    }
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let obj = getComponentChildren;
      let componentChildren = obj.getComponentChildren(nextResult);
      let tmp6 = componentChildren;
      if (componentChildren.some((id) => id.id === id.id)) {
        let items1 = [tmp3];
        let arraySpreadResult = HermesBuiltin.arraySpread(items1, items, 1);
        iter.return();
        return items1;
      } else {
        let items2 = [tmp3];
        let arraySpreadResult2 = HermesBuiltin.arraySpread(items2, items, 1);
        let tmp13 = search(tmp6, items2);
        if (null != tmp13) {
          iter.return();
          return tmp13;
        }
      }
    }
    return null;
  }
  return search(arg0);
}
export function isActionComponent(type) {
  type = type.type;
  if (Server.ComponentType.BUTTON !== type) {
    if (Server.ComponentType.STRING_SELECT !== type) {
      if (Server.ComponentType.TEXT_INPUT !== type) {
        if (Server.ComponentType.USER_SELECT !== type) {
          if (Server.ComponentType.ROLE_SELECT !== type) {
            if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
              if (Server.ComponentType.CHANNEL_SELECT !== type) {
                if (Server.ComponentType.FILE_UPLOAD !== type) {
                  if (Server.ComponentType.RADIO_GROUP !== type) {
                    if (Server.ComponentType.CHECKBOX_GROUP !== type) {
                      if (Server.ComponentType.CHECKBOX !== type) {
                        if (Server.ComponentType.MENU_ACTION_ITEM !== type) {
                          if (Server.ComponentType.COLOR_PICKER !== type) {
                            if (Server.ComponentType.ACTION_ROW !== type) {
                              if (Server.ComponentType.SECTION !== type) {
                                if (Server.ComponentType.TEXT_DISPLAY !== type) {
                                  if (Server.ComponentType.THUMBNAIL !== type) {
                                    if (Server.ComponentType.MEDIA_GALLERY !== type) {
                                      if (Server.ComponentType.FILE !== type) {
                                        if (Server.ComponentType.SEPARATOR !== type) {
                                          if (Server.ComponentType.CONTENT_INVENTORY_ENTRY !== type) {
                                            if (Server.ComponentType.CONTAINER !== type) {
                                              if (Server.ComponentType.LABEL !== type) {
                                                if (Server.ComponentType.CHECKPOINT_CARD !== type) {
                                                  if (Server.ComponentType.COLLAPSIBLE !== type) {
                                                    if (Server.ComponentType.OVERFLOW_MENU !== type) {
                                                      const SECTION_V2 = tmp(2123).ComponentType.SECTION_V2;
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                            return false;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return true;
}
export function makeComponentUploadId(containerId) {
  let randomUUIDResult;
  const obj = { type: "component-upload", containerId, uniqueId: randomUUIDResult };
  randomUUIDResult = undefined;
  if (randomUUID != null) {
    randomUUIDResult = randomUUID();
  }
  if (randomUUIDResult == null) {
    const obj2 = v1;
    randomUUIDResult = obj2.v4();
  }
  return JSON.stringify(obj);
}
export function deserializeComponentUploadId(id) {
  try {
    const _JSON = JSON;
    const parsed = JSON.parse(id);
    let type;
    if (parsed != null) {
      type = parsed.type;
    }
    let tmp7 = null;
    if ("component-upload" === type) {
      tmp7 = null;
      if (typeof parsed.containerId === "string") {
        tmp7 = null;
        if (typeof parsed.uniqueId === "string") {
          tmp7 = parsed;
        }
      }
    }
    return tmp7;
  } catch (err) {
    return null;
  }
}
export function getFileUploadComponentSubtitle(minValues, maxValues, types, formatSizeResult) {
  let formatResult3;
  if (null != types) {
    let formatResult1;
    if (minValues > 1) {
      let formatResult;
      if (minValues === maxValues) {
        const intl6 = intl7.intl;
        const obj2 = { minValues, types, maxSize: formatSizeResult };
        formatResult = intl6.format(intl7.t.Xp4xMV, obj2);
      } else {
        const intl5 = intl7.intl;
        const obj3 = { minValues, maxValues, types, maxSize: formatSizeResult };
        formatResult = intl5.format(intl7.t["05AyNA"], obj3);
      }
      formatResult1 = formatResult;
    } else {
      const intl4 = intl7.intl;
      const obj4 = { maxValues, types, maxSize: formatSizeResult };
      formatResult1 = intl4.format(intl7.t.QLrHJG, obj4);
    }
    formatResult3 = formatResult1;
  } else if (minValues > 1) {
    let formatResult2;
    if (minValues === maxValues) {
      const intl3 = intl7.intl;
      const obj5 = { minValues, maxSize: formatSizeResult };
      formatResult2 = intl3.format(intl7.t.SAr31z, obj5);
    } else {
      const intl2 = intl7.intl;
      const obj6 = { minValues, maxValues, maxSize: formatSizeResult };
      formatResult2 = intl2.format(intl7.t["ZG+3Ck"], obj6);
    }
    formatResult3 = formatResult2;
  } else {
    const intl = intl7.intl;
    const obj = { maxValues, maxSize: formatSizeResult };
    formatResult3 = intl.format(intl7.t.tyxwW1, obj);
  }
  return formatResult3;
}
export function transformComponents(arr) {
  const mapped = arr.map(transformComponent);
  return mapped.filter((item) => null != item);
}
export function getOverflowMenuComponentActionSheetKey(messageId, id) {
  return "OverflowMenuComponentActionSheet:" + messageId + ":" + id;
}
