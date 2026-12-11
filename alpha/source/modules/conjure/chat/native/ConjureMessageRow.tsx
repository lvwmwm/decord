// Module ID: 19268
// Function ID: 19269
// Name: ConjureMessageRow
// Dependencies: [19, 17, 1389, 21, 5242, 19262, 19269, 19270, 575, 19222, 7807, 19239, 19199, 19271, 19101, 504, 19279, 19280, 19281, 19274, 19217, 19155, 19036, 19272, 5762, 1113, 19278, 19282, 19283, 19284, 19285, 19295, 4381, 19302, 19304, 19305, 19163, 19306, 19355, 19090, 19356, 19221, 19358, 19390, 19401, 19290, 19403, 19404, 19405, 19406, 19408, 19231, 19414, 2]

// Module 19268 (ConjureMessageRow)
import nativeDefault from "native" /* 575 */;
import conjureChatTurns from "conjureChatTurns" /* 7807 */;
import ConjureVersionRestoreConfirm from "ConjureVersionRestoreConfirm" /* 19155 */;
import ConjureNativeMarkdown from "ConjureNativeMarkdown" /* 19163 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 19199 */;
import conjureQueuedMessage from "conjureQueuedMessage" /* 19217 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19222 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19231 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19239 */;
import ConjureNativeStatusLine from "ConjureNativeStatusLine" /* 19262 */;
import conjureNativeChatLayout from "conjureNativeChatLayout" /* 19269 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19270 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19274 */;
import ConjureChatRestore from "ConjureChatRestore" /* 19279 */;
import ConjureActivityBox from "ConjureActivityBox" /* 19306 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const ConjureActivityBoxDefault = ConjureActivityBox;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect;
let rect1;
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
let Fragment = Fragment_mod;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, rowGroupStart: obj3, avatar: rect, spoken: obj4, avatarSpoken: rect1, avatarSpokenReplying: obj5, header: obj6, activityBox: obj7 };
obj2 = { position: "relative", paddingLeft: ConjureNativeStatusLine.MESSAGE_CONTENT_INSET, paddingRight: ConjureNativeStatusLine.MESSAGE_EDGE_INSET, paddingVertical: conjureNativeChatLayout.ROW_PAD, gap: conjureNativeChatLayout.BLOCK_GAP };
createStyles = createStyles.createStyles;
obj3 = { marginTop: conjureNativeChatLayout.GROUP_GAP };
rect = { position: "absolute", left: ConjureNativeStatusLine.MESSAGE_EDGE_INSET, top: conjureNativeChatLayout.ROW_PAD };
obj4 = { position: "relative", gap: conjureNativeChatLayout.BLOCK_GAP };
rect1 = { left: ConjureNativeStatusLine.MESSAGE_EDGE_INSET - ConjureNativeStatusLine.MESSAGE_CONTENT_INSET, top: 0 };
obj5 = { top: ConjureRepliedMessage.REPLY_PREVIEW_HEIGHT + conjureNativeChatLayout.BLOCK_GAP };
obj6 = { marginBottom: -nativeDefault.space.PX_4 };
obj7 = { marginLeft: -conjureNativeChatLayout.RAIL_INDENT };
let closure_10 = createStyles(obj);
const memoResult = react.memo(function ConjureMessageRow(projectId) {
  let StopIcon;
  let Text2;
  let appBuildRequestDismissed;
  let c23;
  let canSend;
  let checklistExpanded;
  let checklistSuperseded;
  let clarificationDismissed;
  let clarificationLive;
  let closure_9;
  let first;
  let fn;
  let fn2;
  let fn3;
  let intl;
  let intl2;
  let isNewest;
  let items12;
  let items13;
  let items17;
  let obj14;
  let obj16;
  let obj18;
  let obj19;
  let obj20;
  let obj27;
  let obj31;
  let obj37;
  let obj5;
  let obj7;
  let onAnswerClarification;
  let onApprovePlan;
  let onCardInputFocusChange;
  let onPickIdea;
  let onRestoreVersion;
  let onToggleChecklist;
  let planExpanded;
  let planVersion;
  let result;
  let secretRequestStatus;
  let showsClosingMessage;
  let tmp12Result17;
  let tmp12Result18;
  let tmp19Result;
  let tmp2;
  let tmp57;
  projectId = projectId.projectId;
  const message = projectId.message;
  const groupStart = projectId.groupStart;
  ({ isNewest, checklistSuperseded } = projectId);
  ({ secretRequestStatus, onToggleChecklist } = projectId);
  const planSuperseded = projectId.planSuperseded;
  const onTogglePlan = projectId.onTogglePlan;
  const replied = projectId.replied;
  const onJumpToReplied = projectId.onJumpToReplied;
  ({ onDismissClarification: closure_9, onCardInputFocusChange, canSend, onDismissAppBuildRequest: closure_10, onRestoreVersion } = projectId);
  let memo;
  let memo1;
  let trimmed;
  let user_id;
  let stateFromStores;
  let memo5;
  let closure_19;
  let restoreProposal;
  let clarification;
  let appBuildRequest;
  c23 = undefined;
  let c24;
  let index;
  let closure_26;
  let open;
  ({ first, checklistExpanded, planVersion, planExpanded, onApprovePlan, onPickIdea, onAnswerClarification, clarificationLive, clarificationDismissed, appBuildRequestDismissed } = projectId);
  let tmp = closure_10();
  const spoken = tmp;
  if (isNewest) {
    tmp2 = onCardInputFocusChange;
  }
  let obj = checklistSuperseded;
  const items = [message];
  memo = checklistSuperseded.useMemo(() => {
    let obj2;
    const obj = { turnActive: !obj2.turnSettled(message) };
    const buildTimelineTree = ConjureTimelineTree.buildTimelineTree;
    const steps = message.steps;
    ConjureTimelineTree;
    obj2 = conjureChatTurns;
    return buildTimelineTree(steps, obj);
  }, items);
  const items1 = [message];
  memo1 = checklistSuperseded.useMemo(() => {
    let obj2;
    const obj = { turnActive: !obj2.turnSettled(message) };
    const turnSegments = ConjureTimelineTree.turnSegments;
    const steps = message.steps;
    ConjureTimelineTree;
    obj2 = conjureChatTurns;
    return turnSegments(steps, obj);
  }, items1);
  const items2 = [message];
  const memo2 = checklistSuperseded.useMemo(() => {
    const obj = ConjureTimelineTree;
    return obj.latestTodos(message.steps);
  }, items2);
  const items3 = [memo];
  const items4 = [onToggleChecklist, message.render_id, checklistSuperseded];
  const memo3 = checklistSuperseded.useMemo(() => {
    const obj = ConjureTodoAgents;
    return obj.runningTodoAgents(memo.tasks);
  }, items3);
  const items5 = [onTogglePlan, message.render_id, planSuperseded];
  const callback = checklistSuperseded.useCallback(() => onToggleChecklist(message.render_id, checklistSuperseded), items4);
  const items6 = [onJumpToReplied, replied];
  const callback1 = checklistSuperseded.useCallback(() => onTogglePlan(message.render_id, planSuperseded), items5);
  const items7 = [message.content];
  const callback2 = checklistSuperseded.useCallback(() => {
    if (null != replied) {
      if (onJumpToReplied != null) {
        tmp2(tmp.id);
      }
    }
  }, items6);
  const memo4 = checklistSuperseded.useMemo(() => {
    const obj = ConjureDesignFeedback;
    return obj.parseConjureDesignRemark(message.content);
  }, items7);
  let body;
  if (memo4 != null) {
    body = memo4.body;
  }
  if (body == null) {
    body = message.content;
  }
  trimmed = body.trim();
  const tmp13 = groupStart;
  let obj2 = projectId(groupStart[13]);
  const conjureMentionNames = obj2.useConjureMentionNames(trimmed);
  if ("user" === message.role) {
    const tmp12Result = projectId(tmp13[14]);
    result = tmp12Result.withoutInlineFileMentions(message.attachments, message.content);
  } else {
    result = message.attachments;
  }
  let tmp15 = null;
  if (null != result) {
    tmp15 = null;
    if (result.length > 0) {
      tmp15 = result;
    }
  }
  const items8 = [tmp.row, groupStart && !first && tmp.rowGroupStart];
  user_id = undefined;
  if ("user" === message.role) {
    user_id = message.user_id;
  }
  const items9 = [onTogglePlan];
  const tmp12Result10 = projectId(tmp13[15]);
  stateFromStores = tmp12Result10.useStateFromStores(items9, () => {
    const currentUser = onTogglePlan.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items10 = [message, onRestoreVersion];
  memo5 = obj.useMemo(() => {
    let turnRestoreEntryResult = null;
    if (null != onRestoreVersion) {
      const obj = ConjureChatRestore;
      turnRestoreEntryResult = obj.turnRestoreEntry(message);
    }
    return turnRestoreEntryResult;
  }, items10);
  const tmp19 = message;
  let tmp20 = message(tmp13[17])(projectId, message);
  closure_19 = tmp20;
  const items11 = [trimmed, user_id, projectId, message, stateFromStores, memo5, onRestoreVersion, tmp20];
  const tmp21 = message(tmp13[18])(projectId);
  const callback3 = obj.useCallback(() => {
    let fn;
    let fn2;
    let obj2;
    let obj = { content: trimmed, userId: user_id, onQueuedAction: obj2.queuedMessageActionHandler(projectId, message, stateFromStores), onRestoreVersion: fn, onViewTrace: fn2 };
    const showConjureMessageActions = ConjureMessageActionSheet.showConjureMessageActions;
    ConjureMessageActionSheet;
    obj2 = conjureQueuedMessage;
    fn = undefined;
    if (null != memo5) {
      if (null != onRestoreVersion) {
        fn = () => {
          const obj = projectId(groupStart[21]);
          const obj2 = {
            onConfirm() {
              return closure_1_11(closure_1_18);
            }
          };
          return obj.confirmRestoreVersion(obj2);
        };
      }
    }
    fn2 = undefined;
    if (null != closure_19) {
      fn2 = () => {
        const obj = projectId(groupStart[22]);
        return obj.requestConjureTrace(closure_1_0, closure_1_19);
      };
    }
    return showConjureMessageActions(obj);
  }, items11);
  if ("" === trimmed) {
    if (null == user_id) {
      if ("user" === message.role) {
        let tmp94Result;
        if ("" === trimmed) {
          let tmp94Result2;
          if (null == memo4) {
            tmp94Result2 = null;
          }
          return tmp94Result2;
        }
        let obj3 = { style: items8, onLongPress: tmp24, accessible: false, children: items12 };
        let tmp96 = null;
        const tmp95 = onToggleChecklist;
        if (groupStart) {
          let obj4 = { style: tmp.avatar, children: replied(tmp12(tmp13[23]).ConjureUserAvatar, obj5) };
          obj5 = { userId: message.user_id };
          tmp96 = replied(planSuperseded, obj4);
        }
        items12 = [tmp96, , , , ];
        let tmp99 = null;
        if (groupStart) {
          const obj6 = { style: tmp.header, children: replied(projectId(tmp13[23]).ConjureUserHeader, obj7) };
          obj7 = { userId: null, at: null };
          ({ user_id: obj54.userId, created_at: obj54.at } = message);
          tmp99 = replied(planSuperseded, obj6);
        }
        items12[1] = tmp99;
        if ("" !== trimmed) {
          let combined;
          const Text3 = tmp12(tmp13[24]).Text;
          if (!groupStart) {
            const intl3 = tmp12(tmp13[25]).intl;
            const _HermesInternal = HermesInternal;
            combined = "" + intl3.string(tmp12(tmp13[25]).t.KD6OJJ) + ": " + conjureMentionNames;
          }
          let tmp105 = null;
          const obj8 = { variant: "body-md/normal", color: "text-default", accessibilityLabel: combined, children: items13 };
          if (null != memo4) {
            const obj9 = { label: memo4.label, variant: "body-md/medium" };
            tmp105 = replied(tmp19(tmp13[26]), obj9);
          }
          items13 = [tmp105, , ];
          let str5 = null;
          if (null != memo4) {
            str5 = null;
            if ("" !== trimmed) {
              str5 = " ";
            }
          }
          items13[1] = str5;
          const obj10 = { text: trimmed, variant: "body-md/normal" };
          items13[2] = replied(tmp19(tmp13[27]), obj10);
          tmp94Result = tmp94(Text3, obj8);
        } else {
          tmp94Result = null;
        }
        items12[2] = tmp94Result;
        let tmp108 = null;
        if (null != tmp15) {
          const obj11 = { projectId, attachments: tmp15 };
          tmp108 = replied(tmp19(tmp13[28]), obj11);
        }
        items12[3] = tmp108;
        let tmp110 = null;
        if (null != message.agentReaction) {
          const obj12 = { reaction: message.agentReaction };
          tmp110 = replied(tmp19(tmp13[29]), obj12);
        }
        items12[4] = tmp110;
        tmp94Result2 = tmp94(tmp95, obj3);
      } else {
        if ("project_event" === message.kind) {
          if (null != message.projectEvent) {
            const obj13 = { style: items8, children: replied(tmp19(tmp13[30]), obj14) };
            obj14 = { projectId, askId: null, event: null, onInputFocusChange: tmp2 };
            ({ id: obj49.askId, projectEvent: obj49.event } = message);
            return replied(planSuperseded, obj13);
          }
        }
        if ("publish_notice" === message.kind) {
          if (null != message.publishNotice) {
            const obj15 = { style: items8, children: replied(tmp19(tmp13[31]), obj16) };
            obj16 = { projectId, notice: message.publishNotice };
            return replied(planSuperseded, obj15);
          }
        }
        if (true === message.interrupted) {
          const obj17 = { style: items8, children: replied(planSuperseded, obj18) };
          obj18 = { style: tmp.activityBox, children: replied(tmp19Result, obj19) };
          obj19 = { line: intl2.string(tmp19(tmp13[32]).oOmBdX), live: false, settled: true, inGutter: true, glyph: replied(StopIcon, obj20) };
          tmp19Result = tmp19(tmp13[5]);
          intl2 = tmp12(tmp13[25]).intl;
          obj20 = { size: "refresh_sm", color: tmp19(tmp13[8]).colors.TEXT_MUTED };
          StopIcon = tmp12(tmp13[33]).StopIcon;
          return replied(planSuperseded, obj17);
        } else {
          let provisionalTodo;
          let tmp58Result21;
          let proposal;
          if ("proposal" === message.kind) {
            proposal = message.proposal;
          }
          const tmp12Result11 = projectId(tmp13[10]);
          const turnSettledResult = tmp12Result11.turnSettled(message);
          let ideas = null;
          if (turnSettledResult) {
            ideas = null;
            if (null != message.ideas) {
              ideas = null;
              if (message.ideas.length > 0) {
                ideas = message.ideas;
              }
            }
          }
          let tmp28 = null;
          if (turnSettledResult) {
            let publishCta = message.publishCta;
            if (publishCta == null) {
              publishCta = null;
            }
            tmp28 = publishCta;
          }
          let tmp30 = null;
          if (turnSettledResult) {
            let secretRequest = message.secretRequest;
            if (secretRequest == null) {
              secretRequest = null;
            }
            tmp30 = secretRequest;
          }
          if ("open" === secretRequestStatus) {
            const tmp12Result12 = projectId(tmp13[34]);
            tmp12Result12.activeAwaitingUser(message, isNewest);
          }
          let tmp34 = null;
          if (turnSettledResult) {
            tmp34 = null;
            if (tmp21) {
              let settingsRequest = message.settingsRequest;
              if (settingsRequest == null) {
                settingsRequest = null;
              }
              tmp34 = settingsRequest;
            }
          }
          restoreProposal = message.restoreProposal;
          if (restoreProposal == null) {
            restoreProposal = null;
          }
          let prop = message.publishScheduleProposal;
          if (prop == null) {
            prop = null;
          }
          let tmp38 = null;
          if (turnSettledResult) {
            let serverChange = message.serverChange;
            if (serverChange == null) {
              serverChange = null;
            }
            tmp38 = serverChange;
          }
          let tmp40 = null;
          if (turnSettledResult) {
            let discordAccessRequest = message.discordAccessRequest;
            if (discordAccessRequest == null) {
              discordAccessRequest = null;
            }
            tmp40 = discordAccessRequest;
          }
          clarification = null;
          if (clarificationLive) {
            clarification = null;
            if (!clarificationDismissed) {
              clarification = null;
              if (null != message.clarification) {
                clarification = message.clarification;
              }
            }
          }
          let tmp43 = null;
          if (isNewest) {
            tmp43 = null;
            if (turnSettledResult) {
              tmp43 = null;
              if (!appBuildRequestDismissed) {
                appBuildRequest = message.appBuildRequest;
                if (appBuildRequest == null) {
                  appBuildRequest = null;
                }
                tmp43 = appBuildRequest;
              }
            }
          }
          appBuildRequest = tmp43;
          let items18 = memo2;
          if (memo2 == null) {
            let todos = null;
            if (null != message.todos) {
              todos = null;
              if (message.todos.length > 0) {
                todos = message.todos;
              }
            }
            items18 = todos;
          }
          if (null == items18) {
            if (null != message.provisionalTodo) {
              if ("" !== message.provisionalTodo) {
                provisionalTodo = message.provisionalTodo;
              }
            }
          }
          const obj21 = { steps: message.steps, content: trimmed, hasProposal: null != proposal, hasLiveClarification: null != clarification, hasAttachments: null != tmp15 };
          const tmp12Result13 = projectId(tmp13[35]);
          const turnPresentation = tmp12Result13.resolveTurnPresentation(obj21);
          ({ showsClosingMessage, replyKey: c23 } = turnPresentation);
          let tmp47 = memo.steps.length > 0;
          const closingContent = turnPresentation.closingContent;
          if (!tmp47) {
            tmp47 = memo.tasks.length > 0;
          }
          if (!tmp47) {
            if (0 === turnPresentation.streamed.length) {
              if ("" === trimmed) {
                if (null == proposal) {
                  if (null == ideas) {
                    if (null == items18) {
                      if (null == provisionalTodo) {
                        if (null == tmp30) {
                          if (null == tmp34) {
                            if (null == tmp15) {
                              if (null == clarification) {
                                if (null == restoreProposal) {
                                  if (null == prop) {
                                    if (null == tmp38) {
                                      if (null == tmp40) {
                                        if (null == tmp43) {
                                          if (null == tmp28) {
                                            return null;
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          const tmp12Result14 = projectId(tmp13[35]);
          const turnLeadsWithStretchResult = tmp12Result14.turnLeadsWithStretch(tmp47, turnPresentation);
          c24 = turnLeadsWithStretchResult;
          const found = memo1.filter((hasWork) => hasWork.hasWork);
          const atResult = found.at(-1);
          index = undefined;
          if (atResult != null) {
            index = atResult.index;
          }
          const tmp12Result15 = projectId(tmp13[10]);
          const tmp51 = !tmp12Result15.turnSettled(message);
          closure_26 = tmp51;
          const obj22 = { turnActive: tmp51 };
          const tmp12Result16 = projectId(tmp13[9]);
          open = tmp12Result16.turnLifecycle(memo1, obj22).open;
          let avatarSpokenReplying = groupStart && null != replied;
          let tmp55Result = null;
          const tmp53 = closure_9;
          if (avatarSpokenReplying) {
            const obj23 = { replied, onJump: tmp57 };
            tmp57 = undefined;
            const tmp19Result7 = tmp19(tmp13[7]);
            const tmp55 = replied;
            if (null != onJumpToReplied) {
              tmp57 = callback2;
            }
            tmp55Result = tmp55(tmp19Result7, obj23);
          }
          const items14 = [tmp55Result, , ];
          const items15 = [, , ];
          ({ avatar: arr17[0], avatarSpoken: arr17[1] } = tmp);
          if (avatarSpokenReplying) {
            avatarSpokenReplying = tmp.avatarSpokenReplying;
          }
          const obj24 = { children: items14 };
          items15[2] = avatarSpokenReplying;
          const obj25 = { style: items15, children: replied(projectId(tmp13[23]).ConjureAvatar, {}) };
          items14[1] = replied(planSuperseded, obj25);
          const obj26 = { style: tmp.header, children: replied(projectId(tmp13[23]).ConjureHeader, obj27) };
          obj27 = { at: message.created_at };
          items14[2] = replied(planSuperseded, obj26);
          const tmp52Result = onJumpToReplied(tmp53, obj24);
          const obj28 = { style: items8, onLongPress: tmp24, accessible: false, children: null };
          let tmp58Result = null;
          const tmp61 = onToggleChecklist;
          if (turnLeadsWithStretchResult) {
            tmp58Result = null;
            if (groupStart) {
              const obj29 = { style: tmp.spoken, children: tmp52Result };
              tmp58Result = tmp58(tmp59, obj29);
            }
          }
          const items16 = [
            tmp58Result,
            memo1.map((prose, index) => {
                      let ConjureRevealedMarkdown;
                      let obj2;
                      let obj4;
                      let tmp16;
                      let tmp5;
                      let tmp19Result = null;
                      const Fragment = react.Fragment;
                      const tmp = metroImportAll;
                      if (null != prose.prose) {
                        tmp19Result = null;
                        if (prose.prose.key !== c23) {
                          const obj3 = { style: spoken.spoken, children: metroImportDefault(ConjureRevealedMarkdown, obj4) };
                          obj4 = { source: prose.prose.content, streaming: tmp5 };
                          tmp5 = closure_26;
                          ConjureRevealedMarkdown = ConjureNativeMarkdown.ConjureRevealedMarkdown;
                          const tmp20 = hasOwnProperty;
                          if (closure_26) {
                            tmp5 = index === memo1.length - 1;
                          }
                          if (tmp5) {
                            tmp5 = !prose.hasWork;
                          }
                          tmp19Result = tmp19(tmp20, obj3);
                        }
                      }
                      const children = [tmp19Result, ];
                      let tmp7Result = null;
                      if (prose.hasWork) {
                        const obj = { projectId, tree: obj2.stretchOf(memo, prose.index, prose.index === index), turnActive: prose.index === open, besideAvatar: tmp16 };
                        const tmp10 = ConjureActivityBoxDefault;
                        tmp16 = c24 && groupStart;
                        obj2 = ConjureActivityBox;
                        const tmp7 = metroImportDefault;
                        if (tmp16) {
                          tmp16 = 0 === index;
                        }
                        if (tmp16) {
                          tmp16 = null == prose.prose || prose.prose.key === c23;
                          const tmp17 = null == prose.prose || prose.prose.key === c23;
                        }
                        tmp7Result = tmp7(tmp10, obj);
                      }
                      children[1] = tmp7Result;
                      return tmp(Fragment, { children }, prose.key);
                    }),
  ,

          ];
          if (!showsClosingMessage) {
            if (null == proposal) {
              if (null == clarification) {
                if (null == restoreProposal) {
                  if (null == prop) {
                    if (null == tmp38) {
                      if (null == tmp40) {
                        if (null == tmp43) {
                          if (null == ideas) {
                            if (null == tmp30) {
                              if (null == tmp34) {
                                if (null == tmp15) {
                                  if (null == items18) {
                                    let tmp52Result2;
                                    if (null == provisionalTodo) {
                                      tmp52Result2 = null;
                                    }
                                    items16[2] = tmp52Result2;
                                    let tmp58Result17 = null;
                                    if (null != tmp32) {
                                      const obj30 = { style: tmp.spoken, children: replied(Text2, obj31) };
                                      obj31 = { variant: "body-xs/normal", color: "text-muted", children: intl.string(tmp19(tmp13[32]).YR8A2v) };
                                      Text2 = tmp12(tmp13[24]).Text;
                                      intl = tmp12(tmp13[25]).intl;
                                      tmp58Result17 = tmp58(tmp59, obj30);
                                    }
                                    items16[3] = tmp58Result17;
                                    obj28.children = items16;
                                    return onJumpToReplied(tmp61, obj28);
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          let tmp64 = null;
          const obj32 = { style: tmp.spoken, children: items17 };
          if (groupStart) {
            tmp64 = null;
            if (!turnLeadsWithStretchResult) {
              tmp64 = tmp52Result;
            }
          }
          items17 = [tmp64, , , , , , , , , , , , , , , ];
          let tmp58Result18 = null;
          if (showsClosingMessage) {
            const obj33 = { source: closingContent };
            tmp58Result18 = tmp58(tmp19(tmp13[36]), obj33);
          }
          items17[1] = tmp58Result18;
          let tmp58Result19 = null;
          if ("side_reply" === message.kind) {
            const obj34 = { variant: "body-xs/normal", color: "text-muted", children: tmp12Result17.midTurnCaption(message.acknowledges) };
            const Text = tmp12(tmp13[24]).Text;
            tmp12Result17 = projectId(tmp13[38]);
            tmp58Result19 = tmp58(Text, obj34);
          }
          items17[2] = tmp58Result19;
          let tmp58Result20 = null;
          if (null != tmp15) {
            const obj35 = { projectId, attachments: tmp15 };
            tmp58Result20 = tmp58(tmp19(tmp13[28]), obj35);
          }
          items17[3] = tmp58Result20;
          if (null != items18) {
            const tmp19Result8 = tmp19(tmp13[39]);
            const tmp19Result9 = tmp19(tmp13[40]);
            if (items18 == null) {
              items18 = [];
            }
            const obj36 = { children: replied(tmp19Result9, obj37) };
            obj37 = { todos: items18, provisional: provisionalTodo, agents: memo3, live: tmp12Result18.checklistLive(message), superseded: checklistSuperseded, expanded: checklistExpanded, onToggleExpanded: callback };
            tmp12Result18 = projectId(tmp13[41]);
            tmp58Result21 = tmp58(tmp19Result8, obj36);
          } else {
            tmp58Result21 = null;
          }
          items17[4] = tmp58Result21;
          let tmp58Result22 = null;
          if (null != proposal) {
            const obj38 = { projectId, proposal, version: planVersion, superseded: planSuperseded, expanded: planExpanded, onToggleExpanded: callback1, onApprove: onApprovePlan };
            tmp58Result22 = tmp58(tmp19(tmp13[42]), obj38);
          }
          items17[5] = tmp58Result22;
          let tmp58Result23 = null;
          if (null != clarification) {
            const obj39 = {
              projectId,
              clarification,
              onSubmit: onAnswerClarification,
              onDismiss() {
                          return closure_9(clarification.id);
                        },
              onInputFocusChange: onCardInputFocusChange
            };
            tmp58Result23 = tmp58(tmp19(tmp13[43]), obj39);
          }
          items17[6] = tmp58Result23;
          let tmp58Result24 = null;
          if (null != tmp43) {
            const obj40 = {
              projectId,
              request: tmp43,
              canSend,
              onDismiss() {
                          return closure_10(appBuildRequest.id);
                        },
              onInputFocusChange: onCardInputFocusChange
            };
            tmp58Result24 = tmp58(tmp19(tmp13[44]), obj40);
          }
          items17[7] = tmp58Result24;
          let tmp58Result25 = null;
          if (null != tmp30) {
            const obj41 = { projectId, kind: "keys", cardId: message.render_id, request: tmp30, status: secretRequestStatus, awaiting: tmp32 };
            tmp58Result25 = tmp58(tmp19(tmp13[45]), obj41);
          }
          items17[8] = tmp58Result25;
          let tmp58Result26 = null;
          if (null != tmp34) {
            const obj42 = { projectId, kind: "settings", request: tmp34, askId: message.id, onInputFocusChange: tmp2 };
            tmp58Result26 = tmp58(tmp19(tmp13[45]), obj42);
          }
          items17[9] = tmp58Result26;
          let tmp58Result27 = null;
          if (null != tmp28) {
            const obj43 = { projectId, cta: tmp28 };
            tmp58Result27 = tmp58(tmp19(tmp13[46]), obj43);
          }
          items17[10] = tmp58Result27;
          let tmp58Result28 = null;
          if (null != ideas) {
            const obj44 = { ideas, onPick: onPickIdea };
            tmp58Result28 = tmp58(tmp19(tmp13[47]), obj44);
          }
          items17[11] = tmp58Result28;
          let tmp58Result29 = null;
          if (null != restoreProposal) {
            const obj45 = { proposal: restoreProposal, onRestore: fn };
            fn = undefined;
            const tmp19Result10 = tmp19(tmp13[48]);
            if (isNewest) {
              if (null != onRestoreVersion) {
                fn = () => {
                  let obj = ConjureVersionRestoreConfirm;
                  const obj2 = {
                    onConfirm() {
                      const obj = projectId(groupStart[16]);
                      return onRestoreVersion(obj.proposalRestoreEntry(restoreProposal));
                    }
                  };
                  return obj.confirmRestoreVersion(obj2);
                };
              }
            }
            tmp58Result29 = tmp58(tmp19Result10, obj45);
          }
          items17[12] = tmp58Result29;
          let tmp58Result30 = null;
          if (null != prop) {
            const obj46 = { projectId, proposal: prop, current: isNewest };
            tmp58Result30 = tmp58(tmp19(tmp13[49]), obj46);
          }
          items17[13] = tmp58Result30;
          let tmp58Result31 = null;
          if (null != tmp38) {
            const obj47 = { projectId, change: tmp38, current: isNewest, onReply: fn2 };
            fn2 = undefined;
            const tmp19Result11 = tmp19(tmp13[50]);
            if (canSend) {
              fn2 = (implementation_prompt) => {
                const obj = conjureAttachmentDrafts;
                return obj.sendConjureCardReply(projectId, implementation_prompt);
              };
            }
            tmp58Result31 = tmp58(tmp19Result11, obj47);
          }
          items17[14] = tmp58Result31;
          let tmp58Result32 = null;
          if (null != tmp40) {
            const obj48 = { projectId, request: tmp40, current: isNewest, onReply: fn3 };
            fn3 = undefined;
            const tmp19Result12 = tmp19(tmp13[52]);
            if (canSend) {
              fn3 = (implementation_prompt) => {
                const obj = conjureAttachmentDrafts;
                return obj.sendConjureCardReply(projectId, implementation_prompt);
              };
            }
            tmp58Result32 = tmp58(tmp19Result12, obj48);
          }
          items17[15] = tmp58Result32;
          tmp52Result2 = tmp52(tmp59, obj32);
        }
      }
    }
  }
});
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageRow.tsx");

export default memoResult;
