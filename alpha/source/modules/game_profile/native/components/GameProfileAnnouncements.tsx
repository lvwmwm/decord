// Module ID: 9470
// Function ID: 9471
// Name: GameProfileAnnouncements
// Dependencies: [19, 17, 9393, 21, 1113, 5218, 575, 9462, 7293, 9461, 9471, 9472, 5930, 5736, 9475, 9477, 5040, 9478, 7634, 9480, 9363, 9358, 9483, 9409, 2]
// Exports: default

// Module 9470 (GameProfileAnnouncements)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import DateUtils from "DateUtils" /* 5040 */;
import Text_Text from "Text/Text" /* 5736 */;
import FastImageDefault from "FastImage" /* 5930 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7293 */;
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9358 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9363 */;
import GameProfileConstants from "GameProfileConstants" /* 9393 */;
import GameProfileSkeleton from "GameProfileSkeleton" /* 9462 */;
import GameProfileSkeletonCardRowDefault from "GameProfileSkeletonCardRow" /* 9471 */;
import AnnouncementMessageUtils from "AnnouncementMessageUtils" /* 9472 */;
import ImageWithPlaceholder from "ImageWithPlaceholder" /* 9475 */;
import AnnouncementMarkupDefault from "AnnouncementMarkup" /* 9477 */;
import navigateToGameAnnouncementDefault from "navigateToGameAnnouncement" /* 9483 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const GameProfileSkeletonDefault = GameProfileSkeleton;
let _require, dependencyMap;

let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
let size3;
function EmbedAnnouncementCard(message) {
  let channelId;
  let closure_129_1;
  let date;
  let dateFormat;
  let format;
  let guildId;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let numberFormat;
  let obj12;
  let obj15;
  let obj17;
  let obj3;
  let obj6;
  let obj9;
  let reactionCount;
  message = message.message;
  ({ onPress: closure_129_1, guildId, channelId } = message);
  const tmp = closure_10();
  const media = message.media;
  let proxyUrl;
  if (media != null) {
    proxyUrl = media.proxyUrl;
  }
  if (proxyUrl == null) {
    const media2 = message.media;
    let url;
    if (media2 != null) {
      url = media2.url;
    }
    proxyUrl = url;
  }
  let posterUrl = null;
  if (null != proxyUrl) {
    const obj = AnnouncementMessageUtils;
    posterUrl = obj.getPosterUrl(proxyUrl, 160, 120);
  }
  if (posterUrl == null) {
    posterUrl = proxyUrl;
  }
  const embedSource = message.embedSource;
  let tmp8Result12 = null;
  if (null != embedSource) {
    const obj2 = {
      style: tmp.card,
      onPress() {
          return closure_1_1(message.id);
        },
      accessibilityRole: "button",
      accessibilityLabel: message.title,
      children: metroImportAll(React3, obj3)
    };
    let tmp10Result = null != embedSource.authorName;
    obj3 = { style: tmp.cardBody, children: items1 };
    const tmp9 = hasOwnProperty;
    if (tmp10Result) {
      let tmp8Result = null != embedSource.authorIconUrl;
      const obj4 = { style: tmp.embedAuthorRow, children: items };
      if (tmp8Result) {
        const obj5 = { source: obj6, style: tmp.embedAuthorIcon };
        obj6 = { uri: embedSource.authorIconUrl };
        tmp8Result = tmp8(FastImageDefault, obj5);
      }
      items = [tmp8Result, ];
      const obj7 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: embedSource.authorName };
      items[1] = metroImportDefault(Text_Text.Text, obj7);
      tmp10Result = tmp10(tmp11, obj4);
    }
    items1 = [tmp10Result, , , , , ];
    let tmp8Result7 = null != message.media && null != posterUrl;
    if (tmp8Result7) {
      const obj8 = { style: tmp.embedMedia, children: metroImportDefault(ImageWithPlaceholder.ImageWithPlaceholder, obj9) };
      obj9 = { uri: posterUrl, placeholder: message.media.placeholder, placeholderVersion: message.media.placeholderVersion, style: tmp.mediaImage };
      tmp8Result7 = tmp8(tmp11, obj8);
    }
    items1[1] = tmp8Result7;
    let tmp10Result3 = null != embedSource.providerIconUrl || null != embedSource.providerName;
    if (tmp10Result3) {
      let tmp8Result8 = null != embedSource.providerIconUrl;
      const obj10 = { style: tmp.embedProviderRow, children: items2 };
      if (tmp8Result8) {
        const obj11 = { source: obj12, style: tmp.embedProviderIcon };
        obj12 = { uri: embedSource.providerIconUrl };
        tmp8Result8 = tmp8(FastImageDefault, obj11);
      }
      items2 = [tmp8Result8, ];
      let tmp8Result9 = null != embedSource.providerName;
      if (tmp8Result9) {
        const obj13 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, style: tmp.metadataText, children: embedSource.providerName };
        tmp8Result9 = tmp8(Text_Text.Text, obj13);
      }
      items2[1] = tmp8Result9;
      tmp10Result3 = tmp10(tmp11, obj10);
    }
    items1[2] = tmp10Result3;
    let tmp8Result10 = null != message.title;
    if (tmp8Result10) {
      const obj14 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", lineClamp: 2, children: metroImportDefault(AnnouncementMarkupDefault, obj15) };
      const Text = Text_Text.Text;
      obj15 = { content: message.title, guildId, channelId };
      tmp8Result10 = tmp8(Text, obj14);
    }
    items1[3] = tmp8Result10;
    let tmp8Result11 = message.body.length > 0;
    if (tmp8Result11) {
      obj16 = { variant: "body-sm/medium", color: "text-default", lineClamp: 3, children: metroImportDefault(AnnouncementMarkupDefault, obj17) };
      const Text2 = Text_Text.Text;
      obj17 = { content: message.body, guildId, channelId };
      tmp8Result11 = tmp8(Text2, obj16);
    }
    items1[4] = tmp8Result11;
    const obj18 = { style: items3, children: items4 };
    items3 = [, ];
    ({ metadataRow: arr4[0], footerRow: arr4[1] } = tmp);
    const obj19 = { variant: "body-xs/medium", color: "text-muted", children: dateFormat(date, "L") };
    const Text3 = Text_Text.Text;
    const _Date = Date;
    const self = this;
    const self2 = this;
    dateFormat = DateUtils.dateFormat;
    DateUtils;
    date = new Date(message.timestamp);
    items4 = [metroImportDefault(Text3, obj19), ];
    let tmp10Result4 = message.reactionCount > 0;
    if (tmp10Result4) {
      const obj20 = { style: tmp.reactionInfo, children: items5 };
      const obj21 = { size: "xs", color: nativeDefault.colors.TEXT_MUTED };
      const ReactionIcon = tmp36(9478).ReactionIcon;
      items5 = [metroImportDefault(ReactionIcon, obj21), ];
      let tmp45 = null != obj16;
      const obj22 = { variant: "body-xs/medium", color: "text-muted", style: tmp.metadataText, children: format.format(reactionCount) };
      const Text4 = tmp36(5736).Text;
      reactionCount = message.reactionCount;
      if (tmp45) {
        tmp45 = obj16.locale === tmp36(1113).intl.currentLocale;
      }
      if (!tmp45) {
        const _Intl = Intl;
        const self3 = this;
        const self4 = this;
        const obj23 = { locale: intl3.intl.currentLocale, format: numberFormat };
        numberFormat = new Intl.NumberFormat(tmp36(1113).intl.currentLocale);
        obj16 = obj23;
      }
      format = obj16.format;
      items5[1] = metroImportDefault(Text4, obj22);
      tmp10Result4 = tmp10(tmp11, obj20);
    }
    items4[1] = tmp10Result4;
    items1[5] = metroImportAll(React3, obj18);
    tmp8Result12 = tmp8(tmp9, obj2);
  }
  return tmp8Result12;
}
function MessageAnnouncementCard(message) {
  let attachmentFilenames;
  let channelId;
  let closure_129_1;
  let date;
  let dateFormat;
  let format;
  let guildId;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let numberFormat;
  let obj4;
  let obj7;
  let obj9;
  let reactionCount;
  message = message.message;
  ({ onPress: closure_129_1, guildId, channelId } = message);
  const tmp = closure_10();
  const media = message.media;
  let proxyUrl;
  if (media != null) {
    proxyUrl = media.proxyUrl;
  }
  if (proxyUrl == null) {
    const media2 = message.media;
    let url;
    if (media2 != null) {
      url = media2.url;
    }
    proxyUrl = url;
  }
  let posterUrl = null;
  if (null != proxyUrl) {
    const obj = AnnouncementMessageUtils;
    posterUrl = obj.getPosterUrl(proxyUrl, 160, 120);
  }
  if (posterUrl == null) {
    posterUrl = proxyUrl;
  }
  let tmp9 = null != message.media;
  const obj2 = {
    style: tmp.card,
    onPress() {
      return closure_1_1(message.id);
    },
    accessibilityRole: "button",
    accessibilityLabel: message.title,
    children: items
  };
  const tmp8 = hasOwnProperty;
  if (tmp9) {
    tmp9 = null != posterUrl;
  }
  if (tmp9) {
    const obj3 = { style: tmp.smallCardMedia, children: metroImportDefault(ImageWithPlaceholder.ImageWithPlaceholder, obj4) };
    obj4 = { uri: posterUrl, placeholder: message.media.placeholder, placeholderVersion: message.media.placeholderVersion, style: tmp.mediaImage };
    tmp9 = metroImportDefault(React3, obj3);
  }
  items = [tmp9, ];
  let tmp15 = null != message.title;
  const obj5 = { style: tmp.cardBody, children: items1 };
  if (tmp15) {
    const obj6 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", lineClamp: 2, children: metroImportDefault(AnnouncementMarkupDefault, obj7) };
    const Text = Text_Text.Text;
    obj7 = { content: message.title, guildId, channelId };
    tmp15 = metroImportDefault(Text, obj6);
  }
  items1 = [tmp15, , , ];
  let tmp20 = message.body.length > 0;
  if (tmp20) {
    const obj8 = { variant: "body-sm/medium", color: "text-default", lineClamp: 3, children: metroImportDefault(AnnouncementMarkupDefault, obj9) };
    const Text2 = Text_Text.Text;
    obj9 = { content: message.body, guildId, channelId };
    tmp20 = metroImportDefault(Text2, obj8);
  }
  items1[1] = tmp20;
  let tmp25 = null != message.attachmentFilenames && message.attachmentFilenames.length > 0;
  if (tmp25) {
    const obj10 = { variant: "body-sm/medium", color: "text-default", lineClamp: 3, children: attachmentFilenames.join(", ") };
    attachmentFilenames = message.attachmentFilenames;
    const Text3 = Text_Text.Text;
    tmp25 = metroImportDefault(Text3, obj10);
  }
  items1[2] = tmp25;
  const obj11 = { style: items2, children: items3 };
  items2 = [, ];
  ({ metadataRow: arr3[0], footerRow: arr3[1] } = tmp);
  const obj12 = { variant: "body-xs/medium", color: "text-muted", children: dateFormat(date, "L") };
  const Text4 = Text_Text.Text;
  dateFormat = DateUtils.dateFormat;
  DateUtils;
  date = new Date(message.timestamp);
  items3 = [metroImportDefault(Text4, obj12), ];
  let tmp7Result = message.reactionCount > 0;
  if (tmp7Result) {
    const obj13 = { style: tmp.reactionInfo, children: items4 };
    const obj14 = { size: "xs", color: nativeDefault.colors.TEXT_MUTED };
    const ReactionIcon = tmp30(9478).ReactionIcon;
    items4 = [metroImportDefault(ReactionIcon, obj14), ];
    let tmp37 = null != obj16;
    const obj15 = { variant: "body-xs/medium", color: "text-muted", style: tmp.metadataText, children: format.format(reactionCount) };
    const Text5 = tmp30(5736).Text;
    reactionCount = message.reactionCount;
    if (tmp37) {
      tmp37 = obj16.locale === tmp30(1113).intl.currentLocale;
    }
    if (!tmp37) {
      obj16 = { locale: intl3.intl.currentLocale, format: numberFormat };
      const _Intl = Intl;
      const self = this;
      const self2 = this;
      numberFormat = new Intl.NumberFormat(tmp30(1113).intl.currentLocale);
    }
    format = obj16.format;
    items4[1] = metroImportDefault(Text5, obj15);
    tmp7Result = tmp7(tmp14, obj13);
  }
  items3[1] = tmp7Result;
  items1[3] = metroImportAll(React3, obj11);
  items[1] = metroImportAll(React3, obj5);
  return metroImportAll(tmp8, obj2);
}
function PollAnnouncementCard(message) {
  let Text2;
  let date;
  let format;
  let intl;
  let items;
  let items1;
  let obj3;
  let obj6;
  let obj8;
  let obj9;
  let pollAnswerOption;
  let t0FTsH;
  let tmp11Result;
  message = message.message;
  const onPress = message.onPress;
  const tmp = closure_10();
  dependencyMap = tmp;
  const poll = message.poll;
  if (null == poll) {
    return null;
  } else {
    const answers = poll.answers;
    const substr = answers.slice(0, 3);
    const diff = poll.answers.length - substr.length;
    const obj2 = {
      style: tmp.card,
      onPress() {
          return onPress(message.id);
        },
      accessibilityRole: "button",
      accessibilityLabel: poll.question.text,
      children: closure_8(closure_4, obj3)
    };
    obj3 = { style: tmp.cardBody, children: items };
    const obj4 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: poll.question.text };
    items = [closure_7(message(5736).Text, obj4), , ];
    const obj5 = { style: tmp.pollAnswers, children: items1 };
    items1 = [
      substr.map((poll_media) => {
          let Text;
          let str;
          const obj = { style: pollAnswerOption.pollAnswerOption, children: metroImportDefault(Text, { variant: "body-sm/medium", color: "text-default", lineClamp: 1, children: str }) };
          str = poll_media.poll_media.text;
          Text = Text_Text.Text;
          const tmp2 = React3;
          if (str == null) {
            str = "";
          }
          return metroImportDefault(tmp2, obj, poll_media.answer_id);
        }),

    ];
    let tmp7Result = diff > 0;
    const tmp8 = closure_5;
    if (tmp7Result) {
      let obj = { variant: "body-xs/medium", color: "text-muted", style: tmp.pollMoreOptions, children: intl.format(message(1113).t["mv/nIa"], obj6) };
      let Text = tmp11(5736).Text;
      intl = tmp11(1113).intl;
      obj6 = { count: diff };
      tmp7Result = tmp7(Text, obj);
    }
    items1[1] = tmp7Result;
    items[1] = closure_8(closure_4, obj5);
    const obj7 = { style: tmp.metadataRow, children: closure_7(Text2, obj8) };
    obj8 = { variant: "body-xs/medium", color: "text-muted", children: format(t0FTsH, obj9) };
    Text2 = tmp11(5736).Text;
    const intl2 = tmp11(1113).intl;
    format = intl2.format;
    const _Date = Date;
    const self = this;
    const self2 = this;
    obj9 = { createdAt: date, expiryLabel: tmp11Result.getPollExpiryLabel(poll) };
    t0FTsH = tmp11(1113).t.t0FTsH;
    date = new Date(message.timestamp);
    tmp11Result = message(9472);
    items[2] = closure_7(closure_4, obj7);
    return closure_7(tmp8, obj2);
  }
}
({ View: closure_4, Pressable: hasOwnProperty } = react_native);
const MAX_VISIBLE_ANNOUNCEMENTS = GameProfileConstants.MAX_VISIBLE_ANNOUNCEMENTS;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj16 = null;
let createStyles = createStyles_mod;
let obj = { smallCardsScroller: obj2, skeletonCardsScroller: obj3, smallCardsContainer: obj4, skeletonCardsContainer: obj5, card: obj6, cardBody: obj7, smallCardMedia: { height: 120, overflow: "hidden", flexShrink: 0 }, mediaImage: { width: "100%", height: "100%", resizeMode: "cover" }, metadataRow: obj8, footerRow: { flexWrap: "wrap" }, reactionInfo: obj9, metadataText: { flexShrink: 1 }, embedAuthorRow: obj10, embedAuthorIcon: size, embedProviderRow: obj11, embedProviderIcon: size1, embedMedia: obj12, pollAnswers: obj13, pollAnswerOption: obj14, pollMoreOptions: obj15, skeletonCard: { height: 282 }, skeletonCardLarge: { height: 264 }, skeletonAnimationRoot: { flex: 1 }, skeletonCardImage: { width: "100%" }, skeletonCardBody: obj16, skeletonCardContent: size2, skeletonCardMetadata: size3 };
obj2 = { marginHorizontal: -nativeDefault.space.PX_16, overflow: "visible" };
createStyles = createStyles.createStyles;
obj3 = { marginHorizontal: -nativeDefault.space.PX_16 };
obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16 };
obj5 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj6 = { flexDirection: "column", borderRadius: nativeDefault.radii.lg, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, width: 160 };
obj7 = { flex: 1, flexDirection: "column", gap: nativeDefault.space.PX_4, overflow: "hidden", padding: nativeDefault.space.PX_12 };
obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginTop: "auto" };
obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, marginStart: "auto" };
obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: 20, height: 20, borderRadius: nativeDefault.radii.round };
obj11 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_4 };
size1 = { width: 16, height: 16, borderRadius: nativeDefault.radii.xs };
obj12 = { overflow: "hidden", borderRadius: nativeDefault.radii.sm, aspectRatio: 1.7777777777777777 };
obj13 = { flexDirection: "column", gap: nativeDefault.space.PX_4, flex: 1 };
obj14 = { paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj15 = { paddingHorizontal: nativeDefault.space.PX_12 };
obj16 = { gap: nativeDefault.space.PX_8 };
size2 = { height: nativeDefault.space.PX_48, borderRadius: nativeDefault.radii.xs, width: "88%" };
size3 = { width: "60%", height: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.xs, marginTop: "auto" };
let closure_10 = createStyles(obj);
let closure_11 = react.memo(function GameProfileAnnouncementCardSkeleton(arg0) {
  let GameProfileSkeletonContainer;
  let index;
  let isWindowLarge;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj2;
  ({ index, isWindowLarge } = arg0);
  const tmp = closure_10();
  const items = [tmp.card, ];
  items[1] = isWindowLarge ? tmp.skeletonCardLarge : tmp.skeletonCard;
  const obj = { style: items, children: metroImportAll(GameProfileSkeletonContainer, obj2) };
  obj2 = { animationDelayMs: index * GameProfileSkeleton.SKELETON_CARD_ANIMATION_DELAY_MS, style: tmp.skeletonAnimationRoot, children: items2 };
  GameProfileSkeletonContainer = GameProfileSkeleton.GameProfileSkeletonContainer;
  const obj3 = { style: items1 };
  items1 = [, ];
  ({ smallCardMedia: arr2[0], skeletonCardImage: arr2[1] } = tmp);
  items2 = [metroImportDefault(GameProfileSkeletonDefault, obj3), ];
  const obj4 = { style: items3, children: items4 };
  items3 = [, ];
  ({ cardBody: arr4[0], skeletonCardBody: arr4[1] } = tmp);
  items4 = [, ];
  const obj5 = { style: tmp.skeletonCardContent };
  items4[0] = metroImportDefault(GameProfileSkeletonDefault, obj5);
  const obj6 = { style: tmp.skeletonCardMetadata };
  items4[1] = metroImportDefault(GameProfileSkeletonDefault, obj6);
  items2[1] = metroImportAll(React3, obj4);
  return metroImportDefault(React3, obj);
});
let closure_12 = react.memo(function GameProfileAnnouncementsSkeleton() {
  let isWindowLarge;
  let obj2;
  let tmp2;
  const tmp = closure_10();
  _require = useIsWindowLargeDefault();
  let obj = { showViewAllSkeleton: true, skeletonTitleWidth: 200, children: closure_7(tmp2, obj2) };
  const GameProfileSectionSkeleton = require("GameProfileSection").GameProfileSectionSkeleton;
  obj2 = {
    style: tmp.skeletonCardsScroller,
    contentContainerStyle: tmp.skeletonCardsContainer,
    children: Array.from({ length: 3 }, (arg0, index) => {
      const obj = { index, isWindowLarge };
      return metroImportDefault(closure_11, obj, index);
    })
  };
  tmp2 = GameProfileSkeletonCardRowDefault;
  return closure_7(GameProfileSectionSkeleton, obj);
});
let closure_16 = react.memo(function AnnouncementCard(message) {
  let tmp6;
  if (null != message.message.poll) {
    const obj2 = {};
    const merged = Object.assign(message);
    tmp6 = metroImportDefault(PollAnnouncementCard, obj2);
  } else if (null != message.message.embedSource) {
    const obj3 = {};
    const merged1 = Object.assign(message);
    tmp6 = metroImportDefault(EmbedAnnouncementCard, obj3);
  } else {
    const obj = {};
    const merged2 = Object.assign(message);
    tmp6 = metroImportDefault(MessageAnnouncementCard, obj);
  }
  return tmp6;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileAnnouncements.tsx");

export default function GameProfileAnnouncements(gameId) {
  let channelId;
  let hasFetched;
  let intl;
  let loading;
  let messages;
  let obj3;
  let tmp2Result2;
  let tmp6;
  gameId = gameId.gameId;
  const invite = gameId.invite;
  const closeModal = gameId.closeModal;
  const trackAction = gameId.trackAction;
  const scrollY = gameId.scrollY;
  channelId = undefined;
  const hasDiscordWebsite = gameId.hasDiscordWebsite;
  const tmp = closure_10();
  let tmp3 = closeModal;
  const analyticsLocations = invite(closeModal[18])().analyticsLocations;
  const tmp4 = invite(closeModal[19])(gameId, channelId);
  ({ messages, channelId } = tmp4);
  const guildId = tmp4.guildId;
  const items = [trackAction, scrollY, closeModal, invite, guildId, channelId, analyticsLocations, gameId];
  ({ loading, hasFetched } = tmp4);
  const items1 = [trackAction, scrollY, closeModal, invite, guildId, channelId, analyticsLocations, gameId];
  const callback = trackAction.useCallback(() => {
    let id;
    if (invite != null) {
      const guild = tmp.guild;
      if (guild != null) {
        id = guild.id;
      }
    }
    if (id == null) {
      id = guildId;
    }
    const tmp3 = null != id && null != channelId;
    if (tmp3) {
      trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.Announcements);
      const obj = { gameId, channelId, initialScrollOffset: scrollY.get() };
      const setGameProfilePendingReturn = GameProfileActionCreatorsDefault.setGameProfilePendingReturn;
      const result = setGameProfilePendingReturn(obj);
      closeModal();
      const obj2 = { invite, guildId: id, channelId, analyticsLocationStack: analyticsLocations };
      navigateToGameAnnouncementDefault(obj2);
    }
  }, items);
  const onPress = trackAction.useCallback((messageId) => {
    let id;
    if (invite != null) {
      const guild = tmp.guild;
      if (guild != null) {
        id = guild.id;
      }
    }
    if (id == null) {
      id = guildId;
    }
    const tmp3 = null != id && null != channelId;
    if (tmp3) {
      trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.AnnouncementsItem);
      const obj = { gameId, channelId, initialScrollOffset: scrollY.get() };
      const setGameProfilePendingReturn = GameProfileActionCreatorsDefault.setGameProfilePendingReturn;
      const result = setGameProfilePendingReturn(obj);
      closeModal();
      const obj2 = { invite, guildId: id, channelId, messageId, analyticsLocationStack: analyticsLocations };
      navigateToGameAnnouncementDefault(obj2);
    }
  }, items1);
  if (!hasFetched) {
    if (hasDiscordWebsite) {
      tmp6 = guildId(closure_12, {});
    }
    return tmp6;
  }
  tmp6 = null;
  if (null != channelId) {
    tmp6 = null;
    if (0 !== messages.length) {
      let obj = { title: intl.string(gameId(tmp3[4]).t.B0BV3Y), onPressViewAll: callback, children: guildId(tmp2Result2, obj3) };
      const tmp2Result = invite(tmp3[9]);
      intl = gameId(tmp3[4]).intl;
      ({ smallCardsScroller: obj2.style, smallCardsContainer: obj2.contentContainerStyle } = tmp);
      obj3 = {
        showsHorizontalScrollIndicator: false,
        style: null,
        contentContainerStyle: null,
        decelerationRate: "fast",
        snapToInterval: 172,
        snapToStart: false,
        snapToEnd: false,
        children: messages.map((message) => {
              const obj = { message, onPress, guildId, channelId };
              return metroImportDefault(closure_16, obj, message.id);
            })
      };
      tmp2Result2 = invite(tmp3[23]);
      tmp6 = guildId(tmp2Result, obj);
    }
  }
};
