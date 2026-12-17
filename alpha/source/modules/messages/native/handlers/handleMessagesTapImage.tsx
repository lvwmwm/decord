// Module ID: 12037
// Function ID: 12038
// Name: handleMessagesTapImage
// Dependencies: [8524, 5257, 1391, 1071, 9009, 12035, 1094, 9006, 6034, 6266, 5943, 6840, 12038, 12039, 9000, 2]
// Exports: handleMessagesTapImage

// Module 12037 (handleMessagesTapImage)
import Constants from "Constants" /* 1071 */;
import LinkingDefault from "Linking" /* 6034 */;
import MediaSourceUtil from "MediaSourceUtil" /* 9006 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8524 */;
import RelationshipStore from "RelationshipStore" /* 5257 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

let importDefault;

const MessageTypes = Constants.MessageTypes;
let result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapImage.tsx");

export function handleMessagesTapImage(tapImageData) {
  let allowWithinModal;
  let channelIcon;
  let channelName;
  let closure_1;
  let componentId;
  let componentMediaIndex;
  let embedId;
  let embedIndex;
  let flattenSourceResult1;
  let index;
  let message;
  let messageChannel;
  let portal;
  let selectedChannelId;
  let showContextName;
  let sources;
  let tmp20;
  let type;
  tapImageData = tapImageData.tapImageData;
  ({ index, type, portal, embedIndex, componentId, componentMediaIndex, embedId } = tapImageData);
  ({ message, messageChannel, showContextName } = tapImageData);
  importDefault = undefined;
  const layout = tapImageData.layout;
  ({ allowWithinModal, selectedChannelId } = tapImageData);
  if (null != portal) {
    const tmp2 = dependencyMap;
    let obj = embedId(9009);
    obj.markPortalAlive(portal);
  }
  if (true === allowWithinModal) {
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
    let tmp7 = message;
    if (message.type === MessageTypes.THREAD_STARTER_MESSAGE) {
      tmp7 = message;
      if (null != message.messageReference) {
        const message2 = ReferencedMessageStore.getMessageByReference(message.messageReference).message;
        tmp7 = message;
        if (null != message2) {
          tmp7 = message2;
        }
      }
    }
    const messageReference = tmp7.messageReference;
    let type1;
    if (messageReference != null) {
      type1 = messageReference.type;
    }
    let tmp12 = tmp7;
    if (type1 !== embedId(1094).MessageReferenceTypes.FORWARD) {
      let found2;
      let tmp25;
      const attachments = tmp7.attachments;
      const found = attachments.filter((item) => {
        const obj = embedId(dependencyMap[7]);
        return !obj.isThumbnailAttachment(item);
      });
      if ("attachment" === type) {
        if (index < found.length) {
          const tmp10Result = embedId(9006);
          if (null == tmp10Result.extractMediaFromAttachment(found[index], tmp7, index, messageChannel.guild_id)) {
            if (null != found[index].url) {
              if ("" !== found[index].url) {
                const obj18 = LinkingDefault;
                obj18.openURL(found[index].url);
              }
            }
          }
        }
      }
      importDefault = -1;
      if ("embed" === type) {
        if (null != embedIndex) {
          importDefault = embedIndex;
          const tmp40 = tmp12.embeds[index];
          const tmp10Result9 = embedId(9006);
          const result = tmp10Result9.extractMediaSourcesFromEmbed(tmp7, tmp12, tmp40, index, messageChannel.guild_id);
          found2 = result;
          tmp25 = tmp10;
          if (importDefault < result.length) {
            const tmp10Result10 = embedId(9006);
            tmp10Result10.setMediaSourcePortal(result[importDefault], portal);
            found2 = result;
            tmp25 = tmp10;
          }
        }
        if (-1 !== importDefault) {
          const obj3 = { disableDownload: tmp48, initialSources: found2, initialIndex: tmp49, originViewOrOriginLayout: layout, analyticsSource: "Channel", channelId: messageChannel.id, contextName: channelName, contextIcon: channelIcon };
          channelName = undefined;
          if (showContextName) {
            const tmp25Result = tmp25(5943);
            channelName = tmp25Result.computeChannelName(messageChannel, UserStore, RelationshipStore, false);
          }
          channelIcon = undefined;
          if (showContextName) {
            const tmp25Result6 = tmp25(6840);
            channelIcon = tmp25Result6.getChannelIcon(messageChannel);
          }
          const tmp25Result7 = tmp25(9006);
          let flattenSourceResult = tmp25Result7.flattenSource(found2[importDefault]);
          let noCarousel;
          if (flattenSourceResult != null) {
            noCarousel = flattenSourceResult.noCarousel;
          }
          if (true !== noCarousel) {
            const tmp25Result8 = tmp25(12038);
            if (tmp25Result8.getIsMediaViewerChannelMediaEnabled("handleMessagesTapImage")) {
              const tmp25Result9 = tmp25(12039);
              const result1 = tmp25Result9.openChannelMediaModal(obj3, message, messageChannel);
            }
          }
          const tmp25Result10 = tmp25(9000);
          tmp25Result10.openMediaModal(obj3);
        }
      }
      if ("embedThumbnail" === type) {
        let result2;
        if (null != tmp12.embeds[index]) {
          const tmp10Result11 = embedId(9006);
          result2 = tmp10Result11.extractThumbnailMediaFromEmbed(tmp32, tmp7, tmp12, index, messageChannel.guild_id);
        }
        if (null != result2) {
          const items = [result2];
          importDefault = 0;
          const tmp10Result12 = embedId(9006);
          tmp10Result12.setMediaSourcePortal(result2, portal);
          found2 = items;
          tmp25 = tmp10;
        }
      } else if ("component" === type) {
        if (null == componentId) {
          return null;
        } else {
          if (null != embedId) {
            let components;
            if ("" !== embedId) {
              const embeds = tmp12.embeds;
              const found1 = embeds.find((id) => id.id === embedId);
              if (found1 != null) {
                components = found1.components;
              }
            }
            if (null != components) {
              if (0 !== components.length) {
                const extractMediaSourcesFromComponent = embedId(9006).extractMediaSourcesFromComponent;
                const guild_id = messageChannel.guild_id;
                const tmp10Result13 = embedId(9006);
                const tmp10Result14 = embedId(6266);
                const result3 = extractMediaSourcesFromComponent(tmp7, components, guild_id, tmp10Result14.asComponentId(componentId), componentMediaIndex);
                if (null != result3) {
                  ({ sources, initialIndex: closure_1 } = result3);
                  const tmp10Result15 = embedId(9006);
                  tmp10Result15.setMediaSourcePortal(sources[importDefault], portal);
                  found2 = sources;
                  tmp25 = tmp10;
                }
              }
            }
          }
          components = tmp12.components;
        }
      } else {
        const tmp10Result16 = embedId(9006);
        const result4 = tmp10Result16.extractMediaSourcesFromMessage(tmp7, tmp12, messageChannel.guild_id);
        let num2 = 0;
        found2 = result4;
        tmp25 = tmp10;
        if (0 < result4.length) {
          while (true) {
            tmp20 = embedId;
            let obj4 = embedId(9006);
            flattenSourceResult1 = obj4.flattenSource(result4[num2]);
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
            found2 = result4;
            tmp25 = tmp20;
          }
          if (flattenSourceResult1.noCarousel) {
            const items1 = [result4[num2]];
            importDefault = 0;
            const tmp20Result = tmp20(9006);
            tmp20Result.setMediaSourcePortal(items1[0], portal);
            found2 = items1;
            tmp25 = tmp20;
          } else {
            importDefault = num2;
            const tmp20Result2 = tmp20(9006);
            tmp20Result2.setMediaSourcePortal(result4[num2], portal);
            found2 = result4.filter((item, index) => {
              const obj = MediaSourceUtil;
              const flattenSourceResult = obj.flattenSource(item);
              const tmp3 = !tmp2 && closure_1 >= index;
              if (tmp3) {
                closure_1 = closure_1 - 1;
              }
              return null != flattenSourceResult && !flattenSourceResult.noCarousel;
            });
            tmp25 = tmp20;
          }
        }
      }
    } else {
      const first = tmp7.messageSnapshots[0];
      let message1;
      if (first != null) {
        message1 = first.message;
      }
      tmp12 = message1;
    }
  } else {
    embedId(12035);
  }
}
