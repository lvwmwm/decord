// Module ID: 12378
// Function ID: 12379
// Name: handleMessagesTapImage
// Dependencies: [5338, 1392, 9110, 12376, 12379, 9107, 6111, 6344, 6020, 6918, 12380, 12381, 9101, 2]
// Exports: handleMessagesTapImage

// Module 12378 (handleMessagesTapImage)
import LinkingDefault from "Linking" /* 6111 */;
import MediaSourceUtil from "MediaSourceUtil" /* 9107 */;
import RelationshipStore from "RelationshipStore" /* 5338 */;
import UserStore from "UserStore" /* 1392 */;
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
  let flattenSourceResult1;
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
  ({ message, messageChannel, showContextName } = tapImageData);
  _require = undefined;
  ({ layout, embedId } = tapImageData);
  ({ allowWithinModal, selectedChannelId } = tapImageData);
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
              const obj19 = LinkingDefault;
              obj19.openURL(found[index].url);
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
        const obj4 = { disableDownload: tmp41, initialSources: found1, initialIndex: tmp42, originViewOrOriginLayout: layout, analyticsSource: "Channel", channelId: messageChannel.id, contextName: channelName, contextIcon: channelIcon };
        channelName = undefined;
        if (showContextName) {
          const tmp19Result = tmp19(6020);
          channelName = tmp19Result.computeChannelName(messageChannel, UserStore, RelationshipStore, false);
        }
        channelIcon = undefined;
        if (showContextName) {
          const tmp19Result6 = tmp19(6918);
          channelIcon = tmp19Result6.getChannelIcon(messageChannel);
        }
        const tmp19Result7 = tmp19(9107);
        let flattenSourceResult = tmp19Result7.flattenSource(found1[_require]);
        let noCarousel;
        if (flattenSourceResult != null) {
          noCarousel = flattenSourceResult.noCarousel;
        }
        if (true !== noCarousel) {
          const tmp19Result8 = tmp19(12380);
          if (tmp19Result8.getIsMediaViewerChannelMediaEnabled("handleMessagesTapImage")) {
            const tmp19Result9 = tmp19(12381);
            const result1 = tmp19Result9.openChannelMediaModal(obj4, message, messageChannel);
          }
        }
        const tmp19Result10 = tmp19(9101);
        tmp19Result10.openMediaModal(obj4);
      }
    }
    if ("embedThumbnail" === type) {
      let result2;
      if (null != contentMessage.embeds[index]) {
        const tmp6Result12 = require("MediaSourceUtil");
        result2 = tmp6Result12.extractThumbnailMediaFromEmbed(tmp25, sourceMessage, contentMessage, index, messageChannel.guild_id);
      }
      if (null != result2) {
        const items = [result2];
        _require = 0;
        const tmp6Result13 = require("MediaSourceUtil");
        tmp6Result13.setMediaSourcePortal(result2, portal);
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
            const result3 = extractMediaSourcesFromComponent(sourceMessage, renderedComponents, guild_id, tmp6Result16.asComponentId(componentId), componentMediaIndex);
            if (null != result3) {
              ({ sources, initialIndex: closure_0 } = result3);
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
      const result4 = tmp6Result18.extractMediaSourcesFromMessage(sourceMessage, contentMessage, messageChannel.guild_id);
      let num2 = 0;
      found1 = result4;
      tmp19 = tmp6;
      if (0 < result4.length) {
        while (true) {
          tmp14 = _require;
          let obj5 = require("MediaSourceUtil");
          flattenSourceResult1 = obj5.flattenSource(result4[num2]);
          if (null != flattenSourceResult1) {
            if (flattenSourceResult1.accessoryType === type) {
              let mediaIndex = flattenSourceResult1.mediaViewIndex;
              if (mediaIndex == null) {
                mediaIndex = flattenSourceResult1.mediaIndex;
              }
              if (mediaIndex === index) {
                break;
              }
            }
          }
          num2 = num2 + 1;
          found1 = result4;
          tmp19 = tmp14;
        }
        if (flattenSourceResult1.noCarousel) {
          const items1 = [result4[num2]];
          _require = 0;
          const tmp14Result = tmp14(9107);
          tmp14Result.setMediaSourcePortal(items1[0], portal);
          found1 = items1;
          tmp19 = tmp14;
        } else {
          _require = num2;
          const tmp14Result2 = tmp14(9107);
          tmp14Result2.setMediaSourcePortal(result4[num2], portal);
          found1 = result4.filter((item, index) => {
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
