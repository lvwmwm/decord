// Module ID: 12963
// Function ID: 12964
// Name: MessagesUtils
// Dependencies: [1071, 11567, 6067, 5863, 5865, 5852, 2]

// Module 12963 (MessagesUtils)
import MediaPostEmbedUtils from "MediaPostEmbedUtils" /* 5852 */;
import CodedLink from "CodedLink" /* 5863 */;
import ExperimentEmbedUtils from "ExperimentEmbedUtils" /* 5865 */;
import GuildTemplatesConstants from "GuildTemplatesConstants" /* 6067 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let invites;

let c2;
let c3;
({ InviteStates: c2, MessageEmbedTypes: c3 } = Constants);
let closure_4 = GameOrganizationInviteConstants.GameOrganizationInviteStates;
const GuildTemplateStates = GuildTemplatesConstants.GuildTemplateStates;
let obj = {
  messageAuthorActivitiesChanged(activity, props, merged) {
    return props.messageAuthorActivities !== merged.messageAuthorActivities && null != activity.activity && props.messageAuthorActivities[activity.author.id] !== merged.messageAuthorActivities[activity.author.id];
  },
  codedLinksChanged(getContentMessage, props, merged) {
    const f104566 = (item) => {
      let code;
      let type;
      ({ type, code } = item);
      if (CodedLink.CodedLinkType.BUILD_OVERRIDE !== type) {
        if (CodedLink.CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
          if (CodedLink.CodedLinkType.EXPERIMENT === type) {
            const tmpResult = ExperimentEmbedUtils;
            const experimentFromEmbedURL = tmpResult.getExperimentFromEmbedURL(code);
            let tmp70 = null != experimentFromEmbedURL;
            if (tmp70) {
              const legacyExperiments = props.experimentEmbeds.legacyExperiments;
              let tmp72;
              if (legacyExperiments != null) {
                tmp72 = legacyExperiments[experimentFromEmbedURL];
              }
              const legacyExperiments2 = merged.experimentEmbeds.legacyExperiments;
              let tmp74;
              if (legacyExperiments2 != null) {
                tmp74 = legacyExperiments2[experimentFromEmbedURL];
              }
              let tmp75 = tmp72 !== tmp74;
              if (!tmp75) {
                const legacyOverridesInfo = tmp71.experimentEmbeds.legacyOverridesInfo;
                let tmp76;
                if (legacyOverridesInfo != null) {
                  tmp76 = legacyOverridesInfo[experimentFromEmbedURL];
                }
                const legacyOverridesInfo2 = tmp73.experimentEmbeds.legacyOverridesInfo;
                let tmp77;
                if (legacyOverridesInfo2 != null) {
                  tmp77 = legacyOverridesInfo2[experimentFromEmbedURL];
                }
                tmp75 = tmp76 !== tmp77;
              }
              if (!tmp75) {
                const apexExperiments = tmp71.experimentEmbeds.apexExperiments;
                let tmp78;
                if (apexExperiments != null) {
                  tmp78 = apexExperiments[experimentFromEmbedURL];
                }
                const apexExperiments2 = tmp73.experimentEmbeds.apexExperiments;
                let tmp79;
                if (apexExperiments2 != null) {
                  tmp79 = apexExperiments2[experimentFromEmbedURL];
                }
                tmp75 = tmp78 !== tmp79;
              }
              if (!tmp75) {
                const apexOverridesInfo = tmp71.experimentEmbeds.apexOverridesInfo;
                let tmp80;
                if (apexOverridesInfo != null) {
                  tmp80 = apexOverridesInfo[experimentFromEmbedURL];
                }
                const apexOverridesInfo2 = tmp73.experimentEmbeds.apexOverridesInfo;
                let tmp81;
                if (apexOverridesInfo2 != null) {
                  tmp81 = apexOverridesInfo2[experimentFromEmbedURL];
                }
                tmp75 = tmp80 !== tmp81;
              }
              tmp70 = tmp75;
            }
            return tmp70;
          } else if (CodedLink.CodedLinkType.INVITE === type) {
            const invites3 = props.invites;
            const value = invites3.get(code);
            const invites4 = merged.invites;
            const value9 = invites4.get(code);
            let state;
            const applicationAssetFetchingIds = props.applicationAssetFetchingIds;
            const applicationAssetFetchingIds2 = merged.applicationAssetFetchingIds;
            if (value != null) {
              state = value.state;
            }
            let state1;
            if (value9 != null) {
              state1 = value9.state;
            }
            let tmp65 = state !== state1;
            if (tmp65) {
              let state2;
              if (value9 != null) {
                state2 = value9.state;
              }
              tmp65 = state2 !== constants.RESOLVING;
            }
            if (!tmp65) {
              tmp65 = applicationAssetFetchingIds !== applicationAssetFetchingIds2;
            }
            return tmp65;
          } else if (CodedLink.CodedLinkType.TEMPLATE === type) {
            const guildTemplates = props.guildTemplates;
            const value10 = guildTemplates.get(code);
            const guildTemplates2 = merged.guildTemplates;
            const value11 = guildTemplates2.get(code);
            let state3;
            if (value10 != null) {
              state3 = value10.state;
            }
            let state4;
            if (value11 != null) {
              state4 = value11.state;
            }
            let tmp55 = state3 !== state4;
            if (tmp55) {
              let state5;
              if (value11 != null) {
                state5 = value11.state;
              }
              tmp55 = state5 !== GuildTemplateStates.RESOLVING;
            }
            return tmp55;
          } else {
            if (CodedLink.CodedLinkType.EVENT !== type) {
              if (CodedLink.CodedLinkType.CHANNEL_LINK !== type) {
                if (CodedLink.CodedLinkType.APP_DIRECTORY_PROFILE === type) {
                  const invalidAppDirectoryEmbedApplicationIds = props.invalidAppDirectoryEmbedApplicationIds;
                  const invalidAppDirectoryEmbedApplicationIds2 = merged.invalidAppDirectoryEmbedApplicationIds;
                  const tmp41 = props.appDirectoryEmbedApplications[code];
                  const tmp43 = merged.appDirectoryEmbedApplications[code];
                  const hasItem = invalidAppDirectoryEmbedApplicationIds.has(code);
                  let tmp47 = tmp41 !== tmp43;
                  const tmp45 = props.appDirectoryEmbedApplicationFetchStates[code];
                  const tmp46 = merged.appDirectoryEmbedApplicationFetchStates[code];
                  if (!tmp47) {
                    tmp47 = hasItem !== invalidAppDirectoryEmbedApplicationIds2.has(code);
                  }
                  if (!tmp47) {
                    tmp47 = tmp45 !== tmp46;
                  }
                  return tmp47;
                } else if (CodedLink.CodedLinkType.ACTIVITY_BOOKMARK === type) {
                  return props.activityParticipants !== merged.activityParticipants || props.invalidApplicationIds !== merged.invalidApplicationIds || props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds;
                } else if (CodedLink.CodedLinkType.EMBEDDED_ACTIVITY_INVITE === type) {
                  invites = props.invites;
                  const value12 = invites.get(code);
                  const invites2 = merged.invites;
                  const value13 = invites2.get(code);
                  let tmp30 = props.activityParticipants !== merged.activityParticipants || tmp26.invalidApplicationIds !== tmp28.invalidApplicationIds || tmp26.applicationAssetFetchingIds !== tmp28.applicationAssetFetchingIds;
                  if (!tmp30) {
                    let state6;
                    if (value12 != null) {
                      state6 = value12.state;
                    }
                    let state7;
                    if (value13 != null) {
                      state7 = value13.state;
                    }
                    let tmp34 = state6 !== state7;
                    if (tmp34) {
                      let state8;
                      if (value13 != null) {
                        state8 = value13.state;
                      }
                      tmp34 = state8 !== constants.RESOLVING;
                    }
                    tmp30 = tmp34;
                  }
                  return tmp30;
                } else {
                  if (CodedLink.CodedLinkType.GUILD_PRODUCT !== type) {
                    if (CodedLink.CodedLinkType.SERVER_SHOP !== type) {
                      if (CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                        if (CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                          if (CodedLink.CodedLinkType.QUESTS_EMBED === type) {
                            return props.quests !== merged.quests || props.isFetchingCurrentQuests !== tmp24.isFetchingCurrentQuests;
                          } else {
                            if (CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                              if (CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                                if (CodedLink.CodedLinkType.APP_OAUTH2_LINK === type) {
                                  return props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds || props.invalidApplicationIds !== tmp22.invalidApplicationIds;
                                } else {
                                  if (CodedLink.CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                    if (CodedLink.CodedLinkType.GAME_PROFILE !== type) {
                                      if (CodedLink.CodedLinkType.GAME_SERVER_SHARE !== type) {
                                        if (CodedLink.CodedLinkType.USER_WISHLIST !== type) {
                                          if (CodedLink.CodedLinkType.USER_PROFILE === type) {
                                            const userProfileEmbedUsers = props.userProfileEmbedUsers;
                                            const userProfileEmbedUsers2 = merged.userProfileEmbedUsers;
                                            const value14 = userProfileEmbedUsers.get(code);
                                            return value14 !== userProfileEmbedUsers2.get(code);
                                          } else if (CodedLink.CodedLinkType.CONJURE_PROJECT === type) {
                                            return props.conjureProjectLinkEmbeds[code] !== merged.conjureProjectLinkEmbeds[code];
                                          } else if (CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE === type) {
                                            const gameOrganizationInvites = merged.gameOrganizationInvites;
                                            const value15 = gameOrganizationInvites.get(code);
                                            const gameOrganizationInvites2 = props.gameOrganizationInvites;
                                            let tmp7 = gameOrganizationInvites2.get(code) !== value15;
                                            if (!tmp7) {
                                              const pendingGameOrganizationJoinFlowCodes = tmp6.pendingGameOrganizationJoinFlowCodes;
                                              const pendingGameOrganizationJoinFlowCodes2 = tmp4.pendingGameOrganizationJoinFlowCodes;
                                              const hasItem1 = pendingGameOrganizationJoinFlowCodes.has(code);
                                              let tmp9 = hasItem1 !== pendingGameOrganizationJoinFlowCodes2.has(code);
                                              if (!tmp9) {
                                                let state9;
                                                if (value15 != null) {
                                                  state9 = value15.state;
                                                }
                                                let tmp13 = state9 === constants.RESOLVED;
                                                if (tmp13) {
                                                  const joinedGameOrganizationGuildIds = tmp6.joinedGameOrganizationGuildIds;
                                                  const joinedGameOrganizationGuildIds2 = tmp4.joinedGameOrganizationGuildIds;
                                                  const hasItem2 = joinedGameOrganizationGuildIds.includes(value15.guildId);
                                                  let tmp15 = hasItem2 !== joinedGameOrganizationGuildIds2.includes(value15.guildId);
                                                  if (!tmp15) {
                                                    const gameOrganizationGames = tmp6.gameOrganizationGames;
                                                    const gameOrganizationGames2 = tmp4.gameOrganizationGames;
                                                    const value16 = gameOrganizationGames.get(value15.application.id);
                                                    tmp15 = value16 !== gameOrganizationGames2.get(value15.application.id);
                                                  }
                                                  tmp13 = tmp15;
                                                }
                                                tmp9 = tmp13;
                                              }
                                              tmp7 = tmp9;
                                            }
                                            return tmp7;
                                          } else {
                                            const _Error = Error;
                                            const _HermesInternal = HermesInternal;
                                            throw Error("Unknown coded link type: " + type);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  return false;
                                }
                              }
                            }
                            return false;
                          }
                        }
                      }
                    }
                  }
                  return false;
                }
              }
            }
            return false;
          }
        }
      }
      let state10;
      if (props.buildOverrides[code] != null) {
        state10 = tmp82.state;
      }
      let state11;
      if (merged.buildOverrides[code] != null) {
        state11 = tmp83.state;
      }
      return state10 !== state11;
    };
    const codedLinks = getContentMessage.getContentMessage().codedLinks;
    let tmp = 0 !== codedLinks.length;
    if (tmp) {
      tmp = (props.invites !== merged.invites || props.appDirectoryEmbedApplications !== merged.appDirectoryEmbedApplications || props.invalidAppDirectoryEmbedApplicationIds !== merged.invalidAppDirectoryEmbedApplicationIds || props.invalidApplicationIds !== merged.invalidApplicationIds || props.appDirectoryEmbedApplicationFetchStates !== merged.appDirectoryEmbedApplicationFetchStates || props.guildTemplates !== merged.guildTemplates || props.gameOrganizationInvites !== merged.gameOrganizationInvites || props.gameOrganizationGames !== merged.gameOrganizationGames || props.joinedGameOrganizationGuildIds !== merged.joinedGameOrganizationGuildIds || props.pendingGameOrganizationJoinFlowCodes !== merged.pendingGameOrganizationJoinFlowCodes || props.userProfileEmbedUsers !== merged.userProfileEmbedUsers || props.buildOverrides !== merged.buildOverrides || props.activityParticipants !== merged.activityParticipants || props.quests !== merged.quests || props.isFetchingCurrentQuests !== merged.isFetchingCurrentQuests || props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds || props.experimentEmbeds !== merged.experimentEmbeds || props.conjureProjectLinkEmbeds !== merged.conjureProjectLinkEmbeds) && codedLinks.some(f104566);
      const tmp2 = (props.invites !== merged.invites || props.appDirectoryEmbedApplications !== merged.appDirectoryEmbedApplications || props.invalidAppDirectoryEmbedApplicationIds !== merged.invalidAppDirectoryEmbedApplicationIds || props.invalidApplicationIds !== merged.invalidApplicationIds || props.appDirectoryEmbedApplicationFetchStates !== merged.appDirectoryEmbedApplicationFetchStates || props.guildTemplates !== merged.guildTemplates || props.gameOrganizationInvites !== merged.gameOrganizationInvites || props.gameOrganizationGames !== merged.gameOrganizationGames || props.joinedGameOrganizationGuildIds !== merged.joinedGameOrganizationGuildIds || props.pendingGameOrganizationJoinFlowCodes !== merged.pendingGameOrganizationJoinFlowCodes || props.userProfileEmbedUsers !== merged.userProfileEmbedUsers || props.buildOverrides !== merged.buildOverrides || props.activityParticipants !== merged.activityParticipants || props.quests !== merged.quests || props.isFetchingCurrentQuests !== merged.isFetchingCurrentQuests || props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds || props.experimentEmbeds !== merged.experimentEmbeds || props.conjureProjectLinkEmbeds !== merged.conjureProjectLinkEmbeds) && codedLinks.some(f104566);
    }
    return tmp;
  },
  giftCodesChanged(giftCodes, props, merged) {
    let someResult = 0 !== giftCodes.giftCodes.length;
    if (someResult) {
      giftCodes = giftCodes.giftCodes;
      someResult = giftCodes.some((item) => {
        const resolvedGiftCodes = props.resolvedGiftCodes;
        const resolvedGiftCodes2 = merged.resolvedGiftCodes;
        const hasItem = resolvedGiftCodes.includes(item);
        const resolvingGiftCodes = props.resolvingGiftCodes;
        const hasItem1 = resolvedGiftCodes2.includes(item);
        const resolvingGiftCodes2 = merged.resolvingGiftCodes;
        const hasItem2 = resolvingGiftCodes.includes(item);
        const acceptingGiftCodes = props.acceptingGiftCodes;
        const hasItem3 = resolvingGiftCodes2.includes(item);
        const acceptingGiftCodes2 = merged.acceptingGiftCodes;
        const hasItem4 = acceptingGiftCodes.includes(item);
        return true;
      });
    }
    return someResult;
  },
  mediaPostPreviewEmbedsChanged(embeds, props, merged) {
    embeds = embeds.embeds;
    const found = embeds.filter((type) => type.type === constants.POST_PREVIEW);
    const tmp = 0 !== found.length && found.some((url) => {
      const obj = MediaPostEmbedUtils;
      const mediaPostEmbedChannelId = obj.getMediaPostEmbedChannelId(url.url);
      return null != mediaPostEmbedChannelId && props.mediaPostPreviewEmbeds[mediaPostEmbedChannelId] !== merged.mediaPostPreviewEmbeds[mediaPostEmbedChannelId];
    });
    return tmp;
  }
};
const result = size.fileFinishedImporting("utils/native/MessagesUtils.tsx");

export default obj;
