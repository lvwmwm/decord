// Module ID: 8648
// Function ID: 8649
// Name: transformContentInventoryEntryMessageComponent
// Dependencies: [17, 2171, 2196, 1389, 2150, 8649, 5820, 1418, 8177, 8650, 8651, 5201, 8653, 1088, 1113, 8609, 7879, 6720, 7759, 8655, 8656, 8657, 8654, 2]
// Exports: transformToRowGeneratedContentInventoryEntryComponent

// Module 8648 (transformContentInventoryEntryMessageComponent)
import react_native from "react-native" /* 17 */;
import intl5 from "intl" /* 1113 */;
import utils_AvatarUtils from "utils/AvatarUtils" /* 1418 */;
import Constants from "Constants" /* 2150 */;
import ColorUtils from "ColorUtils" /* 5201 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5820 */;
import ApplicationAssetUtils from "ApplicationAssetUtils" /* 7759 */;
import AssetRegistryDefault from "AssetRegistry" /* 7879 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 8177 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 8609 */;
import ContentInventoryEntryType from "ContentInventoryEntryType" /* 8649 */;
import useAvatarColor from "useAvatarColor" /* 8650 */;
import useHeroColors from "useHeroColors" /* 8651 */;
import utils from "utils" /* 8653 */;
import ContentInventoryListenedMediaType from "ContentInventoryListenedMediaType" /* 8656 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 8657 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const Image = react_native.Image;
const ImageSizes = Constants.ImageSizes;
let items = [{ r: 0, g: 0, b: 0, a: 1 }, { r: 0, g: 0, b: 0, a: 1 }];
const result = size.fileFinishedImporting("modules/messages/native/renderer/transformContentInventoryEntryMessageComponent.tsx");

export function transformToRowGeneratedContentInventoryEntryComponent(component) {
  let combined;
  let formatEntryTimestamp;
  let formatEntryTimestamp2;
  let formatToPlainStringResult1;
  let items7;
  let locale;
  let locale2;
  let media_type;
  let obj13;
  let obj22;
  let primaryColor;
  let primaryColor2;
  let primaryColor3;
  let primaryColor4;
  let primaryColor5;
  let secondaryColor;
  let secondaryColor2;
  let secondaryColor3;
  let secondaryColor4;
  let secondaryColor5;
  let title;
  let tmpResult46;
  let tmpResult55;
  const contentInventoryEntry = component.component.contentInventoryEntry;
  const message = component.message;
  const content_type = contentInventoryEntry.content_type;
  if (ContentInventoryEntryType.ContentInventoryEntryType.PLAYED_GAME !== content_type) {
    let tmp21;
    if (ContentInventoryEntryType.ContentInventoryEntryType.TOP_GAME !== content_type) {
      if (ContentInventoryEntryType.ContentInventoryEntryType.WATCHED_MEDIA === content_type) {
        let tmp51;
        items = [, ];
        ({ LARGE: arr8[0], LARGE: arr8[1] } = ImageSizes);
        const tmpResult = ApplicationAssetUtils;
        const assetImage = tmpResult.getAssetImage(contentInventoryEntry.extra.application_id, contentInventoryEntry.extra.media_assets_large_image, items);
        const application = ApplicationStore.getApplication(contentInventoryEntry.extra.application_id);
        let iconURL;
        const tmp42 = ImageSizes;
        if (application != null) {
          iconURL = application.getIconURL(tmp42.LARGE);
        }
        if (iconURL == null) {
          iconURL = Image.resolveAssetSource(AssetRegistryDefault2).uri;
        }
        let tmp49 = assetImage;
        if (assetImage == null) {
          tmp49 = iconURL;
        }
        const obj28 = Image;
        const tmp50 = importDefault;
        if (tmp49 === Image.resolveAssetSource(AssetRegistryDefault2).uri) {
          tmp51 = items;
        } else {
          const tmpResult29 = useAvatarColor;
          if (tmpResult29.hasFetchedColors(tmp49)) {
            const tmpResult30 = useHeroColors;
            const heroColors = tmpResult30.getHeroColors(tmp49);
            ({ primaryColor: primaryColor4, secondaryColor: secondaryColor4 } = heroColors);
            const items1 = [, ];
            const tmpResult31 = ColorUtils;
            items1[0] = tmpResult31.hexToRgba(primaryColor4);
            const tmpResult32 = ColorUtils;
            items1[1] = tmpResult32.hexToRgba(secondaryColor4);
            tmp51 = items1;
          }
        }
        let tmp53;
        if (null != tmp51) {
          let str2 = contentInventoryEntry.extra.media_assets_large_text;
          const exec = /\w+ (\d+), \w+ (\d+)/.exec;
          if (str2 == null) {
            str2 = "";
          }
          const items2 = [];
          const match = exec(str2);
          if (null != match) {
            const intl4 = tmp(1113).intl;
            const obj2 = { seasonNum: match[1], episodeNum: match[2] };
            const formatToPlainStringResult = intl4.formatToPlainString(intl5.t.ijVm6y, obj2);
            let sum = formatToPlainStringResult;
            if (null != contentInventoryEntry.extra.media_title) {
              const _HermesInternal = HermesInternal;
              sum = formatToPlainStringResult + " \u00B7 " + contentInventoryEntry.extra.media_subtitle;
            }
            const obj3 = { text: sum };
            items2.push(obj3);
          }
          tmp53 = { imageUrl: tmp49, title: contentInventoryEntry.extra.media_title, subtitles: items2, gradientColors: tmp51, platformIconUrl: obj28.resolveAssetSource(tmp50(8655)).uri };
          const obj4 = { imageUrl: tmp49, title: contentInventoryEntry.extra.media_title, subtitles: items2, gradientColors: tmp51, platformIconUrl: obj28.resolveAssetSource(tmp50(8655)).uri };
        }
        tmp21 = tmp53;
      } else if (ContentInventoryEntryType.ContentInventoryEntryType.TOP_ARTIST === content_type) {
        const image_url = contentInventoryEntry.extra.media.image_url;
        let tmp34;
        if (null != image_url) {
          const tmpResult33 = useAvatarColor;
          if (tmpResult33.hasFetchedColors(image_url)) {
            const tmpResult34 = useHeroColors;
            const heroColors1 = tmpResult34.getHeroColors(image_url);
            ({ primaryColor: primaryColor3, secondaryColor: secondaryColor3 } = heroColors1);
            const items3 = [, ];
            const tmpResult35 = ColorUtils;
            items3[0] = tmpResult35.hexToRgba(primaryColor3);
            const tmpResult36 = ColorUtils;
            items3[1] = tmpResult36.hexToRgba(secondaryColor3);
            const tmpResult37 = utils;
            const trait = tmpResult37.getTrait(contentInventoryEntry, tmp(8654).ContentInventoryTraitType.AGGREGATE_COUNT);
            let count;
            if (trait != null) {
              count = trait.count;
            }
            if (null != count) {
              const items4 = [];
              const intl = tmp(1113).intl;
              const obj5 = { count };
              const push2 = items4.push;
              const obj6 = { badgeUrl: Image.resolveAssetSource(AssetRegistryDefault3).uri, text: formatToPlainStringResult1 };
              formatToPlainStringResult1 = intl.formatToPlainString(intl5.t.HtifnG, obj5);
              push2(obj6);
              tmp34 = { imageUrl: image_url, title: contentInventoryEntry.extra.artist.name, subtitles: items4, gradientColors: items3, platformIconUrl: Image.resolveAssetSource(AssetRegistryDefault4).uri };
              const obj7 = { imageUrl: image_url, title: contentInventoryEntry.extra.artist.name, subtitles: items4, gradientColors: items3, platformIconUrl: Image.resolveAssetSource(AssetRegistryDefault4).uri };
            }
          }
        }
        tmp21 = tmp34;
      } else if (ContentInventoryEntryType.ContentInventoryEntryType.LISTENED_SESSION === content_type) {
        const first = contentInventoryEntry.extra.entries[0];
        let media;
        if (first != null) {
          media = first.media;
        }
        let tmp25;
        if (null != media) {
          let uri2;
          let parent_title;
          let tmp31;
          if ("" !== media.image_url) {
            uri2 = media.image_url;
          } else {
            uri2 = Image.resolveAssetSource(AssetRegistryDefault2).uri;
          }
          ({ title, media_type } = media);
          if (media_type === ContentInventoryListenedMediaType.ContentInventoryListenedMediaType.PODCAST) {
            parent_title = media.parent_title;
          } else {
            const artists = media.artists;
            parent_title = undefined;
            if (artists != null) {
              const first1 = artists[0];
              if (first1 != null) {
                parent_title = first1.name;
              }
            }
            if (parent_title == null) {
              parent_title = title;
            }
          }
          const obj11 = Image;
          const tmp30 = importDefault;
          if (uri2 === Image.resolveAssetSource(AssetRegistryDefault2).uri) {
            tmp31 = items;
          } else {
            const tmpResult38 = useAvatarColor;
            if (tmpResult38.hasFetchedColors(uri2)) {
              const tmpResult39 = useHeroColors;
              const heroColors2 = tmpResult39.getHeroColors(uri2);
              ({ primaryColor: primaryColor2, secondaryColor: secondaryColor2 } = heroColors2);
              const items5 = [, ];
              const tmpResult40 = ColorUtils;
              items5[0] = tmpResult40.hexToRgba(primaryColor2);
              const tmpResult41 = ColorUtils;
              items5[1] = tmpResult41.hexToRgba(secondaryColor2);
              tmp31 = items5;
            }
          }
          if (null != tmp31) {
            const obj8 = { imageUrl: uri2, title, subtitles: items7, gradientColors: tmp31, platformIconUrl: obj11.resolveAssetSource(tmp30(8657)).uri };
            if ("" !== parent_title) {
              const items6 = [{ text: parent_title }];
              items7 = items6;
              const obj9 = { text: parent_title };
            } else {
              items7 = [];
            }
            tmp25 = obj8;
          }
        }
        tmp21 = tmp25;
      } else if (ContentInventoryEntryType.ContentInventoryEntryType.LAUNCHED_ACTIVITY === content_type) {
        const application1 = ApplicationStore.getApplication(contentInventoryEntry.extra.application_id);
        let tmp9;
        if (null != application1) {
          let tmp7;
          let uri = application1.getIconURL(ImageSizes.LARGE);
          if (uri == null) {
            uri = Image.resolveAssetSource(AssetRegistryDefault2).uri;
          }
          const obj = Image;
          const tmp6 = importDefault;
          if (uri === Image.resolveAssetSource(AssetRegistryDefault2).uri) {
            tmp7 = items;
          } else {
            const tmpResult42 = useAvatarColor;
            if (tmpResult42.hasFetchedColors(uri)) {
              const tmpResult43 = useHeroColors;
              const heroColors3 = tmpResult43.getHeroColors(uri);
              ({ primaryColor, secondaryColor } = heroColors3);
              const items8 = [, ];
              const tmpResult44 = ColorUtils;
              items8[0] = tmpResult44.hexToRgba(primaryColor);
              const tmpResult45 = ColorUtils;
              items8[1] = tmpResult45.hexToRgba(secondaryColor);
              tmp7 = items8;
            }
          }
          if (null != tmp7) {
            const items9 = [];
            const push = items9.push;
            const timestamp = message.timestamp;
            const obj10 = { badgeUrl: obj.resolveAssetSource(tmp6(6720)).uri };
            const time = timestamp.getTime();
            const obj12 = { text: tmpResult46.formatEntryTimestamp(contentInventoryEntry, LocaleStore.locale, time), ariaDescription: formatEntryTimestamp(contentInventoryEntry, locale, time, obj13) };
            const merged = Object.assign(obj10);
            tmpResult46 = utils;
            const tmpResult47 = utils;
            formatEntryTimestamp = tmpResult47.formatEntryTimestamp;
            locale = LocaleStore.locale;
            obj13 = { formatSet: utils.A11Y_FORMAT_SET };
            push(obj12);
            tmp9 = { imageUrl: uri, title: contentInventoryEntry.extra.activity_name, subtitles: items9, gradientColors: tmp7 };
            const obj14 = { imageUrl: uri, title: contentInventoryEntry.extra.activity_name, subtitles: items9, gradientColors: tmp7 };
          }
        }
        tmp21 = tmp9;
      }
    }
    const user = UserStore.getUser(contentInventoryEntry.author_id);
    if (null != user) {
      const obj51 = NicknameUtilsDefault;
      const name = obj51.getName(undefined, undefined, user);
      const tmpResult48 = utils_AvatarUtils;
      const ensureAvatarSourceResult = tmpResult48.ensureAvatarSource(user.getAvatarSource(null, undefined, 80));
      let uri1;
      if (ensureAvatarSourceResult != null) {
        uri1 = ensureAvatarSourceResult.uri;
      }
      const obj16 = { ariaDescription: name };
    }
    if (null != tmp21) {
      if (null != tmp85) {
        const obj17 = { contentId: contentInventoryEntry.id };
        const merged1 = Object.assign(tmp21);
        const merged2 = Object.assign(tmp85);
        return obj17;
      }
    }
  }
  const application2 = ApplicationStore.getApplication(contentInventoryEntry.extra.application_id);
  let tmp59;
  if (null != application2) {
    let tmp64;
    let uri3 = application2.getIconURL(ImageSizes.LARGE);
    if (uri3 == null) {
      uri3 = Image.resolveAssetSource(AssetRegistryDefault2).uri;
    }
    if (uri3 === Image.resolveAssetSource(AssetRegistryDefault2).uri) {
      tmp64 = items;
    } else {
      const tmpResult49 = useAvatarColor;
      if (tmpResult49.hasFetchedColors(uri3)) {
        const tmpResult50 = useHeroColors;
        const heroColors4 = tmpResult50.getHeroColors(uri3);
        ({ primaryColor: primaryColor5, secondaryColor: secondaryColor5 } = heroColors4);
        const items10 = [, ];
        const tmpResult51 = ColorUtils;
        items10[0] = tmpResult51.hexToRgba(primaryColor5);
        const tmpResult52 = ColorUtils;
        items10[1] = tmpResult52.hexToRgba(secondaryColor5);
        tmp64 = items10;
      }
    }
    if (null != tmp64) {
      const items11 = [];
      const tmpResult53 = utils;
      if (tmpResult53.isEntryTopGame(contentInventoryEntry)) {
        const tmpResult54 = utils;
        const entryDuration = tmpResult54.getEntryDuration(contentInventoryEntry);
        if (null != entryDuration) {
          const _Math = Math;
          const rounded = Math.round(entryDuration / tmp63(1088).Seconds.HOUR);
          const intl2 = tmp(1113).intl;
          const stringResult = intl2.string(intl5.t["/50eHi"]);
          const intl3 = tmp(1113).intl;
          const _HermesInternal2 = HermesInternal;
          const obj18 = { hours: rounded };
          const obj19 = { badgeUrl: Image.resolveAssetSource(AssetRegistryDefault3).uri, text: combined };
          combined = "" + stringResult + " - " + intl3.formatToPlainString(tmp(1113).t.C0AxoR, obj18);
          const push4 = items11.push;
          push4(obj19);
        }
      } else {
        const push3 = items11.push;
        const timestamp2 = message.timestamp;
        const obj20 = { badgeUrl: Image.resolveAssetSource(AssetRegistryDefault).uri };
        const time1 = timestamp2.getTime();
        const obj21 = { text: tmpResult55.formatEntryTimestamp(contentInventoryEntry, LocaleStore.locale, time1), ariaDescription: formatEntryTimestamp2(contentInventoryEntry, locale2, time1, obj22) };
        const merged3 = Object.assign(obj20);
        tmpResult55 = utils;
        const tmpResult56 = utils;
        formatEntryTimestamp2 = tmpResult56.formatEntryTimestamp;
        locale2 = LocaleStore.locale;
        obj22 = { formatSet: utils.A11Y_FORMAT_SET };
        push3(obj21);
      }
      tmp59 = { imageUrl: uri3, title: contentInventoryEntry.extra.game_name, subtitles: items11, gradientColors: tmp64 };
      const obj23 = { imageUrl: uri3, title: contentInventoryEntry.extra.game_name, subtitles: items11, gradientColors: tmp64 };
    }
  }
  tmp21 = tmp59;
}
