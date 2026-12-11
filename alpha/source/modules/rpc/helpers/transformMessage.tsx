// Module ID: 14342
// Function ID: 14343
// Name: transformMessage
// Dependencies: [1408, 5091, 5184, 1389, 1071, 14343, 2123, 1257, 6723, 6546, 7788, 2]
// Exports: transformMessageRecord, transformServerMessage

// Module 14342 (transformMessage)
import Constants from "Constants" /* 1071 */;
import Server from "Server" /* 2123 */;
import useMessageAuthor from "useMessageAuthor" /* 6546 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6723 */;
import transformUserDefault from "transformUser" /* 7788 */;
import getRemoteIconURLDefault from "getRemoteIconURL" /* 14343 */;
import UserRecord from "UserRecord" /* 1408 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import UserStore from "UserStore" /* 1389 */;
import size_mod from "module_2" /* 2 */;

let images, results;

let tmp;
const GlobalUtils = tmp(1257);
const f107712 = (emoji) => {
  let id;
  let obj2;
  const obj = { emoji: obj2 };
  const merged = Object.assign(emoji);
  obj2 = { id };
  const merged1 = Object.assign(emoji.emoji);
  id = emoji.emoji.id;
  if (id == null) {
    id = null;
  }
  return obj;
};
function recurseReplaceContentTree(type) {
  if ("customEmoji" === type.type) {
    type.type = "emoji";
  }
  const tmp = "emoji" === type.type && type.src;
  if (tmp) {
    type.src = getRemoteIconURLDefault(type.src);
  }
  if (Array.isArray(type.content)) {
    const content = type.content;
    type.content = content.map(recurseReplaceContentTree);
  }
  return type;
}
function transformComponent(type) {
  let components;
  let components2;
  let components3;
  let components4;
  let emoji;
  let emoji2;
  let file;
  let found;
  let found1;
  let found2;
  let found3;
  let groups;
  let items;
  let items2;
  let media;
  let options;
  let size1;
  let spoiler;
  let spoiler2;
  let tmp10;
  let tmp14;
  let tmp35;
  let tmp7;
  type = type.type;
  let tmp = require;
  if (Server.ComponentType.ACTION_ROW === type) {
    const obj45 = { type: null, id: null, components: found };
    ({ type: obj24.type, id: obj24.id, components: components4 } = type);
    found = undefined;
    if (components4 != null) {
      let mapped = components4.map(transformComponent);
      found = mapped.filter(GlobalUtils.isNotNullish);
    }
    return obj45;
  } else if (Server.ComponentType.BUTTON === type) {
    const obj46 = { type: null, id: null, custom_id: null, disabled: null, style: null, label: null, url: null, emoji: tmp35, sku_id: type.skuId };
    ({ type: obj22.type, id: obj22.id, customId: obj22.custom_id, disabled: obj22.disabled, style: obj22.style, label: obj22.label, url: obj22.url, emoji: emoji2 } = type);
    tmp35 = undefined;
    if (null != emoji2) {
      const obj47 = { id: null, name: null, animated: null };
      ({ id: obj23.id, name: obj23.name, animated: obj23.animated } = emoji2);
      tmp35 = obj47;
    }
    return obj46;
  } else if (Server.ComponentType.STRING_SELECT === type) {
    ({ type: obj20.type, id: obj20.id } = type);
    const obj49 = { custom_id: null, disabled: null, required: null, placeholder: null, min_values: null, max_values: null };
    ({ customId: obj21.custom_id, disabled: obj21.disabled, required: obj21.required, placeholder: obj21.placeholder, minValues: obj21.min_values, maxValues: obj21.max_values } = type);
    const obj48 = {
      type: null,
      id: null,
      options: options.map((label) => {
          let tmp;
          const emoji = label.emoji;
          const obj = { label: label.label, value: label.value, default: label.default, description: label.description, emoji: tmp };
          tmp = undefined;
          if (null != emoji) {
            const obj3 = { id: null, name: null, animated: null };
            ({ id: obj2.id, name: obj2.name, animated: obj2.animated } = emoji);
            tmp = obj3;
          }
          return obj;
        })
    };
    let merged = Object.assign(obj49);
    options = type.options;
    return obj48;
  } else {
    if (Server.ComponentType.USER_SELECT !== type) {
      if (Server.ComponentType.ROLE_SELECT !== type) {
        if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
          if (Server.ComponentType.CHANNEL_SELECT === type) {
            const obj50 = { type: null, id: null };
            ({ type: obj16.type, id: obj16.id } = type);
            const obj51 = { custom_id: null, disabled: null, required: null, placeholder: null, min_values: null, max_values: null };
            ({ customId: obj17.custom_id, disabled: obj17.disabled, required: obj17.required, placeholder: obj17.placeholder, minValues: obj17.min_values, maxValues: obj17.max_values } = type);
            const merged1 = Object.assign(obj51);
            ({ channelTypes: obj16.channel_types, defaultValues: obj16.default_values } = type);
            return obj50;
          } else if (Server.ComponentType.SECTION === type) {
            if (null == type.accessory) {
              return null;
            } else {
              const tmp22 = transformComponent(type.accessory);
              let tmp23 = null;
              const tmp21 = transformComponent;
              if (null != tmp22) {
                const obj52 = { type: null, id: null, components: found1, accessory: tmp22 };
                ({ type: obj15.type, id: obj15.id, components: components3 } = type);
                found1 = undefined;
                if (components3 != null) {
                  const mapped1 = components3.map(tmp21);
                  found1 = mapped1.filter(GlobalUtils.isNotNullish);
                }
                tmp23 = obj52;
              }
              return tmp23;
            }
          } else if (Server.ComponentType.TEXT_DISPLAY === type) {
            const obj53 = { type: null, id: null, content: null };
            ({ type: obj14.type, id: obj14.id, content: obj14.content } = type);
            return obj53;
          } else if (Server.ComponentType.THUMBNAIL === type) {
            const obj54 = { type: null, id: null, media: size, description: null, spoiler: spoiler2, size: type.size };
            ({ type: obj12.type, id: obj12.id, media } = type);
            size = { url: null, proxy_url: null, loading_state: null, height: null, width: null, placeholder: null, placeholder_version: null, content_type: null, original_content_type: null, flags: null };
            ({ url: obj13.url, proxyUrl: obj13.proxy_url, loadingState: obj13.loading_state, height: obj13.height, width: obj13.width, placeholder: obj13.placeholder, placeholderVersion: obj13.placeholder_version, contentType: obj13.content_type, originalContentType: obj13.original_content_type, flags: obj13.flags } = media);
            ({ description: obj12.description, spoiler: spoiler2 } = type);
            if (spoiler2 == null) {
              spoiler2 = false;
            }
            return obj54;
          } else if (Server.ComponentType.MEDIA_GALLERY === type) {
            const obj55 = {
              type: null,
              id: null,
              items: items2.map((description) => {
                          let flag;
                          let media;
                          const obj = { media: { url: media.url, proxy_url: media.proxyUrl, loading_state: media.loadingState, height: media.height, width: media.width, placeholder: media.placeholder, placeholder_version: media.placeholderVersion, content_type: media.contentType, original_content_type: media.originalContentType, flags: media.flags }, description: description.description, spoiler: flag };
                          media = description.media;
                          flag = description.spoiler;
                          if (flag == null) {
                            flag = false;
                          }
                          return obj;
                        })
            };
            ({ type: obj11.type, id: obj11.id, items: items2 } = type);
            return obj55;
          } else if (Server.ComponentType.FILE === type) {
            const obj56 = { type: null, id: null, file: size1, name: null, size: null, spoiler };
            ({ type: obj9.type, id: obj9.id, file } = type);
            size1 = { url: null, proxy_url: null, loading_state: null, height: null, width: null, placeholder: null, placeholder_version: null, content_type: null, original_content_type: null, flags: null };
            ({ url: obj10.url, proxyUrl: obj10.proxy_url, loadingState: obj10.loading_state, height: obj10.height, width: obj10.width, placeholder: obj10.placeholder, placeholderVersion: obj10.placeholder_version, contentType: obj10.content_type, originalContentType: obj10.original_content_type, flags: obj10.flags } = file);
            ({ name: obj9.name, size: obj9.size, spoiler } = type);
            if (spoiler == null) {
              spoiler = false;
            }
            return obj56;
          } else if (Server.ComponentType.SEPARATOR === type) {
            const obj57 = { type: null, id: null, divider: null, spacing: null };
            ({ type: obj8.type, id: obj8.id, divider: obj8.divider, spacing: obj8.spacing } = type);
            return obj57;
          } else if (Server.ComponentType.CONTENT_INVENTORY_ENTRY === type) {
            const obj58 = { type: null, id: null, content_inventory_entry: null };
            ({ type: obj7.type, id: obj7.id, contentInventoryEntry: obj7.content_inventory_entry } = type);
            return obj58;
          } else if (Server.ComponentType.CONTAINER === type) {
            const obj59 = { type: null, id: null, accent_color: null, spoiler: null, components: found2 };
            ({ type: obj6.type, id: obj6.id, accentColor: obj6.accent_color, spoiler: obj6.spoiler, components: components2 } = type);
            found2 = undefined;
            if (components2 != null) {
              const mapped2 = components2.map(transformComponent);
              found2 = mapped2.filter(GlobalUtils.isNotNullish);
            }
            return obj59;
          } else if (Server.ComponentType.COLLAPSIBLE === type) {
            const obj60 = {
              type: null,
              id: null,
              items: items.map((components) => {
                          let found;
                          const obj = { components: found };
                          const merged = Object.assign(components);
                          components = components.components;
                          found = undefined;
                          if (components != null) {
                            const mapped = components.map(transformComponent);
                            found = mapped.filter(GlobalUtils.isNotNullish);
                          }
                          return obj;
                        })
            };
            ({ type: obj5.type, id: obj5.id, items } = type);
            return obj60;
          } else if (Server.ComponentType.OVERFLOW_MENU === type) {
            const obj61 = {
              type: null,
              id: null,
              groups: groups.map((label) => {
                          let found;
                          const components = label.components;
                          const obj = { label: label.label, components: found };
                          found = undefined;
                          if (components != null) {
                            const mapped = components.map(transformComponent);
                            found = mapped.filter(GlobalUtils.isNotNullish);
                          }
                          return obj;
                        })
            };
            ({ type: obj4.type, id: obj4.id, groups } = type);
            return obj61;
          } else if (Server.ComponentType.MENU_ACTION_ITEM === type) {
            const obj62 = { type: null, id: null, custom_id: null, disabled: null, style: null, label: null, description: null, url: null, emoji: tmp14 };
            ({ type: obj2.type, id: obj2.id, customId: obj2.custom_id, disabled: obj2.disabled, style: obj2.style, label: obj2.label, description: obj2.description, url: obj2.url, emoji } = type);
            tmp14 = undefined;
            if (null != emoji) {
              const obj63 = { id: null, name: null, animated: null };
              ({ id: obj3.id, name: obj3.name, animated: obj3.animated } = emoji);
              tmp14 = obj63;
            }
            return obj62;
          } else if (Server.ComponentType.SECTION_V2 === type) {
            let obj = { type: null, id: null, components: found3, leading_accessory: tmp7, trailing_accessory: tmp10 };
            ({ type: obj.type, id: obj.id, components } = type);
            found3 = undefined;
            if (components != null) {
              const mapped3 = components.map(transformComponent);
              found3 = mapped3.filter(GlobalUtils.isNotNullish);
            }
            tmp7 = undefined;
            if (null != type.leadingAccessory) {
              tmp7 = transformComponent(type.leadingAccessory);
              const tmp9 = transformComponent(type.leadingAccessory);
            }
            tmp10 = undefined;
            if (null != type.trailingAccessory) {
              tmp10 = transformComponent(type.trailingAccessory);
              const tmp12 = transformComponent(type.trailingAccessory);
            }
            return obj;
          } else {
            const type2 = type.type;
            return null;
          }
        }
      }
    }
    const obj64 = { type: null, id: null, default_values: type.defaultValues };
    ({ type: obj18.type, id: obj18.id } = type);
    const obj65 = { custom_id: null, disabled: null, required: null, placeholder: null, min_values: null, max_values: null };
    ({ customId: obj19.custom_id, disabled: obj19.disabled, required: obj19.required, placeholder: obj19.placeholder, minValues: obj19.min_values, maxValues: obj19.max_values } = type);
    const merged2 = Object.assign(obj65);
    return obj64;
  }
}
function transformEmbed(type) {
  let components;
  let fields;
  let found;
  let tmp10;
  let tmp11;
  let tmp7;
  let tmp8;
  let tmp9;
  let toISOStringResult;
  const tmp4 = (type.type === MessageEmbedTypes.ARTICLE || type.type === tmp.IMAGE) && null == type.images ? type.image : type.thumbnail;
  let image;
  if (!((type.type === MessageEmbedTypes.ARTICLE || type.type === tmp.IMAGE) && null == type.images)) {
    image = type.image;
  }
  const obj = { type: type.type, url: type.url, title: type.rawTitle, description: type.rawDescription, color: type.color, timestamp: toISOStringResult, flags: null, content_scan_version: null, fields: fields.map((name) => ({ name: name.rawName, value: name.rawValue, inline: name.inline })), author: tmp7, provider: type.provider, thumbnail: tmp8, image: tmp9, video: tmp10, footer: tmp11, reference_id: null, components: found };
  const timestamp = type.timestamp;
  toISOStringResult = undefined;
  if (timestamp != null) {
    toISOStringResult = timestamp.toISOString();
  }
  ({ flags: obj.flags, contentScanVersion: obj.content_scan_version, fields } = type);
  if (fields == null) {
    fields = [];
  }
  const author = type.author;
  tmp7 = undefined;
  if (null != author) {
    const obj8 = { name: null, url: null, icon_url: null, proxy_icon_url: null };
    ({ name: obj2.name, url: obj2.url, iconURL: obj2.icon_url, iconProxyURL: obj2.proxy_icon_url } = author);
    tmp7 = obj8;
  }
  tmp8 = undefined;
  if (null != tmp4) {
    size = { url: null, proxy_url: null, width: null, height: null, placeholder: null, placeholder_version: null, description: null, flags: null, content_type: null };
    ({ url: obj3.url, proxyURL: obj3.proxy_url, width: obj3.width, height: obj3.height, placeholder: obj3.placeholder, placeholderVersion: obj3.placeholder_version, description: obj3.description, flags: obj3.flags, contentType: obj3.content_type } = tmp4);
    tmp8 = size;
  }
  tmp9 = undefined;
  if (null != image) {
    const size1 = { url: null, proxy_url: null, width: null, height: null, placeholder: null, placeholder_version: null, description: null, flags: null, content_type: null };
    ({ url: obj4.url, proxyURL: obj4.proxy_url, width: obj4.width, height: obj4.height, placeholder: obj4.placeholder, placeholderVersion: obj4.placeholder_version, description: obj4.description, flags: obj4.flags, contentType: obj4.content_type } = image);
    tmp9 = size1;
  }
  const video = type.video;
  tmp10 = undefined;
  if (null != video) {
    const size2 = { url: null, proxy_url: null, width: null, height: null, placeholder: null, placeholder_version: null, description: null, flags: null, content_type: null };
    ({ url: obj5.url, proxyURL: obj5.proxy_url, width: obj5.width, height: obj5.height, placeholder: obj5.placeholder, placeholderVersion: obj5.placeholder_version, description: obj5.description, flags: obj5.flags, contentType: obj5.content_type } = video);
    tmp10 = size2;
  }
  const footer = type.footer;
  tmp11 = undefined;
  if (null != footer) {
    const obj9 = { text: null, icon_url: null, proxy_icon_url: null };
    ({ text: obj6.text, iconURL: obj6.icon_url, iconProxyURL: obj6.proxy_icon_url } = footer);
    tmp11 = obj9;
  }
  ({ referenceId: obj.reference_id, components } = type);
  found = undefined;
  if (components != null) {
    const mapped = components.map(transformComponent);
    found = mapped.filter(GlobalUtils.isNotNullish);
  }
  return obj;
}
function transformInteractionMetadata(triggering_interaction_metadata) {
  let tmp12;
  let tmp2ResultResult;
  let tmp4;
  let tmp6;
  const obj = { user: tmp4(tmp6), target_user: tmp2ResultResult, triggering_interaction_metadata: tmp12 };
  const merged = Object.assign(triggering_interaction_metadata);
  tmp4 = transformUserDefault;
  tmp2ResultResult = undefined;
  const tmp5 = UserRecord;
  tmp6 = new UserRecord(triggering_interaction_metadata.user);
  if ("target_user" in triggering_interaction_metadata) {
    if (null != triggering_interaction_metadata.target_user) {
      const self = this;
      const self2 = this;
      const tmp2Result = transformUserDefault;
      const tmp52 = new tmp5(triggering_interaction_metadata.target_user);
      tmp2ResultResult = tmp2Result(tmp52);
    }
  }
  tmp12 = undefined;
  if ("triggering_interaction_metadata" in triggering_interaction_metadata) {
    tmp12 = transformInteractionMetadata(triggering_interaction_metadata.triggering_interaction_metadata);
  }
  return obj;
}
const MessageEmbedTypes = Constants.MessageEmbedTypes;
let size = size_mod;
const result = size.fileFinishedImporting("modules/rpc/helpers/transformMessage.tsx");

