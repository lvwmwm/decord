// Module ID: 8921
// Function ID: 8922
// Name: MediaSourceUtil
// Dependencies: [19, 5093, 1071, 5854, 1407, 8667, 8672, 1499, 8922, 5933, 1496, 8593, 6553, 8448, 6172, 2123, 8682, 8698, 6180, 1257, 8923, 1091, 5952, 8917, 5670, 1113, 1445, 8924, 1382, 2]
// Exports: downloadMediaAsset, downloadMediaAssetWithContentType, extractMediaFromMessageComponents, extractMediaSourcesFromComponent, extractMediaSourcesFromEmbed, extractMediaSourcesFromMessage, extractThumbnailMediaFromEmbed, flattenSource, getAttachmentUrl, getEmbedMedia, getEmbedUrl, getSelectedMediaSource, getVideoSourceType, getYoutubeClipVideoIdFromURI, getYoutubeVideoIdFromURI, isAnimatedImageSource, isGIFSource, isThumbnailAttachment, isValidImageEmbed, isValidVideoAttachment, isValidVideoEmbed, setMediaSourcePortal, supportOverlayVideoControls, useSelectedMediaSource

// Module 8921 (MediaSourceUtil)
import Constants from "Constants" /* 1071 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl3 from "intl" /* 1113 */;
import URLUtilsDefault from "URLUtils" /* 1382 */;
import FlagUtils from "FlagUtils" /* 1407 */;
import react_nativeDefault from "react-native" /* 1445 */;
import MediaAnimationUtils from "MediaAnimationUtils" /* 1496 */;
import utils_ImageUtilsDefault from "utils/ImageUtils" /* 1499 */;
import Server from "Server" /* 2123 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5670 */;
import MediaFormatTesters from "MediaFormatTesters" /* 5854 */;
import SpoilerChannelUtils from "SpoilerChannelUtils" /* 5933 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import InteractionComponentUtils from "InteractionComponentUtils" /* 6172 */;
import MediaTypes from "MediaTypes" /* 6180 */;
import EmbedUtils from "EmbedUtils" /* 6553 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8448 */;
import renderMessageMarkupDefault from "renderMessageMarkup" /* 8593 */;
import ObscuredMediaUtils from "ObscuredMediaUtils" /* 8667 */;
import ExplicitMediaRedactionModels from "ExplicitMediaRedactionModels" /* 8672 */;
import transformMessageComponents from "transformMessageComponents" /* 8682 */;
import RowGeneratorTypes from "RowGeneratorTypes" /* 8698 */;
import getDisplayFilenameDefault from "getDisplayFilename" /* 8922 */;
import useStateFromSharedValueDefault from "useStateFromSharedValue" /* 8923 */;
import MediaModalPortal from "MediaModalPortal" /* 8924 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, dependencyMap, importDefault;

const f96383 = () => {
  if (ConstantsIOS.MediaType.IMAGE === VIDEO) {
    const tmp2Result = ToastUtils;
    tmp2Result.presentImageSaved();
  } else if (ConstantsIOS.MediaType.GIF === VIDEO) {
    const tmp2Result3 = ToastUtils;
    tmp2Result3.presentGifSaved();
  } else if (ConstantsIOS.MediaType.VIDEO === VIDEO) {
    const tmp2Result4 = ToastUtils;
    tmp2Result4.presentVideoSaved();
  }
  const MediaViewerAnalytics = tmp2(8917).MediaViewerAnalytics;
  const result = MediaViewerAnalytics.trackMediaViewerDownloadButtonTapped();
};
function isValidImageAttachment(filename) {
  let height;
  let width;
  if (null == filename) {
    return false;
  } else {
    ({ height, width } = filename);
    filename = filename.filename;
    const obj2 = MediaFormatTesters;
    let tmp = obj2.isImageFile(filename) && null != height;
    const tmp5 = require;
    if (tmp) {
      tmp = height > 0;
    }
    if (tmp) {
      tmp = null != width;
    }
    if (tmp) {
      tmp = width > 0;
    }
    if (tmp) {
      let tmp2 = null != filename;
      if (tmp2) {
        let hasFlagResult = null != filename.flags;
        if (hasFlagResult) {
          const tmp5Result = tmp5(1407);
          hasFlagResult = tmp5Result.hasFlag(filename.flags, MessageAttachmentFlags.IS_THUMBNAIL);
        }
        tmp2 = hasFlagResult;
      }
      tmp = !tmp2;
    }
    return tmp;
  }
}
function extractMediaFromAttachment(found, sourceMessage, mediaIndex, guildIdFromSearchContext, mediaViewIndex) {
  let hasFlag2Result;
  let hasFlagResult;
  let height;
  let width;
  if (null != found.width) {
    if (found.width > 0) {
      if (null != found.height) {
        if (found.height > 0) {
          const obj8 = ObscuredMediaUtils;
          const enabledHarmTypesForMessage = obj8.getEnabledHarmTypesForMessage(sourceMessage);
          const obj3 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Attachment, media: found };
          const isMediaObscuredForHarmTypes = ObscuredMediaUtils.isMediaObscuredForHarmTypes;
          ObscuredMediaUtils;
          const result = isMediaObscuredForHarmTypes(obj3, enabledHarmTypesForMessage);
          const obj10 = MediaFormatTesters;
          const isVideoFileResult = obj10.isVideoFile(found.filename);
          let num = found.flags;
          const hasFlag3 = FlagUtils.hasFlag;
          FlagUtils;
          if (num == null) {
            num = 0;
          }
          const hasFlag3Result = hasFlag3(num, MessageAttachmentFlags.IS_ANIMATED);
          if (null != found.proxy_url) {
            let url;
            if ("" !== found.proxy_url) {
              url = found.proxy_url;
            }
            ({ width, height } = found);
            let str2;
            const getMobileOptimizedSrc = utils_ImageUtilsDefault.getMobileOptimizedSrc;
            if (isVideoFileResult) {
              str2 = "png";
            }
            const obj = { animated: !isVideoFileResult, srcIsAnimated: hasFlag3Result };
            const mobileOptimizedSrc = getMobileOptimizedSrc(url, width, height, str2, obj);
            if (isVideoFileResult) {
              size = { uri: mobileOptimizedSrc, messageId: sourceMessage.id, guildId: guildIdFromSearchContext, channelId: sourceMessage.channel_id, videoURI: url, filename: getDisplayFilenameDefault(found), mediaIndex, width: null, height: null, sourceURI: url, contentType: null, description: null, accessoryType: "attachment", spoiler: hasFlag2Result, flags: found.flags, obscure: result, placeholder: null, contentScanVersion: null, mediaViewIndex, attachmentId: found.id, shareURI: url };
              ({ width: obj6.width, height: obj6.height } = found);
              ({ content_type: obj6.contentType, description: obj6.description } = found);
              let num3 = found.flags;
              const hasFlag2 = FlagUtils.hasFlag;
              FlagUtils;
              if (num3 == null) {
                num3 = 0;
              }
              hasFlag2Result = hasFlag2(num3, tmp.IS_SPOILER);
              if (!hasFlag2Result) {
                const tmp30Result5 = SpoilerChannelUtils;
                hasFlag2Result = tmp30Result5.isChannelSpoilerGated(ChannelStore.getChannel(sourceMessage.channel_id));
              }
              ({ placeholder: obj6.placeholder, content_scan_version: obj6.contentScanVersion } = found);
              return size;
            } else {
              const size1 = { uri: mobileOptimizedSrc, messageId: sourceMessage.id, guildId: guildIdFromSearchContext, channelId: sourceMessage.channel_id, filename: getDisplayFilenameDefault(found), mediaIndex, width: null, height: null, sourceURI: null, contentType: null, description: null, accessoryType: "attachment", spoiler: hasFlagResult, flags: found.flags, obscure: result, placeholder: null, contentScanVersion: null, mediaViewIndex, attachmentId: null, shareURI: null };
              ({ width: obj2.width, height: obj2.height, url: obj2.sourceURI, content_type: obj2.contentType, description: obj2.description } = found);
              let num2 = found.flags;
              const hasFlag = FlagUtils.hasFlag;
              FlagUtils;
              if (num2 == null) {
                num2 = 0;
              }
              hasFlagResult = hasFlag(num2, tmp.IS_SPOILER);
              if (!hasFlagResult) {
                const tmp30Result7 = SpoilerChannelUtils;
                hasFlagResult = tmp30Result7.isChannelSpoilerGated(ChannelStore.getChannel(sourceMessage.channel_id));
              }
              ({ placeholder: obj2.placeholder, content_scan_version: obj2.contentScanVersion } = found);
              ({ id: obj2.attachmentId, url: obj2.shareURI } = found);
              const tmp30Result8 = MediaAnimationUtils;
              const animatedMediaUrl = tmp30Result8.getAnimatedMediaUrl(url, tmp3(8922)(found), hasFlag3Result, true);
              const obj4 = { uri: animatedMediaUrl };
              const merged = Object.assign(size1);
              let tmp25 = obj4;
              if (animatedMediaUrl !== mobileOptimizedSrc) {
                const items = [size1, obj4];
                tmp25 = items;
              }
              return tmp25;
            }
          }
          url = found.url;
        }
      }
    }
  }
}
function extractMediaFromEmbed(image, id, contentMessage, mediaIndex, guildIdFromSearchContext) {
  let animatedMediaUrl4;
  let contentType;
  let contentType2;
  let contentType3;
  let name1;
  let proxyURL;
  let proxyURL2;
  let proxyURL3;
  let proxyURL4;
  let srcIsAnimated;
  let srcIsAnimated2;
  let srcIsAnimated3;
  let srcIsAnimated4;
  let tmp26Result;
  let tmp46;
  let url;
  let url2;
  let url3;
  let url4;
  let thumbnail = image.image;
  if (thumbnail == null) {
    thumbnail = image.video;
  }
  if (thumbnail == null) {
    thumbnail = image.thumbnail;
  }
  if (null != thumbnail) {
    let content_scan_version;
    let rawTitle;
    let tmp12;
    if (null != image.video) {
      ({ proxyURL, url, srcIsAnimated } = image.video);
      let animatedMediaUrl = url;
      if (null != proxyURL) {
        animatedMediaUrl = url;
        if ("" !== proxyURL) {
          const _URL = URL;
          const self = this;
          const self2 = this;
          const getAnimatedMediaUrl = MediaAnimationUtils.getAnimatedMediaUrl;
          const uRL = new URL(proxyURL);
          animatedMediaUrl = getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
        }
      }
      tmp12 = animatedMediaUrl;
    }
    ({ proxyURL: proxyURL2, url: url2, srcIsAnimated: srcIsAnimated2 } = thumbnail);
    let animatedMediaUrl2 = url2;
    const type = image.type;
    if (null != proxyURL2) {
      animatedMediaUrl2 = url2;
      if ("" !== proxyURL2) {
        const _URL2 = URL;
        const self3 = this;
        const self4 = this;
        const getAnimatedMediaUrl2 = MediaAnimationUtils.getAnimatedMediaUrl;
        const uRL1 = new URL(proxyURL2);
        animatedMediaUrl2 = getAnimatedMediaUrl2(proxyURL2, uRL1.pathname, srcIsAnimated2, true);
      }
    }
    if (null != image.contentScanVersion) {
      content_scan_version = image.contentScanVersion;
    } else if (null != image.content_scan_version) {
      content_scan_version = image.content_scan_version;
    }
    const obj = utils_ImageUtilsDefault;
    const mobileOptimizedSrc = obj.getMobileOptimizedSrc(animatedMediaUrl2, thumbnail.width, thumbnail.height);
    const obj2 = { contentMessage };
    const hasSpoilerEmbeds = renderMessageMarkupDefault(id, obj2).hasSpoilerEmbeds;
    const obj3 = ObscuredMediaUtils;
    const enabledHarmTypesForMessage = obj3.getEnabledHarmTypesForMessage(id);
    const obj4 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media: image };
    const isMediaObscuredForHarmTypes = ObscuredMediaUtils.isMediaObscuredForHarmTypes;
    ObscuredMediaUtils;
    const result = isMediaObscuredForHarmTypes(obj4, enabledHarmTypesForMessage);
    const tmp26 = importDefault;
    if ("title" in image) {
      rawTitle = image.title;
    } else if ("rawTitle" in image) {
      rawTitle = image.rawTitle;
    }
    const obj5 = { rawTitle };
    const isEmbedInline = EmbedUtils.isEmbedInline;
    EmbedUtils;
    const merged = Object.assign(image);
    const isEmbedInlineResult = isEmbedInline(obj5);
    const provider = image.provider;
    let name;
    const getEffectiveVideoProvider = EmbedUtils.getEffectiveVideoProvider;
    EmbedUtils;
    if (provider != null) {
      name = provider.name;
    }
    const video = image.video;
    let url1;
    if (video != null) {
      url1 = video.url;
    }
    const effectiveVideoProvider = getEffectiveVideoProvider(name, url1);
    const tmp29Result6 = renderer_EmbedUtils;
    let isWebviewVideoResult = tmp29Result6.isWebviewVideo(image);
    if (null != tmp12) {
      if (!isWebviewVideoResult) {
        size = { uri: mobileOptimizedSrc, messageId: id.id, guildId: guildIdFromSearchContext, channelId: id.channel_id, mediaIndex, videoURI: tmp12, embedURI: image.url, width: null, height: null, isGIFV: "gifv" === type, sourceURI: thumbnail.url, embedProviderName: name1, accessoryType: "embed", noCarousel: !isEmbedInlineResult, spoiler: hasSpoilerEmbeds, flags: image.flags, contentScanVersion: content_scan_version, contentType, obscure: result, thumbnail: tmp46, shareURI: image.url };
        ({ width: obj7.width, height: obj7.height } = thumbnail);
        const provider2 = image.provider;
        name1 = undefined;
        if (provider2 != null) {
          name1 = provider2.name;
        }
        if ("contentType" in thumbnail) {
          contentType = thumbnail.contentType;
        } else if ("content_type" in thumbnail) {
          const content_type = thumbnail.content_type;
          contentType = content_type;
        }
        tmp46 = undefined;
        if (null != image.thumbnail) {
          const size1 = { width: image.thumbnail.width, height: image.thumbnail.height, uri: image.thumbnail.url };
          tmp46 = size1;
        }
        return size;
      }
    }
    if ("video" !== image.type) {
      const obj6 = { embed: image, media: thumbnail, message: id, embedIndex: mediaIndex, guildId: guildIdFromSearchContext, spoiler: hasSpoilerEmbeds, obscure: result, noCarousel: !isEmbedInlineResult };
      return getEmbedImageMediaSources(obj6);
    }
    const items = [];
    if (null != image.thumbnail) {
      ({ proxyURL: proxyURL4, url: url4, srcIsAnimated: srcIsAnimated4 } = image.thumbnail);
      let animatedMediaUrl3 = url4;
      if (null != proxyURL4) {
        animatedMediaUrl3 = url4;
        if ("" !== proxyURL4) {
          const _URL3 = URL;
          const self5 = this;
          const self6 = this;
          const getAnimatedMediaUrl3 = MediaAnimationUtils.getAnimatedMediaUrl;
          const tmp29Result7 = MediaAnimationUtils;
          const uRL2 = new URL(proxyURL4);
          animatedMediaUrl3 = getAnimatedMediaUrl3(proxyURL4, uRL2.pathname, srcIsAnimated4, true);
        }
      }
      const size2 = { uri: tmp26Result.getMobileOptimizedSrc(animatedMediaUrl3, image.thumbnail.width, image.thumbnail.height), guildId: guildIdFromSearchContext, spoiler: hasSpoilerEmbeds, flags: image.flags, obscure: result, contentScanVersion: content_scan_version, contentType: contentType2, messageId: id.id, noCarousel: !isEmbedInlineResult, mediaIndex, accessoryType: "embed", channelId: id.channel_id, sourceURI: image.thumbnail.url, width: image.thumbnail.width, height: image.thumbnail.height, shareURI: image.thumbnail.url };
      const thumbnail2 = image.thumbnail;
      const push = items.push;
      tmp26Result = tmp26(1499);
      if ("contentType" in thumbnail2) {
        contentType2 = thumbnail2.contentType;
      } else if ("content_type" in thumbnail2) {
        const content_type2 = thumbnail2.content_type;
        contentType2 = content_type2;
      }
      push(size2);
    }
    if (isWebviewVideoResult) {
      isWebviewVideoResult = null != image.video;
    }
    if (isWebviewVideoResult) {
      const size3 = { uri: mobileOptimizedSrc, guildId: guildIdFromSearchContext, spoiler: hasSpoilerEmbeds, flags: image.flags, obscure: result, contentScanVersion: content_scan_version, contentType: contentType3, sourceURI: image.url, messageId: id.id, noCarousel: !isEmbedInlineResult, mediaIndex, accessoryType: "embed", width: image.video.width, height: image.video.height, channelId: id.channel_id, embedURI: animatedMediaUrl4, embedProviderName: effectiveVideoProvider, disableDownload: true, shareURI: image.url };
      const video2 = image.video;
      const push2 = items.push;
      if ("contentType" in video2) {
        contentType3 = video2.contentType;
      } else if ("content_type" in video2) {
        const content_type3 = video2.content_type;
        contentType3 = content_type3;
      }
      ({ proxyURL: proxyURL3, url: url3, srcIsAnimated: srcIsAnimated3 } = image.video);
      animatedMediaUrl4 = url3;
      if (null != proxyURL3) {
        animatedMediaUrl4 = url3;
        if ("" !== proxyURL3) {
          const _URL4 = URL;
          const self7 = this;
          const self8 = this;
          const getAnimatedMediaUrl4 = MediaAnimationUtils.getAnimatedMediaUrl;
          const tmp29Result8 = MediaAnimationUtils;
          const uRL3 = new URL(proxyURL3);
          animatedMediaUrl4 = getAnimatedMediaUrl4(proxyURL3, uRL3.pathname, srcIsAnimated3, true);
        }
      }
      push2(size3);
    }
    if (0 !== items.length) {
      let first;
      if (1 === items.length) {
        first = items[0];
      } else if (2 === items.length) {
        const items1 = [, ];
        [arr2[0], arr2[1]] = items;
        first = items1;
      }
      return first;
    }
  }
}
function getEmbedImageMediaSources(arg0) {
  let contentType;
  let content_scan_version;
  let embed;
  let embedIndex;
  let guildId;
  let media;
  let message;
  let noCarousel;
  let obscure;
  let proxyURL;
  let spoiler;
  let srcIsAnimated;
  let url;
  ({ embed, media, message } = arg0);
  ({ proxyURL, url, srcIsAnimated } = media);
  let animatedMediaUrl = url;
  ({ embedIndex, guildId, spoiler, obscure, noCarousel } = arg0);
  if (null != proxyURL) {
    animatedMediaUrl = url;
    if ("" !== proxyURL) {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const getAnimatedMediaUrl = MediaAnimationUtils.getAnimatedMediaUrl;
      const uRL = new URL(proxyURL);
      animatedMediaUrl = getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
    }
  }
  const obj = utils_ImageUtilsDefault;
  const mobileOptimizedSrc = obj.getMobileOptimizedSrc(animatedMediaUrl, media.width, media.height);
  size = { uri: mobileOptimizedSrc, messageId: message.id, guildId, channelId: message.channel_id, mediaIndex: embedIndex, width: media.width, height: media.height, sourceURI: media.url, accessoryType: "embed", noCarousel, spoiler, flags: embed.flags, obscure, contentScanVersion: content_scan_version, contentType, shareURI: media.url };
  if (null != embed.contentScanVersion) {
    content_scan_version = embed.contentScanVersion;
  } else if (null != embed.content_scan_version) {
    content_scan_version = embed.content_scan_version;
  }
  if ("contentType" in media) {
    contentType = media.contentType;
  } else if ("content_type" in media) {
    const content_type = media.content_type;
    contentType = content_type;
  }
  const obj2 = { uri: animatedMediaUrl };
  const merged = Object.assign(size);
  let tmp14 = obj2;
  if (animatedMediaUrl !== mobileOptimizedSrc) {
    const items = [size, obj2];
    tmp14 = items;
  }
  return tmp14;
}
function toMediaSourceFromUnfurledMedia(id, guildId, media, description, spoiler) {
  let num2;
  let proxyUrl;
  let result;
  let width;
  let width2;
  const obj = transformMessageComponents;
  const unfurledMediaItemType = obj.getUnfurledMediaItemType(media);
  if (unfurledMediaItemType === RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER) {
    return null;
  } else {
    const VIDEO = tmp(8698).MediaGalleryItemType.VIDEO;
    const tmpResult = FlagUtils;
    const hasFlagResult = tmpResult.hasFlag(media.flags, MediaTypes.UnfurledMediaItemFlags.IS_ANIMATED);
    ({ proxyUrl, width } = media);
    const getMobileOptimizedSrc = utils_ImageUtilsDefault.getMobileOptimizedSrc;
    if (width == null) {
      width = 0;
    }
    let num = media.height;
    if (num == null) {
      num = 0;
    }
    let str;
    if (unfurledMediaItemType === VIDEO) {
      str = "png";
    }
    const obj2 = { animated: unfurledMediaItemType !== VIDEO, srcIsAnimated: hasFlagResult };
    const mobileOptimizedSrc = getMobileOptimizedSrc(proxyUrl, width, num, str, obj2);
    const contentScanMetadata = media.contentScanMetadata;
    let version;
    if (contentScanMetadata != null) {
      version = contentScanMetadata.version;
    }
    const tmpResult4 = ObscuredMediaUtils;
    const enabledHarmTypesForMessage = tmpResult4.getEnabledHarmTypesForMessage(id);
    const obj3 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.GenericMedia, media };
    const isMediaObscuredForHarmTypes = ObscuredMediaUtils.isMediaObscuredForHarmTypes;
    ObscuredMediaUtils;
    size = { messageId: id.id, guildId, channelId: id.channel_id, uri: mobileOptimizedSrc, sourceURI: null, width: width2, height: num2, contentType: media.contentType, description, spoiler, obscure: result, contentScanVersion: version, accessoryType: "component", mediaIndex: 0, shareURI: media.url };
    ({ url: obj5.sourceURI, width: width2 } = media);
    result = isMediaObscuredForHarmTypes(obj3, enabledHarmTypesForMessage);
    if (width2 == null) {
      width2 = 0;
    }
    num2 = media.height;
    if (num2 == null) {
      num2 = 0;
    }
    if (unfurledMediaItemType === VIDEO) {
      const obj4 = { videoURI: media.proxyUrl };
      const merged = Object.assign(size);
      return obj4;
    } else {
      const tmpResult6 = MediaAnimationUtils;
      const animatedMediaUrl = tmpResult6.getAnimatedMediaUrl(media.proxyUrl, media.proxyUrl, hasFlagResult, false);
      const obj6 = { uri: animatedMediaUrl };
      const merged1 = Object.assign(size);
      let tmp26 = obj6;
      if (animatedMediaUrl !== mobileOptimizedSrc) {
        const obj7 = {};
        const merged2 = Object.assign(size);
        const items = [obj7, obj6];
        tmp26 = items;
      }
      return tmp26;
    }
  }
}
function handleDownloadError() {
  let intl;
  let intl2;
  const obj = { title: intl.string(intl3.t.cV3alD), body: intl2.string(intl3.t.r4Zjzv), isDismissable: true };
  const show = actions_AlertActionCreatorsDefault.show;
  actions_AlertActionCreatorsDefault;
  intl = intl3.intl;
  intl2 = intl3.intl;
  show(obj);
}
const MessageAttachmentFlags = Constants.MessageAttachmentFlags;
const VideoSourceType = { PORTAL: 0, [0]: "PORTAL", TIKTOK_IFRAME: 1, [1]: "TIKTOK_IFRAME", WEB_FILE_IFRAME: 2, [2]: "WEB_FILE_IFRAME", DEFAULT: 3, [3]: "DEFAULT" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_viewer/native/MediaSourceUtil.tsx");

export function flattenSource(sources, arg1) {
  let tmp = sources;
  if (Array.isArray(sources)) {
    let first;
    const tmp2 = arg1;
    if (tmp2) {
      first = sources[sources.length - 1];
    } else {
      first = sources[0];
    }
    tmp = first;
  }
  return tmp;
}
export { isValidImageAttachment };
export function isValidVideoAttachment(filename) {
  let tmp = null != filename;
  if (tmp) {
    let isVideoFileResult = null != filename;
    if (isVideoFileResult) {
      const obj = MediaFormatTesters;
      isVideoFileResult = obj.isVideoFile(filename.filename);
    }
    if (isVideoFileResult) {
      isVideoFileResult = null != filename.proxy_url;
    }
    tmp = isVideoFileResult;
  }
  return tmp;
}
export function isValidImageEmbed(image) {
  return null != image.image || null != image.thumbnail;
}
export function isValidVideoEmbed(video) {
  return null != video.video;
}
export function isThumbnailAttachment(flags) {
  let tmp = null != flags;
  if (tmp) {
    let hasFlagResult = null != flags.flags;
    if (hasFlagResult) {
      const obj = FlagUtils;
      hasFlagResult = obj.hasFlag(flags.flags, MessageAttachmentFlags.IS_THUMBNAIL);
    }
    tmp = hasFlagResult;
  }
  return tmp;
}
export function getAttachmentUrl(proxy_url) {
  if (null != proxy_url.proxy_url) {
    let url;
    if ("" !== proxy_url.proxy_url) {
      url = proxy_url.proxy_url;
    }
    return url;
  }
  url = proxy_url.url;
}
export { extractMediaFromAttachment };
export function getEmbedUrl(arg0) {
  let proxyURL;
  let srcIsAnimated;
  let url;
  ({ proxyURL, url, srcIsAnimated } = arg0);
  let animatedMediaUrl = url;
  if (null != proxyURL) {
    animatedMediaUrl = url;
    if ("" !== proxyURL) {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const getAnimatedMediaUrl = MediaAnimationUtils.getAnimatedMediaUrl;
      const uRL = new URL(proxyURL);
      animatedMediaUrl = getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
    }
  }
  return animatedMediaUrl;
}
export function getEmbedMedia(image) {
  let thumbnail = image.image;
  if (thumbnail == null) {
    thumbnail = image.video;
  }
  if (thumbnail == null) {
    thumbnail = image.thumbnail;
  }
  return thumbnail;
}
export { extractMediaFromEmbed };
export function extractThumbnailMediaFromEmbed(thumbnail, sourceMessage, contentMessage, embedIndex, guild_id) {
  let isMediaObscuredForHarmTypes;
  let obj2;
  let obj3;
  let obj4;
  thumbnail = thumbnail.thumbnail;
  if (null != thumbnail) {
    const obj = { embed: thumbnail, media: thumbnail, message: sourceMessage, embedIndex, guildId: guild_id, spoiler: renderMessageMarkupDefault(sourceMessage, obj2).hasSpoilerEmbeds, obscure: isMediaObscuredForHarmTypes(obj3, obj4.getEnabledHarmTypesForMessage(sourceMessage)), noCarousel: true };
    obj2 = { contentMessage };
    obj3 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media: thumbnail };
    isMediaObscuredForHarmTypes = ObscuredMediaUtils.isMediaObscuredForHarmTypes;
    ObscuredMediaUtils;
    obj4 = ObscuredMediaUtils;
    return getEmbedImageMediaSources(obj);
  }
}
export function extractMediaFromMessageComponents(getContentMessage, contentMessage, getContentMessage2) {
  if (0 === contentMessage.components.length) {
    return [];
  } else {
    const items1 = [];
    const items2 = [];
    const obj2 = InteractionComponentUtils;
    const flattenComponentsResult = obj2.flattenComponents(contentMessage.components);
    HermesBuiltin.arraySpread(items2, flattenComponentsResult.values(), 0);
    const iter = items2[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp5 = nextResult;
      let type = nextResult.type;
      let tmp7 = require;
      if (Server.ComponentType.MEDIA_GALLERY === type) {
        let items = tmp5.items;
        for (const item10029 of items) {
          let tmp13 = item10029;
          let tmp17 = toMediaSourceFromUnfurledMedia(getContentMessage, getContentMessage, item10029.media, item10029.description, item10029.spoiler);
          if (null != tmp17) {
            let obj = { sources: tmp18, unfurledMediaItem: tmp13.media };
            let arr = items1.push(obj);
          }
          continue;
        }
      } else if (tmp7(2123).ComponentType.THUMBNAIL === type) {
        let tmp36 = toMediaSourceFromUnfurledMedia(getContentMessage, getContentMessage, tmp5.media, tmp5.description, tmp5.spoiler);
        if (null != tmp36) {
          let obj3 = { sources: tmp37, unfurledMediaItem: tmp5.media };
          let arr2 = items1.push(obj3);
        }
      }
      continue;
    }
    return items1;
  }
}
export function extractMediaSourcesFromEmbed(sourceMessage, contentMessage, images, index, guild_id) {
  let mediaIndex;
  importDefault = images;
  dependencyMap = index;
  const guildId = guild_id;
  let obj = { contentMessage };
  const hasSpoilerEmbeds = renderMessageMarkupDefault(sourceMessage, obj).hasSpoilerEmbeds;
  images = images.images;
  if (images == null) {
    let items = [images.image];
    images = items;
  }
  return images.map(function(width) {
    let content_scan_version;
    let proxyURL;
    let srcIsAnimated;
    let url;
    ({ proxyURL, url, srcIsAnimated } = width);
    let animatedMediaUrl = url;
    if (null != proxyURL) {
      animatedMediaUrl = url;
      if ("" !== proxyURL) {
        const _URL = URL;
        const self = this;
        const self2 = this;
        const getAnimatedMediaUrl = MediaAnimationUtils.getAnimatedMediaUrl;
        const uRL = new URL(proxyURL);
        animatedMediaUrl = getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
      }
    }
    const obj = utils_ImageUtilsDefault;
    const mobileOptimizedSrc = obj.getMobileOptimizedSrc(animatedMediaUrl, width.width, width.height);
    if (null != images.contentScanVersion) {
      content_scan_version = tmp14.contentScanVersion;
    } else if (null != images.content_scan_version) {
      content_scan_version = tmp14.content_scan_version;
    }
    const obj2 = ObscuredMediaUtils;
    const enabledHarmTypesForMessage = obj2.getEnabledHarmTypesForMessage(sourceMessage);
    const obj3 = ObscuredMediaUtils;
    const obj4 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media: images };
    const tmp16 = obj3.getMediaObscuredReasonFromBitmask(obj4, enabledHarmTypesForMessage).length > 0;
    size = { uri: mobileOptimizedSrc, messageId: sourceMessage.id, guildId, channelId: sourceMessage.channel_id, mediaIndex, width: width.width, height: width.height, sourceURI: width.url, accessoryType: "embed", noCarousel: false, spoiler: hasSpoilerEmbeds, flags: tmp14.flags, obscure: tmp16, contentScanVersion: content_scan_version, contentType: width.contentType, shareURI: width.url };
    const items = [size, { uri: animatedMediaUrl, messageId: sourceMessage.id, guildId, channelId: sourceMessage.channel_id, mediaIndex, width: width.width, height: width.height, sourceURI: width.url, accessoryType: "embed", noCarousel: false, spoiler: hasSpoilerEmbeds, contentType: width.contentType, flags: images.flags, obscure: tmp16, contentScanVersion: content_scan_version, shareURI: width.url }];
    return items;
  });
}
export function extractMediaSourcesFromComponent(sourceMessage, renderedComponents, guild_id, tmp6Result16, componentMediaIndex) {
  let items1;
  _require = sourceMessage;
  let closure_1 = guild_id;
  let tmp = _require;
  const obj = require("InteractionComponentUtils");
  const flattenComponentsResult = obj.flattenComponents(renderedComponents);
  const value = flattenComponentsResult.get(tmp6Result16);
  if (null == value) {
    return null;
  } else {
    const type = value.type;
    if (tmp(2123).ComponentType.MEDIA_GALLERY === type) {
      let num2 = 0;
      if (null != componentMediaIndex) {
        num2 = 0;
        if (componentMediaIndex <= value.items.length) {
          num2 = componentMediaIndex;
        }
      }
      dependencyMap = num2;
      const items = value.items;
      const mapped = items.map((media, index) => {
        let tmp = toMediaSourceFromUnfurledMedia(sourceMessage, guild_id, media.media, media.description, media.spoiler);
        if (null == tmp) {
          tmp = null;
          if (index < closure_2) {
            closure_2 = closure_2 - 1;
            tmp = null;
          }
        }
        return tmp;
      });
      const obj2 = { initialIndex: dependencyMap, sources: mapped.filter(tmp(1257).isNotNullish) };
      return obj2;
    } else if (tmp(2123).ComponentType.THUMBNAIL === type) {
      const tmp7 = toMediaSourceFromUnfurledMedia(sourceMessage, guild_id, value.media, value.description, value.spoiler);
      let tmp8 = null;
      if (null != tmp7) {
        const obj3 = { initialIndex: 0, sources: items1 };
        items1 = [tmp7];
        tmp8 = obj3;
      }
      return tmp8;
    } else {
      return null;
    }
  }
}
export function extractMediaSourcesFromMessage(message, message2, guild_id, GRAVITY_VALID_EMBED_TYPES) {
  let num3;
  const items = [];
  let num = 0;
  let num2 = 0;
  if (0 < message2.attachments.length) {
    do {
      let tmp = message2.attachments[num];
      if (isValidImageAttachment(tmp)) {
        let tmp15 = extractMediaFromAttachment(tmp, message, tmp3, guild_id, tmp4);
        if (null != tmp15) {
          let arr = items.push(tmp15);
        }
      } else {
        let tmp5 = null != tmp;
        if (tmp5) {
          let isVideoFileResult = null != tmp;
          if (isVideoFileResult) {
            let obj = MediaFormatTesters;
            isVideoFileResult = obj.isVideoFile(tmp.filename);
          }
          if (isVideoFileResult) {
            isVideoFileResult = null != tmp.proxy_url;
          }
          tmp5 = isVideoFileResult;
        }
      }
      let tmp17 = null != tmp;
      if (tmp17) {
        let hasFlagResult = null != tmp.flags;
        if (hasFlagResult) {
          let obj2 = FlagUtils;
          hasFlagResult = obj2.hasFlag(tmp.flags, MessageAttachmentFlags.IS_THUMBNAIL);
        }
        tmp17 = hasFlagResult;
      }
      let sum = num2;
      if (!tmp17) {
        sum = num2 + 1;
      }
      num = num + 1;
      num2 = sum;
    } while (num < message2.attachments.length);
  }
  for (let num3 = 0; num3 < message2.embeds.length; num3 = num3 + 1) {
    let tmp23 = message2.embeds[num3];
    if (null == GRAVITY_VALID_EMBED_TYPES) {
      let tmp25 = null != tmp23.image || null != tmp23.thumbnail;
      if (tmp25) {
        let tmp32 = extractMediaFromEmbed(tmp23, message, message2, tmp24, guild_id);
        if (null != tmp32) {
          let arr3 = items.push(tmp32);
        }
      }
    }
  }
  return items;
}
export function setMediaSourcePortal(items1, portal) {
  let first = items1;
  if (Array.isArray(items1)) {
    first = items1[0];
  }
  const tmp2 = null == first || first.obscure;
  if (!tmp2) {
    const _Array = Array;
    if (Array.isArray(items1)) {
      items1[0].portal = portal;
    } else {
      items1.portal = portal;
    }
  }
}
export function getSelectedMediaSource(mediaViewerSyncer) {
  const index = mediaViewerSyncer.index;
  const value = index.get();
  if (value >= 0) {
    if (value < mediaViewerSyncer.sources.length) {
      let tmp2 = null;
      if (null != mediaViewerSyncer.sources[value]) {
        const _Array = Array;
        let tmp4 = arr;
        if (Array.isArray(mediaViewerSyncer.sources[value])) {
          tmp4 = arr[arr.length - 1];
        }
        tmp2 = tmp4;
      }
      return tmp2;
    }
  }
  return null;
}
export function useSelectedMediaSource(syncer) {
  let closure_0 = syncer;
  const tmp = useStateFromSharedValueDefault(syncer.index);
  let closure_1 = tmp;
  const items = [syncer.sources, tmp];
  const items1 = [
    tmp,
    react.useMemo(() => {
      if (closure_1 >= 0) {
        if (closure_1 < closure_0.sources.length) {
          let tmp2 = null;
          if (null != closure_0.sources[closure_1]) {
            const _Array = Array;
            let tmp4 = arr;
            if (Array.isArray(closure_0.sources[closure_1])) {
              tmp4 = arr[arr.length - 1];
            }
            tmp2 = tmp4;
          }
          return tmp2;
        }
      }
      return null;
    }, items)
  ];
  return items1;
}
export function downloadMediaAsset(mediaUrl, VIDEO) {
  let closure_0 = VIDEO;
  const obj = react_nativeDefault;
  const downloadMediaAssetResult = obj.downloadMediaAsset(mediaUrl, VIDEO);
  return downloadMediaAssetResult.then(f96383, handleDownloadError);
}
export function downloadMediaAssetWithContentType(mediaUrl, VIDEO, contentType) {
  let result;
  let closure_0 = VIDEO;
  if (null != contentType) {
    const obj2 = react_nativeDefault;
    result = obj2.downloadMediaAssetWithContentType(mediaUrl, VIDEO, contentType);
  } else {
    const obj = react_nativeDefault;
    result = obj.downloadMediaAsset(mediaUrl, VIDEO);
  }
  return result.then(f96383, handleDownloadError);
}
export function getYoutubeClipVideoIdFromURI(uri) {
  const match = uri.match(/^https:\/\/www\.youtube\.com\/embed\/([A-Za-z0-9_-]*)(\?clip=([A-Za-z0-9_-]+)(&clipt=([A-Za-z0-9_-]+)))?$/);
  if (null != match) {
    if (6 === match.length) {
      let tmp4 = null;
      if (null != match[1]) {
        tmp4 = null;
        if (null != match[3]) {
          tmp4 = null;
          if (null != match[5]) {
            tmp4 = { videoId: match[1], clip: match[3], clipt: match[5] };
            const obj = { videoId: match[1], clip: match[3], clipt: match[5] };
          }
        }
      }
      return tmp4;
    }
  }
  return null;
}
export function getYoutubeVideoIdFromURI(uri) {
  const match = uri.match(/^https:\/\/www\.youtube\.com\/embed\/([A-Za-z0-9_-]*)(\?start=([0-9]+))?$/);
  let tmp = null;
  if (null != match) {
    tmp = null;
    if (null != match[1]) {
      tmp = null;
      if (11 === match[1].length) {
        if (4 === match.length) {
          let obj;
          if (null != match[3]) {
            const _Number = Number;
            obj = { videoId: match[1], start: Number(match[3]) };
            const obj2 = { videoId: match[1], start: Number(match[3]) };
          }
          tmp = obj;
        }
        obj = { videoId: match[1] };
      }
    }
  }
  return tmp;
}
export { VideoSourceType };
export function getVideoSourceType(source) {
  let PORTAL;
  let obj;
  if (null != source.videoURI) {
    obj = MediaFormatTesters;
    if (obj.isWebPlayerVideoUrl(source.videoURI)) {
      PORTAL = obj.WEB_FILE_IFRAME;
    }
    return PORTAL;
  }
  if (null != source.portal) {
    const obj2 = MediaModalPortal;
    if (!obj2.isPortalExpired(source.portal)) {
      PORTAL = obj.PORTAL;
    }
  }
  if (null != source.embedURI) {
    let DEFAULT;
    if ("TikTok" === source.embedProviderName) {
      DEFAULT = obj.TIKTOK_IFRAME;
    }
    PORTAL = DEFAULT;
  }
  DEFAULT = obj.DEFAULT;
}
export function supportOverlayVideoControls(videoURI) {
  let tmp = null != videoURI.videoURI && true !== videoURI.isGIFV;
  if (!tmp) {
    tmp = null != videoURI.embedURI && "TikTok" === videoURI.embedProviderName;
    const tmp2 = null != videoURI.embedURI && "TikTok" === videoURI.embedProviderName;
  }
  return tmp;
}
export function isGIFSource(sourceURI) {
  const obj = MediaFormatTesters;
  return obj.urlMatchesFileExtension(sourceURI.sourceURI, ConstantsIOS.GIF_RE_IOS);
}
export function isAnimatedImageSource(source) {
  const obj = MediaFormatTesters;
  let result = obj.urlMatchesFileExtension(source.sourceURI, ConstantsIOS.GIF_RE_IOS);
  if (!result) {
    const obj2 = URLUtilsDefault;
    const toURLSafeResult = obj2.toURLSafe(source.uri);
    let value;
    if (toURLSafeResult != null) {
      const searchParams = toURLSafeResult.searchParams;
      value = searchParams.get("animated");
    }
    result = "true" === value;
  }
  return result;
}
