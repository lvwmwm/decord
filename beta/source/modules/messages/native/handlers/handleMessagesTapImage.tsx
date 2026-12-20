// Module ID: 11948
// Function ID: 11949
// Name: handleMessagesTapImage
// Dependencies: [5186, 1389, 8924, 11946, 11949, 8921, 5950, 6181, 8915, 5858, 6755, 2]
// Exports: handleMessagesTapImage

// Module 11948 (handleMessagesTapImage)
import LinkingDefault from "Linking" /* 5950 */;
import MediaSourceUtil from "MediaSourceUtil" /* 8921 */;
import RelationshipStore from "RelationshipStore" /* 5186 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapImage.tsx");

export function handleMessagesTapImage(tapImageData) {
  let allowWithinModal;
  let channelIcon;
  let channelName;
  let closure_0;
  let componentId;
  let componentMediaIndex;
  let contentMessage;
  let embedId;
  let embedIndex;
  let flattenSourceResult;
  let index;
  let layout;
  let message;
  let messageChannel;
  let portal;
  let selectedChannelId;
  let showContextName;
  let sourceMessage;
  let sources;
  let tmp14;
  let type;
  tapImageData = tapImageData.tapImageData;
  ({ index, type, portal, embedIndex, componentId, componentMediaIndex } = tapImageData);
  ({ messageChannel, showContextName } = tapImageData);
  _require = undefined;
  ({ layout, embedId } = tapImageData);
  ({ allowWithinModal, message, selectedChannelId } = tapImageData);
  if (null != portal) {
    const tmp2 = dependencyMap;
    let obj = require("MediaModalPortal");
    obj.markPortalAlive(portal);
  }
  if (true === allowWithinModal) {
    let found1;
    let tmp19;
    if ("attachment" !== type) {
      if ("embed" !== type) {
        if ("embedThumbnail" !== type) {
          if ("sticker" !== type) {
            if ("component" !== type) {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const error = new Error("Unsupported thumbnail type: " + type);
              throw error;
            }
          }
        }
      }
    }
    const obj3 = require("getRenderedMessages");
    const renderedMessages = obj3.getRenderedMessages(message);
    ({ sourceMessage, contentMessage } = renderedMessages);
    const attachments = sourceMessage.attachments;
    const found = attachments.filter((item) => {
      const obj = closure_0(dependencyMap[5]);
      return !obj.isThumbnailAttachment(item);
    });
    if ("attachment" === type) {
      if (index < found.length) {
        const tmp6Result = require("MediaSourceUtil");
        if (null == tmp6Result.extractMediaFromAttachment(found[index], sourceMessage, index, messageChannel.guild_id)) {
          if (null != found[index].url) {
            if ("" !== found[index].url) {
              const obj15 = LinkingDefault;
              obj15.openURL(found[index].url);
            }
          }
        }
      }
    }
    _require = -1;
    if ("embed" === type) {
      if (null != embedIndex) {
        _require = embedIndex;
        const tmp33 = contentMessage.embeds[index];
        const tmp6Result10 = require("MediaSourceUtil");
        const result = tmp6Result10.extractMediaSourcesFromEmbed(sourceMessage, contentMessage, tmp33, index, messageChannel.guild_id);
        found1 = result;
        tmp19 = tmp6;
        if (_require < result.length) {
          const tmp6Result11 = require("MediaSourceUtil");
          tmp6Result11.setMediaSourcePortal(result[_require], portal);
          found1 = result;
          tmp19 = tmp6;
        }
      }
      if (-1 !== _require) {
        const obj4 = { disableDownload: tmp41, initialSources: found1, initialIndex: _require, originViewOrOriginLayout: layout, analyticsSource: "Channel", channelId: messageChannel.id, contextName: channelName, contextIcon: channelIcon };
        channelName = undefined;
        const openMediaModal = tmp19(8915).openMediaModal;
        tmp19(8915);
        if (showContextName) {
          const tmp19Result3 = tmp19(5858);
          channelName = tmp19Result3.computeChannelName(messageChannel, UserStore, RelationshipStore, false);
        }
        channelIcon = undefined;
        if (showContextName) {
          const tmp19Result4 = tmp19(6755);
          channelIcon = tmp19Result4.getChannelIcon(messageChannel);
        }
        openMediaModal(obj4);
      }
    }
    if ("embedThumbnail" === type) {
      let result1;
      if (null != contentMessage.embeds[index]) {
        const tmp6Result12 = require("MediaSourceUtil");
        result1 = tmp6Result12.extractThumbnailMediaFromEmbed(tmp25, sourceMessage, contentMessage, index, messageChannel.guild_id);
      }
      if (null != result1) {
        const items = [result1];
        _require = 0;
        const tmp6Result13 = require("MediaSourceUtil");
        tmp6Result13.setMediaSourcePortal(result1, portal);
        found1 = items;
        tmp19 = tmp6;
      }
    } else if ("component" === type) {
      if (null == componentId) {
        return null;
      } else {
        const tmp6Result14 = require("getRenderedMessages");
        const renderedComponents = tmp6Result14.getRenderedComponents(contentMessage, embedId);
        if (null != renderedComponents) {
          if (0 !== renderedComponents.length) {
            const extractMediaSourcesFromComponent = require("MediaSourceUtil").extractMediaSourcesFromComponent;
            const guild_id = messageChannel.guild_id;
            const tmp6Result15 = require("MediaSourceUtil");
            const tmp6Result16 = require("InteractionComponentTypes");
            const result2 = extractMediaSourcesFromComponent(sourceMessage, renderedComponents, guild_id, tmp6Result16.asComponentId(componentId), componentMediaIndex);
            if (null != result2) {
              ({ sources, initialIndex: closure_0 } = result2);
              const tmp6Result17 = require("MediaSourceUtil");
              tmp6Result17.setMediaSourcePortal(sources[_require], portal);
              found1 = sources;
              tmp19 = tmp6;
            }
          }
        }
      }
    } else {
      const tmp6Result18 = require("MediaSourceUtil");
      const result3 = tmp6Result18.extractMediaSourcesFromMessage(sourceMessage, contentMessage, messageChannel.guild_id);
      let num2 = 0;
      found1 = result3;
      tmp19 = tmp6;
      if (0 < result3.length) {
        while (true) {
          tmp14 = _require;
          let obj5 = require("MediaSourceUtil");
          flattenSourceResult = obj5.flattenSource(result3[num2]);
          if (null != flattenSourceResult) {
            if (flattenSourceResult.accessoryType === type) {
              let mediaIndex = flattenSourceResult.mediaViewIndex;
              if (mediaIndex == null) {
                mediaIndex = flattenSourceResult.mediaIndex;
              }
              if (mediaIndex === index) {
                break;
              }
            }
          }
          num2 = num2 + 1;
          found1 = result3;
          tmp19 = tmp14;
        }
        if (flattenSourceResult.noCarousel) {
          const items1 = [result3[num2]];
          _require = 0;
          const tmp14Result = tmp14(8921);
          tmp14Result.setMediaSourcePortal(items1[0], portal);
          found1 = items1;
          tmp19 = tmp14;
        } else {
          _require = num2;
          const tmp14Result2 = tmp14(8921);
          tmp14Result2.setMediaSourcePortal(result3[num2], portal);
          found1 = result3.filter((item, index) => {
            const obj = MediaSourceUtil;
            const flattenSourceResult = obj.flattenSource(item);
            const tmp3 = !tmp2 && closure_0 >= index;
            if (tmp3) {
              closure_0 = closure_0 - 1;
            }
            return null != flattenSourceResult && !flattenSourceResult.noCarousel;
          });
          tmp19 = tmp14;
        }
      }
    }
  } else {
    require("isAlertOrActionSheetOpen");
  }
}