export function transformMessageRecord(id) {
  let applicationId;
  let author;
  let channel1;
  let channel_id;
  let colorString;
  let constants;
  let content;
  let embeds;
  let expiry;
  let found;
  let found1;
  let guild_id;
  let mapped2;
  let mapped3;
  let mentions;
  let nick;
  let poll;
  let reactions;
  let stickerItems;
  let timestamp;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp175;
  let tmp18;
  let tmp24;
  let tmp35;
  let tmp3Result;
  let tmp3Result1Result;
  let tmp3Result3Result;
  let tmp3Result6;
  let toISOStringResult;
  let user;
  let obj = {
    id: id.id,
    channel_id: id.channel_id,
    guild_id,
    author: transformUserDefault(id.author),
    content: null,
    timestamp: timestamp.toISOString(),
    edited_timestamp: toISOStringResult,
    tts: null,
    mention_everyone: null,
    mentions: found.map((item) => transformUserDefault(item)),
    mention_roles: null,
    mention_channels: null,
    attachments: null,
    embeds: embeds.flatMap((images) => {
      images = images.images;
      if (images == null) {
        images = [];
      }
      const found = images.filter((item) => item !== images.image);
      const items = [
        closure_10(images),
        ...found.map((image) => {
          const obj = { id: images.id, type: constants.RICH, url: images.url, image };
          return transformEmbed(obj);
        })
      ];
      return items;
    }),
    components: found1,
    reactions: mapped2.map(f107712),
    nonce: null,
    pinned: null,
    webhook_id: null,
    type: null,
    activity: null,
    application: null,
    application_id: applicationId,
    message_reference: null,
    flags: null,
    sticker_items: stickerItems,
    poll: tmp10,
    interaction_metadata: tmp12,
    role_subscription_data: null,
    blocked: null
  };
  const channel = ChannelStore.getChannel(id.channel_id);
  guild_id = undefined;
  const obj2 = ChannelStore;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  ({ content: obj.content, timestamp } = id);
  const editedTimestamp = id.editedTimestamp;
  toISOStringResult = undefined;
  if (editedTimestamp != null) {
    toISOStringResult = editedTimestamp.toISOString();
  }
  if (toISOStringResult == null) {
    toISOStringResult = null;
  }
  ({ tts: obj.tts, mentionEveryone: obj.mention_everyone, mentions } = id);
  const mapped = mentions.map((item) => user.getUser(item));
  found = mapped.filter(GlobalUtils.isNotNullish);
  ({ mentionRoles: obj.mention_roles, mentionChannels: obj.mention_channels, attachments: obj.attachments, embeds } = id);
  const components = id.components;
  found1 = undefined;
  if (components != null) {
    const mapped1 = components.map(transformComponent);
    found1 = mapped1.filter(tmp6(1257).isNotNullish);
  }
  const reactions1 = id.reactions;
  const found2 = reactions1.filter((count_details) => {
    count_details = count_details.count_details;
    let vote;
    if (count_details != null) {
      vote = count_details.vote;
    }
    return null == vote;
  });
  mapped2 = found2.map((count) => {
    const obj = { count: count.count + count.burst_count };
    const merged = Object.assign(count);
    return obj;
  });
  ({ nonce: obj.nonce, pinned: obj.pinned, webhookId: obj.webhook_id, type: obj.type, activity: obj.activity, application: obj.application, applicationId } = id);
  ({ messageReference: obj.message_reference, flags: obj.flags } = id);
  stickerItems = undefined;
  if (id.stickerItems.length > 0) {
    stickerItems = id.stickerItems;
  }
  ({ poll, reactions } = id);
  tmp10 = undefined;
  if (null != poll) {
    const found3 = reactions.filter((count_details) => {
      count_details = count_details.count_details;
      let vote;
      if (count_details != null) {
        vote = count_details.vote;
      }
      return null != vote;
    });
    const obj4 = { question: null, answers: null, expiry: expiry.toISOString(), allow_multiselect: null, layout_type: null, results: tmp11 };
    ({ question: obj3.question, answers: obj3.answers, expiry } = poll);
    ({ allow_multiselect: obj3.allow_multiselect, layout_type: obj3.layout_type } = poll);
    if (null != poll.results) {
      results = poll.results;
      let flag;
      if (results != null) {
        flag = results.is_finalized;
      }
      if (flag == null) {
        flag = false;
      }
      tmp11 = {
        is_finalized: flag,
        answer_counts: found3.map((emoji) => {
              let flag;
              let num;
              const count_details = emoji.count_details;
              const obj = { id: Number(emoji.emoji.id), count: num, me_voted: flag };
              num = undefined;
              if (count_details != null) {
                num = count_details.vote;
              }
              if (num == null) {
                num = 0;
              }
              flag = emoji.me_vote;
              if (flag == null) {
                flag = false;
              }
              return obj;
            })
      };
    }
    tmp10 = obj4;
  }
  tmp12 = undefined;
  if (null != id.interactionMetadata) {
    const interactionMetadata = id.interactionMetadata;
    const obj6 = { user: tmp3Result(tmp18), target_user: tmp3Result1Result, triggering_interaction_metadata: tmp24 };
    let merged = Object.assign(interactionMetadata);
    const self = this;
    const self2 = this;
    tmp3Result = transformUserDefault;
    tmp3Result1Result = undefined;
    tmp18 = new UserRecord(interactionMetadata.user);
    if ("target_user" in interactionMetadata) {
      if (null != interactionMetadata.target_user) {
        const self3 = this;
        const self4 = this;
        const tmp3Result5 = transformUserDefault;
        const tmp174 = new UserRecord(interactionMetadata.target_user);
        tmp3Result1Result = tmp3Result5(tmp174);
      }
    }
    tmp24 = undefined;
    if ("triggering_interaction_metadata" in interactionMetadata) {
      const triggering_interaction_metadata = interactionMetadata.triggering_interaction_metadata;
      const obj7 = { user: tmp3Result6(tmp175), target_user: tmp3Result3Result, triggering_interaction_metadata: tmp35 };
      const merged1 = Object.assign(triggering_interaction_metadata);
      const self5 = this;
      const self6 = this;
      tmp3Result6 = transformUserDefault;
      tmp3Result3Result = undefined;
      tmp175 = new UserRecord(triggering_interaction_metadata.user);
      if ("target_user" in triggering_interaction_metadata) {
        if (null != triggering_interaction_metadata.target_user) {
          const self7 = this;
          const self8 = this;
          const tmp3Result7 = transformUserDefault;
          const tmp176 = new UserRecord(triggering_interaction_metadata.target_user);
          tmp3Result3Result = tmp3Result7(tmp176);
        }
      }
      tmp35 = undefined;
      if ("triggering_interaction_metadata" in triggering_interaction_metadata) {
        tmp35 = transformInteractionMetadata(triggering_interaction_metadata.triggering_interaction_metadata);
      }
      tmp24 = obj7;
    }
    tmp12 = obj6;
  }
  ({ roleSubscriptionData: obj.role_subscription_data, blocked: obj.blocked, channel_id, content, author } = id);
  if (null != content) {
    const obj8 = { channelId: channel_id };
    const tmp3Result8 = MarkupUtilsDefault;
    const parseToASTResult = tmp3Result8.parseToAST(content, true, obj8);
    mapped3 = parseToASTResult.map(recurseReplaceContentTree);
  } else {
    mapped3 = [];
  }
  if (null != channel_id) {
    channel1 = obj2.getChannel(channel_id);
  }
  let userAuthor;
  if (null != author) {
    const tmp6Result = useMessageAuthor;
    userAuthor = tmp6Result.getUserAuthor(author, channel1);
  }
  let tmp40;
  if (mapped3.length) {
    tmp40 = mapped3;
  }
  const obj9 = { content_parsed: tmp40, nick, author_color: colorString };
  nick = undefined;
  if (userAuthor != null) {
    nick = userAuthor.nick;
  }
  colorString = undefined;
  if (userAuthor != null) {
    colorString = userAuthor.colorString;
  }
  const merged2 = Object.assign(obj9);
  return obj;
}
export function transformServerMessage(message) {
  let channel1;
  let channel_id;
  let colorString;
  let content;
  let isBlockedForMessageResult;
  let mapped;
  let mapped1;
  let mapped2;
  let mentions;
  let nick;
  let tmp12;
  let tmp16Result2Result;
  let tmp16Result3;
  let tmp16ResultResult;
  let tmp18;
  let tmp195;
  let tmp20;
  let tmp26;
  let tmp3;
  let tmp37;
  let tmp7;
  let tmp;
  if (null != message.author) {
    let tmp2 = UserRecord;
    const self = this;
    const self2 = this;
    tmp = new UserRecord(message.author);
  }
  let obj = { id: message.id, channel_id: message.channel_id, guild_id: tmp3, author: tmp7, content: null, timestamp: null, edited_timestamp: null, tts: null, mention_everyone: null, mentions: mapped, mention_roles: null, mention_channels: null, attachments: null, embeds: null, components: null, reactions: mapped1, nonce: null, pinned: null, webhook_id: null, type: null, activity: null, application: null, application_id: null, message_reference: null, flags: null, sticker_items: null, poll: null, interaction_metadata: tmp12, role_subscription_data: message.role_subscription_data, blocked: isBlockedForMessageResult };
  tmp3 = undefined;
  if (null != message.channel_id) {
    const channel = ChannelStore.getChannel(message.channel_id);
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    tmp3 = guild_id;
  }
  tmp7 = undefined;
  if (null != tmp) {
    tmp7 = transformUserDefault(tmp);
  }
  ({ content: obj.content, timestamp: obj.timestamp, edited_timestamp: obj.edited_timestamp, tts: obj.tts, mention_everyone: obj.mention_everyone, mentions } = message);
  mapped = undefined;
  if (mentions != null) {
    mapped = mentions.map((item) => {
      const tmp = transformUserDefault;
      const tmp2 = new UserRecord(item);
      return tmp(tmp2);
    });
  }
  ({ mention_roles: obj.mention_roles, mention_channels: obj.mention_channels, attachments: obj.attachments, embeds: obj.embeds, components: obj.components } = message);
  mapped1 = undefined;
  if (null != message.reactions) {
    const reactions = message.reactions;
    mapped1 = reactions.map(f107712);
  }
  ({ nonce: obj.nonce, pinned: obj.pinned, webhook_id: obj.webhook_id, type: obj.type, activity: obj.activity, application: obj.application, application_id: obj.application_id, message_reference: obj.message_reference, flags: obj.flags, sticker_items: obj.sticker_items, poll: obj.poll } = message);
  tmp12 = undefined;
  if (null != message.interaction_metadata) {
    const interaction_metadata = message.interaction_metadata;
    let obj2 = { user: tmp18(tmp20), target_user: tmp16ResultResult, triggering_interaction_metadata: tmp26 };
    let merged = Object.assign(interaction_metadata);
    const self3 = this;
    const self4 = this;
    tmp18 = transformUserDefault;
    tmp16ResultResult = undefined;
    tmp20 = new UserRecord(interaction_metadata.user);
    if ("target_user" in interaction_metadata) {
      if (null != interaction_metadata.target_user) {
        const self5 = this;
        const self6 = this;
        const tmp16Result = transformUserDefault;
        const tmp194 = new UserRecord(interaction_metadata.target_user);
        tmp16ResultResult = tmp16Result(tmp194);
      }
    }
    tmp26 = undefined;
    if ("triggering_interaction_metadata" in interaction_metadata) {
      const triggering_interaction_metadata = interaction_metadata.triggering_interaction_metadata;
      const obj3 = { user: tmp16Result3(tmp195), target_user: tmp16Result2Result, triggering_interaction_metadata: tmp37 };
      let merged1 = Object.assign(triggering_interaction_metadata);
      const self7 = this;
      const self8 = this;
      tmp16Result3 = transformUserDefault;
      tmp16Result2Result = undefined;
      tmp195 = new UserRecord(triggering_interaction_metadata.user);
      if ("target_user" in triggering_interaction_metadata) {
        if (null != triggering_interaction_metadata.target_user) {
          const self9 = this;
          const self10 = this;
          const tmp16Result4 = transformUserDefault;
          const tmp196 = new UserRecord(triggering_interaction_metadata.target_user);
          tmp16Result2Result = tmp16Result4(tmp196);
        }
      }
      tmp37 = undefined;
      if ("triggering_interaction_metadata" in triggering_interaction_metadata) {
        tmp37 = transformInteractionMetadata(triggering_interaction_metadata.triggering_interaction_metadata);
      }
      tmp26 = obj3;
    }
    tmp12 = obj2;
  }
  isBlockedForMessageResult = undefined;
  if (null != tmp) {
    isBlockedForMessageResult = RelationshipStore.isBlockedForMessage(message);
  }
  ({ channel_id, content } = message);
  if (null != content) {
    const obj5 = { channelId: channel_id };
    const obj4 = MarkupUtilsDefault;
    const parseToASTResult = obj4.parseToAST(content, true, obj5);
    mapped2 = parseToASTResult.map(recurseReplaceContentTree);
  } else {
    mapped2 = [];
  }
  if (null != channel_id) {
    channel1 = ChannelStore.getChannel(channel_id);
  }
  let userAuthor;
  if (null != tmp) {
    const obj6 = useMessageAuthor;
    userAuthor = obj6.getUserAuthor(tmp, channel1);
  }
  let tmp49;
  if (mapped2.length) {
    tmp49 = mapped2;
  }
  const obj7 = { content_parsed: tmp49, nick, author_color: colorString };
  nick = undefined;
  if (userAuthor != null) {
    nick = userAuthor.nick;
  }
  colorString = undefined;
  if (userAuthor != null) {
    colorString = userAuthor.colorString;
  }
  const merged2 = Object.assign(obj7);
  return obj;
}
