// Module ID: 8606
// Function ID: 8607
// Name: transformMessageComponents
// Dependencies: [109, 17, 6119, 8607, 8518, 1257, 2122, 6118, 1113, 8608, 8615, 8616, 8618, 8621, 8622, 5834, 6523, 8623, 8625, 1089, 8384, 5800, 1407, 6126, 8601, 8600, 1382, 1458, 1088, 6667, 6128, 6491, 6144, 8350, 6141, 2]
// Exports: default, getUnfurledMediaItemType

// Module 8606 (transformMessageComponents)
import react_native from "react-native" /* 17 */;
import DurationsDefault from "Durations" /* 1088 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import URLUtilsDefault from "URLUtils" /* 1382 */;
import MediaFormatTesters from "MediaFormatTesters" /* 5800 */;
import CheckpointConstants from "CheckpointConstants" /* 6119 */;
import RowGeneratorUtilsDefault from "RowGeneratorUtils" /* 8601 */;
import InteractionComponentConstants from "InteractionComponentConstants" /* 8607 */;
import RowGeneratorTypes from "RowGeneratorTypes" /* 8622 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import LRUCache from "LRUCache" /* 1458 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let tmp4;
const intl7 = tmp4(1113);
const FlagUtils = tmp4(1407);
const AgeVerificationUtils = tmp4(5834);
const MediaTypes = tmp4(6126);
const sanitizeMediaDimension = tmp4(8600);
const ExplicitMediaUtils = tmp4(8621);
function transformToRowGeneratedComponent(message, accessory) {
  let contentType;
  let embedBackgroundColor;
  let embedBackgroundColor1;
  let filesize;
  let found;
  let getAccessibilityLabelOrCheapFallbackUnsafe;
  let getAccessibilityLabelOrCheapFallbackUnsafe2;
  let guildId;
  let height;
  let interaction;
  let intl;
  let intl4;
  let intl5;
  let isSpoiler;
  let isSpoiler2;
  let items1;
  let mapped2;
  let mapped4;
  let name;
  let num2;
  let obj15;
  let obj21;
  let obj25;
  let obj5;
  let obscureAwaitingScan;
  let obscureAwaitingScan2;
  let obscureDescription;
  let obscureDescription2;
  let shouldAgeVerify;
  let shouldDisableInteractiveComponents;
  let shouldObscureSpoiler;
  let showDescription;
  let spoiler;
  let spoiler2;
  let spoilerDescription;
  let spoilerDescription2;
  let stringResult;
  let tmp28;
  let tmpResult;
  let tmpResult31;
  let tmpResult33;
  let tmpResult34;
  let tmpResult36;
  let tmpResult37;
  let tmpResult44;
  let tmpResult45;
  let tmpResult47;
  let tmpResult53;
  let tmpResult54;
  let tmpResult56;
  let tmpResult57;
  let tmpResult58;
  let tmpResult60;
  let value;
  let width;
  function expensive() {
    if (null != found1) {
      if (0 !== found1.length) {
        const mapped = arr.map(f94897);
        const intl = closure_0(message[8]).intl;
        const formatToPlainString = intl.formatToPlainString;
        const obj = { selections: mapped.join(",") };
        const prop = closure_0(message[8]).t["I/ROH+"];
        return formatToPlainString(prop, obj);
      }
    }
    const obj3 = closure_0(message[7]);
    const placeholder = obj3.getSelectPlaceholder(closure_0);
    const intl2 = closure_0(message[8]).intl;
    return intl2.formatToPlainString(closure_0(message[8]).t["3aednA"], { placeholder });
  }
  _require = message;
  importDefault = accessory;
  message = message.message;
  ({ interaction, guildId, shouldDisableInteractiveComponents, shouldObscureSpoiler } = message);
  const enabledContentHarmTypeFlags = message.enabledContentHarmTypeFlags;
  ({ shouldShowMosaicMediaDescriptions: processColor, shouldAgeVerify } = message);
  const colors = message.colors;
  const type = accessory.type;
  let tmp = _require;
  let tmp2 = message;
  const markdownConfigs = message.markdownConfigs;
  if (require("Server").ComponentType.ACTION_ROW === type) {
    let components = accessory.components;
    let mapped = components.map((item) => {
      const tmp = transformToRowGeneratedComponent(message, item);
      let tmp2 = null;
      if (null != tmp) {
        tmp2 = tmp;
      }
      return tmp2;
    });
    let obj2 = { components: found, errorText: tmpResult.getLayoutComponentErrorText(interaction, message, accessory) };
    found = mapped.filter(tmp(tmp2[5]).isNotNullish);
    let merged = Object.assign(accessory);
    tmpResult = tmp(tmp2[7]);
    return obj2;
  } else if (tmp(tmp2[6]).ComponentType.BUTTON === type) {
    let label;
    if (accessory.style === tmp(tmp2[6]).ButtonStyle.PREMIUM) {
      const intl6 = tmp(tmp2[8]).intl;
      label = intl6.string(tmp(tmp2[8]).t.CHa0vN);
    } else {
      label = accessory.label;
    }
    let obj3 = { state: tmpResult31.getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents), label };
    const merged1 = Object.assign(accessory);
    tmpResult31 = tmp(tmp2[9]);
    return obj3;
  } else if (tmp(tmp2[6]).ComponentType.STRING_SELECT === type) {
    const tmpResult32 = tmp(tmp2[10]);
    const initialStringSelectOptions = tmpResult32.getInitialStringSelectOptions(accessory, message.id);
    const mapped1 = initialStringSelectOptions.map((item) => {
      let closure_0 = item;
      const options = accessory.options;
      return options.findIndex((value) => value.value === closure_0);
    });
    const found1 = mapped1.filter((item) => -1 !== item);
    let obj4 = { state: tmpResult33.getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents), selectedOptions: found1, placeholder: tmpResult34.getSelectPlaceholder(accessory), accessibilityLabel: getAccessibilityLabelOrCheapFallbackUnsafe2(obj5) };
    const merged2 = Object.assign(accessory);
    tmpResult33 = tmp(tmp2[9]);
    _require = accessory;
    const f94897 = (arg0) => found1.options[arg0].label;
    tmpResult34 = tmp(tmp2[7]);
    obj5 = { expensive, cheap: tmpResult36.getSelectPlaceholder(accessory) };
    getAccessibilityLabelOrCheapFallbackUnsafe2 = tmp(tmp2[20]).getAccessibilityLabelOrCheapFallbackUnsafe;
    tmp(tmp2[20]);
    tmpResult36 = tmp(tmp2[7]);
    return obj4;
  } else {
    if (tmp(tmp2[6]).ComponentType.USER_SELECT !== type) {
      if (tmp(tmp2[6]).ComponentType.ROLE_SELECT !== type) {
        if (tmp(tmp2[6]).ComponentType.MENTIONABLE_SELECT !== type) {
          if (tmp(tmp2[6]).ComponentType.CHANNEL_SELECT !== type) {
            if (tmp(tmp2[6]).ComponentType.SECTION === type) {
              let tmp68 = null;
              if (null != accessory.accessory) {
                const tmp70 = transformToRowGeneratedComponent(message, accessory.accessory);
                let tmp71 = null;
                if (null != tmp70) {
                  tmp71 = tmp70;
                }
                tmp68 = tmp71;
              }
              const obj6 = { components: mapped2.filter(tmp(tmp2[5]).isNotNullish), accessory: tmp68, errorText: tmpResult37.getLayoutComponentErrorText(interaction, message, accessory) };
              const merged3 = Object.assign(accessory);
              const components1 = accessory.components;
              mapped2 = components1.map((item) => {
                const tmp = transformToRowGeneratedComponent(message, item);
                let tmp2 = null;
                if (null != tmp) {
                  tmp2 = tmp;
                }
                return tmp2;
              });
              tmpResult37 = tmp(tmp2[7]);
              return obj6;
            } else if (tmp(tmp2[6]).ComponentType.TEXT_DISPLAY === type) {
              const obj7 = { content: value };
              const merged4 = Object.assign(accessory);
              const textDisplayComponent = markdownConfigs.textDisplayComponent;
              const content = accessory.content;
              let _HermesInternal = HermesInternal;
              let str3 = "-";
              let combined = "" + textDisplayComponent.type + "-" + message.id + "-" + content;
              value = importDefaultResult1.get(combined);
              const obj31 = importDefaultResult1;
              if (null == value) {
                const obj8 = {};
                const merged5 = Object.assign(textDisplayComponent.parserState);
                const obj33 = require("MarkupUtils");
                const parseToASTResult = obj33.parseToAST(content, true, obj8);
                let result = obj31.set(combined, parseToASTResult);
                value = parseToASTResult;
              }
              return obj7;
            } else if (tmp(tmp2[6]).ComponentType.THUMBNAIL === type) {
              ({ width, height, contentType } = accessory.media);
              if (null != width) {
                if (width > 0) {
                  if (null != height) {
                    let VISUAL_PLACEHOLDER;
                    if (height > 0) {
                      const tmpResult38 = tmp(tmp2[21]);
                      if (tmpResult38.isImageContentType(contentType)) {
                        VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.IMAGE;
                      } else {
                        const tmpResult39 = tmp(tmp2[21]);
                        if (tmpResult39.isVideoContentType(contentType)) {
                          VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.VIDEO;
                        }
                      }
                    }
                    const getUnfurledMediaItemObscurityProps2 = tmp(tmp2[13]).getUnfurledMediaItemObscurityProps;
                    let str2 = "generic";
                    tmp(tmp2[13]);
                    if (VISUAL_PLACEHOLDER === tmp(tmp2[14]).MediaGalleryItemType.IMAGE) {
                      str2 = "image";
                    }
                    const obj9 = { type: str2, mediaItem: null, isSpoilered: spoiler2, isAuthorBot: message.author.bot, shouldObscureSpoiler, shouldAgeVerify, enabledContentHarmTypeFlags };
                    ({ media: obj27.mediaItem, spoiler: spoiler2 } = accessory);
                    if (spoiler2 == null) {
                      spoiler2 = false;
                    }
                    const unfurledMediaItemObscurityProps2 = getUnfurledMediaItemObscurityProps2(obj9);
                    const isObscured2 = unfurledMediaItemObscurityProps2.isObscured;
                    let isVerifiedTeenResult = isObscured2;
                    ({ isSpoiler: isSpoiler2, spoilerDescription: spoilerDescription2, obscureDescription: obscureDescription2, obscureAwaitingScan: obscureAwaitingScan2 } = unfurledMediaItemObscurityProps2);
                    if (isObscured2) {
                      const tmpResult41 = tmp(tmp2[15]);
                      isVerifiedTeenResult = tmpResult41.isVerifiedTeen();
                    }
                    const obj10 = { media: transformUnfurledMediaItem(accessory.media, message), isSpoiler: isSpoiler2, spoilerDescription: spoilerDescription2, isObscure: isObscured2, isObscureAwaitingScan: obscureAwaitingScan2, obscureDescription: obscureDescription2, verifyAge: isObscured2 && shouldAgeVerify, obscureHideControls: isVerifiedTeenResult, obscureIsOpaque: isObscured2, descriptionHint: intl4.string(tmp(tmp2[8]).t.IPzNKE), accessibilityRole: intl5.string(tmp(tmp2[8]).t.fKyfca) };
                    const merged6 = Object.assign(accessory);
                    intl4 = tmp(tmp2[8]).intl;
                    intl5 = tmp(tmp2[8]).intl;
                    return obj10;
                  }
                }
              }
              VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.VISUAL_PLACEHOLDER;
            } else if (tmp(tmp2[6]).ComponentType.MEDIA_GALLERY === type) {
              const items = accessory.items;
              const mapped3 = items.map((media, index) => {
                let combined;
                let contentType;
                let height;
                let isSpoiler;
                let obscureAwaitingScan;
                let obscureDescription;
                let spoiler;
                let spoilerDescription;
                let stringResult;
                let stringResult1;
                let tmp13;
                let width;
                ({ width, height, contentType } = media.media);
                if (null != width) {
                  if (width > 0) {
                    if (null != height) {
                      let VISUAL_PLACEHOLDER;
                      let tmp17;
                      if (height > 0) {
                        const obj = MediaFormatTesters;
                        if (obj.isImageContentType(contentType)) {
                          VISUAL_PLACEHOLDER = tmp(8622).MediaGalleryItemType.IMAGE;
                        } else {
                          const tmpResult = MediaFormatTesters;
                          if (tmpResult.isVideoContentType(contentType)) {
                            VISUAL_PLACEHOLDER = tmp(8622).MediaGalleryItemType.VIDEO;
                          }
                        }
                      }
                      const getUnfurledMediaItemObscurityProps = ExplicitMediaUtils.getUnfurledMediaItemObscurityProps;
                      let str = "image";
                      ExplicitMediaUtils;
                      if (VISUAL_PLACEHOLDER !== RowGeneratorTypes.MediaGalleryItemType.IMAGE) {
                        let str2 = "generic";
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          str2 = "video";
                        }
                        str = str2;
                      }
                      const obj2 = { type: str, mediaItem: null, isSpoilered: spoiler, isAuthorBot: message.author.bot, shouldObscureSpoiler, enabledContentHarmTypeFlags, shouldAgeVerify };
                      ({ media: obj3.mediaItem, spoiler } = media);
                      if (spoiler == null) {
                        spoiler = false;
                      }
                      const unfurledMediaItemObscurityProps = getUnfurledMediaItemObscurityProps(obj2);
                      const isObscured = unfurledMediaItemObscurityProps.isObscured;
                      let isVerifiedTeenResult = isObscured;
                      ({ isSpoiler, spoilerDescription, obscureDescription, obscureAwaitingScan } = unfurledMediaItemObscurityProps);
                      const tmp10 = shouldAgeVerify;
                      const tmp7 = message;
                      if (isObscured) {
                        const tmp4Result2 = AgeVerificationUtils;
                        isVerifiedTeenResult = tmp4Result2.isVerifiedTeen();
                      }
                      if (VISUAL_PLACEHOLDER !== RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                        const obj4 = { media: transformUnfurledMediaItem(media.media, closure_0), mediaType: VISUAL_PLACEHOLDER, videoPreviewUrl: tmp13, isSpoiler, spoilerDescription, isObscure: isObscured, isObscureAwaitingScan: obscureAwaitingScan, obscureDescription, verifyAge: isObscured && tmp10, obscureHideControls: isVerifiedTeenResult, obscureIsOpaque: isObscured, showDescription: processColor, descriptionHint: stringResult, accessibilityRole: stringResult1, portalId: combined };
                        const merged = Object.assign(media);
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          const intl2 = intl7.intl;
                          stringResult = intl2.string(intl7.t["BEWw/7"]);
                        } else {
                          const intl = intl7.intl;
                          stringResult = intl.string(intl7.t.IPzNKE);
                        }
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          const intl4 = intl7.intl;
                          stringResult1 = intl4.string(intl7.t["/SCpvi"]);
                        } else {
                          const intl3 = intl7.intl;
                          stringResult1 = intl3.string(intl7.t.fKyfca);
                        }
                        combined = null;
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          const _HermesInternal = HermesInternal;
                          combined = "" + tmp7.id + "_MediaGallery(" + accessory.id + ")_" + index;
                        }
                        tmp17 = obj4;
                      } else {
                        const proxyUrl = media.media.proxyUrl;
                        const obj5 = URLUtilsDefault;
                        const str3 = obj5.toURLSafe(proxyUrl);
                        let str1 = null;
                        if (null != str3) {
                          const searchParams = str3.searchParams;
                          const result = searchParams.set("format", "webp");
                          str1 = str3.toString();
                        }
                        tmp17 = null;
                        tmp13 = str1;
                      }
                      return tmp17;
                    }
                  }
                }
                VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER;
              });
              const found2 = mapped3.filter(tmp(tmp2[5]).isNotNullish);
              let tmp42 = null;
              if (0 !== found2.length) {
                const obj11 = { items: found2 };
                const merged7 = Object.assign(accessory);
                tmp42 = obj11;
              }
              return tmp42;
            } else if (tmp(tmp2[6]).ComponentType.FILE === type) {
              const obj12 = { type: "file", mediaItem: null, isSpoilered: spoiler, isAuthorBot: message.author.bot, shouldObscureSpoiler, shouldAgeVerify, enabledContentHarmTypeFlags };
              ({ file: obj20.mediaItem, spoiler } = accessory);
              let getUnfurledMediaItemObscurityProps = tmp(tmp2[13]).getUnfurledMediaItemObscurityProps;
              tmp(tmp2[13]);
              if (spoiler == null) {
                spoiler = false;
              }
              let unfurledMediaItemObscurityProps = getUnfurledMediaItemObscurityProps(obj12);
              let isObscured = unfurledMediaItemObscurityProps.isObscured;
              let isVerifiedTeenResult1 = isObscured;
              ({ isSpoiler, spoilerDescription, obscureDescription, obscureAwaitingScan } = unfurledMediaItemObscurityProps);
              if (isObscured) {
                const tmpResult43 = tmp(tmp2[15]);
                isVerifiedTeenResult1 = tmpResult43.isVerifiedTeen();
              }
              const obj13 = { file: transformUnfurledMediaItem(accessory.file, message), name, size: filesize(num2), isSuspiciousDownload: null != tmpResult44.isSuspiciousDownload(accessory.file.url), isSpoiler, spoilerDescription, isObscure: isObscured, isObscureAwaitingScan: obscureAwaitingScan, obscureDescription, verifyAge: isObscured && shouldAgeVerify, obscureHideControls: isVerifiedTeenResult1, obscureIsOpaque: isObscured };
              const merged8 = Object.assign(accessory);
              name = accessory.name;
              if (name == null) {
                let intl3 = tmp(tmp2[8]).intl;
                name = intl3.string(tmp(tmp2[8]).t.GnuJ5u);
              }
              num2 = accessory.size;
              filesize = require("module_6523").filesize;
              require("module_6523");
              if (num2 == null) {
                num2 = 0;
              }
              tmpResult44 = tmp(tmp2[17]);
              return obj13;
            } else if (tmp(tmp2[6]).ComponentType.SEPARATOR === type) {
              return accessory;
            } else if (tmp(tmp2[6]).ComponentType.CONTENT_INVENTORY_ENTRY === type) {
              ({ type: obj17.type, id: obj17.id } = accessory);
              const obj14 = { type: null, id: null, contentInventoryEntry: tmpResult45.transformToRowGeneratedContentInventoryEntryComponent(obj15) };
              obj15 = { component: accessory, message };
              tmpResult45 = tmp(tmp2[18]);
              return obj14;
            } else if (tmp(tmp2[6]).ComponentType.CONTAINER === type) {
              const obj16 = { components: mapped4.filter(tmp(tmp2[5]).isNotNullish), accentColor: tmp28, isSpoiler: accessory.spoiler && shouldObscureSpoiler, spoilerDescription: stringResult, themedBackgroundColor: embedBackgroundColor };
              const merged9 = Object.assign(accessory);
              const components2 = accessory.components;
              mapped4 = components2.map((item) => {
                const tmp = transformToRowGeneratedComponent(message, item);
                let tmp2 = null;
                if (null != tmp) {
                  tmp2 = tmp;
                }
                return tmp2;
              });
              tmp28 = null;
              if (null != accessory.accentColor) {
                const tmpResult46 = tmp(tmp2[19]);
                tmp28 = processColor(tmpResult46.int2hsl(accessory.accentColor));
              }
              stringResult = null;
              if (accessory.spoiler && shouldObscureSpoiler) {
                let intl2 = tmp(tmp2[8]).intl;
                stringResult = intl2.string(tmp(tmp2[8]).t.C8ci33);
              }
              embedBackgroundColor = colors.embedBackgroundColor;
              if (embedBackgroundColor == null) {
                embedBackgroundColor = null;
              }
              return obj16;
            } else if (tmp(tmp2[6]).ComponentType.CHECKPOINT_CARD === type) {
              let obj22;
              const checkpointData = accessory.checkpointData;
              let tmp10 = shouldObscureSpoiler;
              const tmp11 = enabledContentHarmTypeFlags(accessory, shouldObscureSpoiler);
              const version = checkpointData.version;
              if (shouldAgeVerify.V2025 === version) {
                const obj18 = { checkpointData: tmpResult47.transformCheckpoint2025CardToRowGeneratedComponent(checkpointData, message) };
                const merged10 = Object.assign(tmp11);
                obj22 = obj18;
                tmpResult47 = tmp(tmp2[30]);
              } else {
                if (tmp12.V2026 === version) {
                  let str = "transformCheckpointCardToRowGeneratedComponent";
                  const tmpResult48 = tmp(tmp2[31]);
                  if (tmpResult48.getIsCheckpointCardEnabled("transformCheckpointCardToRowGeneratedComponent")) {
                    const tmpResult49 = tmp(tmp2[32]);
                    const cardColors = tmpResult49.getCardColors(checkpointData.cardColorPalette);
                    const tmpResult50 = tmp(tmp2[33]);
                    const processColorOrThrowResult = tmpResult50.processColorOrThrow(cardColors.primaryBackgroundColor);
                    const tmpResult51 = tmp(tmp2[33]);
                    const processColorOrThrowResult1 = tmpResult51.processColorOrThrow(cardColors.secondaryBackgroundColor);
                    const obj19 = { checkpointData: tmpResult53.transformCheckpoint2026CardToRowGeneratedComponent(obj21) };
                    let tmp17 = obj19;
                    const tmpResult52 = tmp(tmp2[33]);
                    const processColorOrThrowResult2 = tmpResult52.processColorOrThrow(cardColors.tertiaryBackgroundColor);
                    const merged11 = Object.assign(tmp11);
                    obj21 = { checkpointData, message, primaryBackgroundColor: processColorOrThrowResult, secondaryBackgroundColor: processColorOrThrowResult1, tertiaryBackgroundColor: processColorOrThrowResult2 };
                    obj22 = obj19;
                    tmpResult53 = tmp(tmp2[34]);
                  }
                }
                obj22 = { type: tmp(tmp2[6]).ComponentType.UNKNOWN, id: accessory.id };
              }
              return obj22;
            } else if (tmp(tmp2[6]).ComponentType.COLLAPSIBLE === type) {
              const obj23 = {
                themedBackgroundColor: embedBackgroundColor1,
                items: items1.map((components) => {
                              let mapped;
                              const obj = { components: mapped.filter(GlobalUtils.isNotNullish) };
                              const merged = Object.assign(components);
                              components = components.components;
                              mapped = components.map((item) => {
                                const tmp = transformToRowGeneratedComponent(message, item);
                                let tmp2 = null;
                                if (null != tmp) {
                                  tmp2 = tmp;
                                }
                                return tmp2;
                              });
                              return obj;
                            }),
                errorText: tmpResult54.getLayoutComponentErrorText(interaction, message, accessory)
              };
              let tmp4 = obj23;
              const merged12 = Object.assign(accessory);
              embedBackgroundColor1 = colors.embedBackgroundColor;
              if (embedBackgroundColor1 == null) {
                embedBackgroundColor1 = null;
              }
              items1 = accessory.items;
              tmpResult54 = tmp(tmp2[7]);
              return obj23;
            } else if (tmp(tmp2[6]).ComponentType.OVERFLOW_MENU === type) {
              let obj = { type: null, id: null, accessibilityLabel: intl.string(tmp(tmp2[8]).t.asPo8x) };
              ({ type: obj.type, id: obj.id } = accessory);
              intl = tmp(tmp2[8]).intl;
              return obj;
            } else {
              const type2 = accessory.type;
              return null;
            }
          }
        }
      }
    }
    const tmpResult55 = tmp(tmp2[11]);
    const initialSnowflakeSelectOptions = tmpResult55.getInitialSnowflakeSelectOptions(accessory, message.id, guildId);
    const obj24 = { state: tmpResult56.getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents), selectedOptions: tmpResult57.transformSearchableSelectOptions(initialSnowflakeSelectOptions, guildId), placeholder: tmpResult58.getSelectPlaceholder(accessory), accessibilityLabel: getAccessibilityLabelOrCheapFallbackUnsafe(obj25) };
    const merged13 = Object.assign(accessory);
    tmpResult56 = tmp(tmp2[9]);
    tmpResult57 = tmp(tmp2[12]);
    _require = accessory;
    const f94898 = (label) => label.label;
    tmpResult58 = tmp(tmp2[7]);
    obj25 = { expensive, cheap: tmpResult60.getSelectPlaceholder(accessory) };
    getAccessibilityLabelOrCheapFallbackUnsafe = tmp(tmp2[20]).getAccessibilityLabelOrCheapFallbackUnsafe;
    tmp(tmp2[20]);
    tmpResult60 = tmp(tmp2[7]);
    return obj24;
  }
}
function transformUnfurledMediaItem(media, shouldShowMedia) {
  let contentType;
  let height;
  let proxyUrl;
  let tmp4Result;
  let tmp4Result3;
  let tmp4Result4;
  let width;
  let width2;
  ({ width, height, contentType } = media);
  if (null != width) {
    if (width > 0) {
      if (null != height) {
        let VISUAL_PLACEHOLDER;
        if (height > 0) {
          const obj = MediaFormatTesters;
          if (obj.isImageContentType(contentType)) {
            VISUAL_PLACEHOLDER = tmp(8622).MediaGalleryItemType.IMAGE;
          } else {
            const tmpResult = MediaFormatTesters;
            if (tmpResult.isVideoContentType(contentType)) {
              VISUAL_PLACEHOLDER = tmp(8622).MediaGalleryItemType.VIDEO;
            }
          }
        }
        size = { srcIsAnimated: tmp4Result.hasFlag(media.flags, MediaTypes.UnfurledMediaItemFlags.IS_ANIMATED), width: tmp4Result3.sanitizeMediaDimension(size.width), height: tmp4Result4.sanitizeMediaDimension(size.height) };
        const IMAGE = RowGeneratorTypes.MediaGalleryItemType.IMAGE;
        const merged = Object.assign(media);
        tmp4Result = FlagUtils;
        if (!shouldShowMedia.shouldShowMedia) {
          size.height = 0;
          size.width = 0;
        }
        if (VISUAL_PLACEHOLDER === IMAGE) {
          ({ proxyUrl, width: width2 } = size);
          const getImageSrc = RowGeneratorUtilsDefault.getImageSrc;
          if (width2 == null) {
            width2 = 0;
          }
          let num3 = size.height;
          if (num3 == null) {
            num3 = 0;
          }
          size.proxyUrl = getImageSrc(proxyUrl, width2, num3, !shouldShowMedia.shouldAutoPlayGifs, size.srcIsAnimated);
        }
        tmp4Result3 = sanitizeMediaDimension;
        tmp4Result4 = sanitizeMediaDimension;
        return size;
      }
    }
  }
  VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER;
}
let closure_3 = ["checkpointData"];
const processColor = react_native.processColor;
const CheckpointVersions = CheckpointConstants.CheckpointVersions;
let closure_7 = InteractionComponentConstants.TEXT_DISPLAY_COMPONENT_MARKDOWN_RENDER_OPTIONS;
let obj = { max: Infinity, maxAge: 15 * DurationsDefault.Millis.MINUTE, updateAgeOnGet: true };
const importDefaultResult1 = new LRUCache(obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/messages/native/renderer/transformMessageComponents.tsx");

export default function transformMessageComponents(message, arr) {
  let obj2;
  let obj3;
  const obj = { type: "textDisplayComponent", parserState: obj2.getInitialParserStateFromMessage(message.message, closure_7) };
  obj2 = obj3(8518);
  obj3 = { markdownConfigs: { textDisplayComponent: obj } };
  const merged = Object.assign(message);
  const mapped = arr.map((item) => transformToRowGeneratedComponent(obj3, item));
  return mapped.filter(obj3(1257).isNotNullish);
};
export function getUnfurledMediaItemType(arg0) {
  let contentType;
  let height;
  let width;
  ({ width, height, contentType } = arg0);
  if (null != width) {
    if (width > 0) {
      if (null != height) {
        if (height > 0) {
          const obj = MediaFormatTesters;
          if (obj.isImageContentType(contentType)) {
            return RowGeneratorTypes.MediaGalleryItemType.IMAGE;
          } else {
            const tmpResult = MediaFormatTesters;
            if (tmpResult.isVideoContentType(contentType)) {
              return RowGeneratorTypes.MediaGalleryItemType.VIDEO;
            }
          }
        }
      }
    }
  }
  return RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER;
}
