// Module ID: 19801
// Function ID: 19802
// Name: LinkGridItem
// Dependencies: [32, 19, 17, 5167, 8392, 9200, 21, 5315, 504, 1114, 8678, 19802, 5846, 6881, 12041, 6051, 12160, 19795, 6951, 19793, 8068, 2]

// Module 19801 (LinkGridItem)
import intl3 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5846 */;
import LinkIcon from "LinkIcon" /* 6051 */;
import ChatIcon from "ChatIcon" /* 6881 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 8068 */;
import renderMessageMarkup from "renderMessageMarkup" /* 8678 */;
import SearchPlatformUtils from "SearchPlatformUtils" /* 12041 */;
import MarkupReactLinkUtils from "MarkupReactLinkUtils" /* 12160 */;
import SearchMediaImage from "SearchMediaImage" /* 19793 */;
import SearchResultLinkPreviewMarkup from "SearchResultLinkPreviewMarkup" /* 19802 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import SearchMessageStore from "SearchMessageStore" /* 8392 */;
import SearchConstants from "SearchConstants" /* 9200 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let unpackModuleId;
const f121139 = (type) => {
  if (Array.isArray(type)) {
    const item = type.forEach(f121139);
  } else {
    if ("link" !== type.type) {
      if ("channelMention" !== type.type) {
        if (null != type.content) {
          const content = type.content;
          closure_0 = tmp;
          closure_1 = tmp2;
          const _Array = Array;
          if (Array.isArray(content)) {
            const item1 = content.forEach(f121139);
          } else {
            if ("link" !== content.type) {
              if ("channelMention" !== content.type) {
                if (null != content.content) {
                  closure_2_13(content.content, closure_0, closure_1);
                }
              }
            }
            if (0 === closure_0) {
              closure_1(content);
            } else {
              closure_2_13(content, closure_0 - 1, closure_1);
            }
          }
        }
      }
    }
    if (0 === closure_0) {
      closure_1(type);
    } else {
      const diff = tmp - 1;
      closure_1 = tmp2;
      const _Array2 = Array;
      if (Array.isArray(type)) {
        const item2 = type.forEach(f121139);
      } else {
        if ("link" !== type.type) {
          if ("channelMention" !== type.type) {
            if (null != type.content) {
              closure_2_13(type.content, diff, closure_1);
            }
          }
        }
        if (0 === diff) {
          closure_1(type);
        } else {
          closure_2_13(type, diff - 1, closure_1);
        }
      }
    }
  }
  return type;
};
function getLinkNodeAtIndex(content, diff, fn) {
  let closure_0 = diff;
  let closure_1 = fn;
  if (Array.isArray(content)) {
    const item = content.forEach(f121139);
  } else {
    if ("link" !== content.type) {
      if ("channelMention" !== content.type) {
        if (null != content.content) {
          getLinkNodeAtIndex(content.content, diff, fn);
        }
      }
    }
    if (0 === diff) {
      fn(content);
    } else {
      getLinkNodeAtIndex(content, diff - 1, fn);
    }
  }
  return content;
}
function LinkParsedGridItem(author) {
  let containerStyle;
  let imageStyle;
  let items10;
  let items9;
  let obj6;
  author = author.author;
  const linkIndex = author.linkIndex;
  let channelId = author.channelId;
  const messageId = author.messageId;
  const onPressSearchLink = author.onPressSearchLink;
  const onPressGuildVoiceChannelMention = author.onPressGuildVoiceChannelMention;
  const onPress = author.onPress;
  let postProcessor;
  ({ imageStyle, containerStyle } = author);
  let tmp = postProcessor();
  const tapToSee = tmp;
  let tmp2 = author;
  const tmp3 = linkIndex;
  let obj = author(linkIndex[8]);
  const items = [tapToSee];
  const stateFromStores = obj.useStateFromStores(items, () => SearchMessageStore.getMessage(messageId));
  let obj2 = author(linkIndex[8]);
  const items1 = [onPress];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  let obj3 = messageId;
  const tmp6 = channelId(messageId.useState(null), 2);
  const first = tmp6[0];
  let closure_11 = tmp6[1];
  const items2 = [linkIndex];
  postProcessor = messageId.useCallback((type) => {
    const tmp = linkIndex;
    const tmp2 = closure_11;
    let closure_0 = linkIndex;
    let closure_1 = closure_11;
    if (Array.isArray(type)) {
      let item = type.forEach(f121139);
    } else {
      if ("link" !== type.type) {
        if ("channelMention" !== type.type) {
          if (null != type.content) {
            let content = type.content;
            closure_0 = tmp;
            closure_1 = tmp2;
            let _Array = Array;
            if (Array.isArray(content)) {
              let item1 = content.forEach(f121139);
            } else {
              if ("link" !== content.type) {
                if ("channelMention" !== content.type) {
                  if (null != content.content) {
                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                  }
                }
              }
              if (0 === tmp) {
                tmp2(content);
              } else {
                getLinkNodeAtIndex(content, tmp - 1, tmp2);
              }
            }
          }
        }
      }
      if (0 === tmp) {
        tmp2(type);
      } else {
        let diff = tmp - 1;
        closure_1 = tmp2;
        let _Array2 = Array;
        if (Array.isArray(type)) {
          let item2 = type.forEach(f121139);
        } else {
          if ("link" !== type.type) {
            if ("channelMention" !== type.type) {
              if (null != type.content) {
                getLinkNodeAtIndex(type.content, diff, tmp2);
              }
            }
          }
          if (0 === diff) {
            tmp2(type);
          } else {
            getLinkNodeAtIndex(type, diff - 1, tmp2);
          }
        }
      }
    }
    return type;
  }, items2);
  const items3 = [stateFromStores, postProcessor];
  const items4 = [first, tmp.tapToSee];
  const memo = messageId.useMemo(() => {
    let obj;
    let obj4;
    if (null == stateFromStores) {
      const intl = intl3.intl;
      return intl.string(intl3.t.mE3KJN);
    } else {
      const obj2 = { postProcessor };
      const obj3 = { pointerEvents: "none", children: authStore(Text_Text.Text, obj4) };
      obj4 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", lineClamp: 1, children: obj.renderMessageMarkupWithParser(SearchResultLinkPreviewMarkup.NativeSearchResultLinkPreviewParser, tmp, obj2).content };
      obj = renderMessageMarkup;
      return authStore(React3, obj3);
    }
  }, items3);
  let target;
  const memo1 = messageId.useMemo(() => {
    let intl;
    if (null != first) {
      if ("link" === first.type) {
        if (null != first.target) {
          if ("" !== first.target) {
            const obj2 = { variant: "body-xs/normal", color: "text-link", lineClamp: 1, children: first.target };
            return authStore(Text_Text.Text, obj2);
          }
        }
      }
    }
    if (null != first) {
      let type;
      if (first != null) {
        type = tmp.type;
      }
      if ("channelMention" === type) {
        const obj3 = { variant: "body-xs/normal", color: "text-link", lineClamp: 1, children: first.originalLink };
        return authStore(Text_Text.Text, obj3);
      }
    }
    const obj = { variant: "body-xs/normal", color: "interactive-text-default", lineClamp: 1, style: tapToSee.tapToSee, children: intl.string(intl3.t.q2IIoP) };
    const Text = Text_Text.Text;
    intl = intl3.intl;
    return authStore(Text, obj);
  }, items4);
  const useMemo = messageId.useMemo;
  if (first != null) {
    target = first.target;
  }
  const items5 = [target, ];
  let type;
  if (first != null) {
    type = first.type;
  }
  items5[1] = type;
  const items6 = [channelId, messageId, first, onPress, onPressGuildVoiceChannelMention, onPressSearchLink];
  const memo2 = useMemo(() => {
    let type;
    if (first != null) {
      type = tmp.type;
    }
    if ("channelMention" === type) {
      return authStore(ChatIcon.ChatIcon, { size: "lg" });
    } else if ("link" === type) {
      const obj = SearchPlatformUtils;
      return authStore(obj.getUrlIcon(first.target), { size: "lg" });
    } else {
      return authStore(LinkIcon.LinkIcon, { size: "lg" });
    }
  }, items5);
  const items7 = [author, ];
  let guild_id;
  const callback1 = obj3.useCallback(() => {
    let obj4;
    if (null == first) {
      const obj2 = { channelId, messageId };
      onPress(obj2);
    } else if ("link" === first.type) {
      const obj3 = { url: first.target, trusted: obj4.isLinkTrusted(first), messageId, channelId };
      obj4 = MarkupReactLinkUtils;
      onPressSearchLink(obj3);
    } else if ("channelMention" === first.type) {
      channelId = tmp.channelId;
      const channel = ChannelStore.getChannel(channelId);
      let isGuildVocalResult;
      if (channel != null) {
        isGuildVocalResult = channel.isGuildVocal();
      }
      if (isGuildVocalResult) {
        const obj5 = { channelId, messageId, mentionedChannelId: channelId };
        onPressGuildVoiceChannelMention(obj5);
      } else {
        const obj = { url: first.originalLink, trusted: true, messageId, channelId };
        onPressSearchLink(obj);
      }
    }
  }, items6);
  const useMemo2 = obj3.useMemo;
  if (stateFromStores1 != null) {
    guild_id = stateFromStores1.guild_id;
  }
  items7[1] = guild_id;
  const items8 = [channelId, messageId, onPress];
  const memo21 = useMemo2(() => {
    let guild_id;
    const getAvatarSource = author.getAvatarSource;
    if (stateFromStores1 != null) {
      guild_id = stateFromStores1.guild_id;
    }
    return getAvatarSource(guild_id);
  }, items7);
  const callback2 = obj3.useCallback(() => {
    const obj = { channelId, messageId };
    onPress(obj);
  }, items8);
  let obj4 = { containerStyle, onPress: callback1, children: items10 };
  const SearchListCardContainer = tmp2(tmp3[17]).SearchListCardContainer;
  let obj5 = { thumbnail: first(onPressSearchLink, obj6) };
  obj6 = { style: items9, children: memo2 };
  items9 = [tmp.iconContainer, imageStyle];
  const SearchListCardThumbnail = tmp2(tmp3[17]).SearchListCardThumbnail;
  items10 = [first(SearchListCardThumbnail, obj5), first(tmp2(tmp3[17]).SearchListCardContent, { label: memo, subLabel: memo1 }), ];
  const obj7 = { onPress: callback2, children: first(tmp2(tmp3[17]).SearchListCardFooter, { author, avatarSource: memo21, channel: stateFromStores1 }) };
  const PressableHighlight = tmp2(tmp3[18]).PressableHighlight;
  items10[2] = first(PressableHighlight, obj7);
  return closure_11(SearchListCardContainer, obj4);
}
function LinkEmbedGridItem(embed) {
  let Text;
  let items6;
  embed = embed.embed;
  const sources = embed.sources;
  const author = embed.author;
  const channelId = embed.channelId;
  const messageId = embed.messageId;
  const onPressSearchLink = embed.onPressSearchLink;
  const onPress = embed.onPress;
  const imageStyle = embed.imageStyle;
  let url2;
  const containerStyle = embed.containerStyle;
  const tmp = url2();
  let closure_8 = tmp;
  let obj = embed(sources[8]);
  let items = [imageStyle];
  const stateFromStores = obj.useStateFromStores(items, () => SearchMessageStore.getMessage(messageId));
  let obj2 = embed(sources[8]);
  const items1 = [onPress];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  const scale = onPressSearchLink().scale;
  let url = embed.url;
  url2 = embed.rawTitle;
  if (url2 == null) {
    const author2 = embed.author;
    let name;
    if (author2 != null) {
      name = author2.name;
    }
    url2 = name;
  }
  if (url2 == null) {
    url2 = embed.url;
  }
  let obj3 = channelId;
  const items2 = [author.id, channelId, embed, imageStyle, messageId, scale, sources, tmp.iconContainer];
  const items3 = [author, ];
  let guild_id;
  const memo = channelId.useMemo(() => {
    let iconContainer;
    let obj = {
      messageId,
      channelId,
      authorId: author.id,
      sources,
      embed,
      containerStyle: imageStyle,
      renderFallback() {
        let items;
        const obj = { style: items, children: scale(embed(sources[15]).LinkIcon, { size: "md" }) };
        items = [iconContainer.iconContainer, imageStyle];
        return scale(messageId, obj);
      },
      scale,
      containerHeight: imageStyle.height + metroImportAll,
      containerWidth: imageStyle.width + metroImportAll
    };
    return authStore(SearchMediaImage.SearchEmbedMediaImage, obj);
  }, items2);
  const useMemo = channelId.useMemo;
  if (stateFromStores1 != null) {
    guild_id = stateFromStores1.guild_id;
  }
  items3[1] = guild_id;
  const items4 = [url, onPressSearchLink, url2, channelId, messageId, onPress];
  const memo1 = useMemo(() => {
    let guild_id;
    const getAvatarSource = author.getAvatarSource;
    if (stateFromStores1 != null) {
      guild_id = stateFromStores1.guild_id;
    }
    return getAvatarSource(guild_id);
  }, items3);
  const items5 = [channelId, messageId, onPress];
  const callback = obj3.useCallback(() => {
    let obj3;
    if (null != url) {
      if ("" !== url) {
        const obj2 = { url, trusted: obj3.isLinkTrusted(url, url2), messageId, channelId };
        obj3 = MaskedLinkUtils;
        onPressSearchLink(obj2);
      }
    }
    const obj = { channelId, messageId };
    onPress(obj);
  }, items4);
  const callback1 = obj3.useCallback(() => {
    const obj = { channelId, messageId };
    onPress(obj);
  }, items5);
  const obj4 = { containerStyle, onPress: callback, children: items6 };
  const SearchListCardContainer = tmp2(tmp3[17]).SearchListCardContainer;
  items6 = [scale(tmp2(tmp3[17]).SearchListCardThumbnail, { thumbnail: memo }), , ];
  const SearchListCardContent = tmp2(tmp3[17]).SearchListCardContent;
  const tmp12 = url;
  if (null == stateFromStores) {
    const intl = tmp2(tmp3[9]).intl;
    url2 = intl.string(tmp2(tmp3[9]).t.mE3KJN);
  }
  const obj5 = { label: url2, subLabel: scale(Text, { variant: "body-xs/normal", color: "text-link", lineClamp: 1, children: url }) };
  Text = tmp2(tmp3[12]).Text;
  if (null == url) {
    const intl2 = tmp2(tmp3[9]).intl;
    url = intl2.string(tmp2(tmp3[9]).t.q2IIoP);
  }
  items6[1] = scale(SearchListCardContent, obj5);
  const obj6 = { onPress: callback1, children: scale(embed(sources[17]).SearchListCardFooter, { author, avatarSource: memo1, channel: stateFromStores1 }) };
  const PressableHighlight = tmp2(tmp3[18]).PressableHighlight;
  items6[2] = scale(PressableHighlight, obj6);
  return tmp12(SearchListCardContainer, obj4);
}
({ View: closure_4, useWindowDimensions: hasOwnProperty } = react_native);
({ FILE_OR_LINK_IMAGE_BUFFER: metroImportAll, SearchLinkTypes: c9 } = SearchConstants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = createStyles.createStyles({ iconContainer: { alignItems: "center", justifyContent: "center" }, tapToSee: { fontStyle: "italic" } });
const memoResult = react.memo(function LinkGridItem(arg0) {
  let containerStyle;
  let data;
  let imageStyle;
  let onPress;
  let onPressSearchLink;
  ({ data, onPressSearchLink, onPress, imageStyle, containerStyle } = arg0);
  const type = data.type;
  if (constants.EMBED === type) {
    const obj3 = { embed: null, sources: null, messageId: null, channelId: null, author: null, linkIndex: null, onPressSearchLink, onPress, imageStyle, containerStyle };
    ({ embed: obj2.embed, sources: obj2.sources, messageId: obj2.messageId, channelId: obj2.channelId, author: obj2.author, linkIndex: obj2.linkIndex } = data);
    return authStore(LinkEmbedGridItem, obj3);
  } else if (tmp2.TEXT === type) {
    const obj = { messageId: null, channelId: null, author: null, linkIndex: null, onPressSearchLink, onPressGuildVoiceChannelMention: tmp, onPress, imageStyle, containerStyle };
    ({ messageId: obj.messageId, channelId: obj.channelId, author: obj.author, linkIndex: obj.linkIndex } = data);
    return authStore(LinkParsedGridItem, obj);
  } else {
    return null;
  }
});
const result = size.fileFinishedImporting("modules/search/native/components/list/rows/LinkGridItem.tsx");

export default memoResult;
