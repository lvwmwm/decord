// Module ID: 19082
// Function ID: 19083
// Name: ConjureMessageRow
// Dependencies: [19, 17, 1389, 21, 5186, 19076, 19083, 19084, 575, 19038, 7749, 19055, 18995, 19085, 18919, 504, 19093, 19094, 19095, 19088, 19033, 18973, 18856, 19086, 5707, 1113, 19092, 19096, 19097, 19098, 19099, 19109, 4338, 19116, 19118, 19119, 18981, 19120, 19169, 18908, 19170, 19037, 19172, 19204, 19215, 19104, 19217, 19219, 19220, 19221, 19223, 19047, 2]

// Module 19082 (ConjureMessageRow)
import nativeDefault from "native" /* 575 */;
import conjureChatTurns from "conjureChatTurns" /* 7749 */;
import ConjureVersionRestoreConfirm from "ConjureVersionRestoreConfirm" /* 18973 */;
import ConjureNativeMarkdown from "ConjureNativeMarkdown" /* 18981 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 18995 */;
import conjureQueuedMessage from "conjureQueuedMessage" /* 19033 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19038 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19047 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19055 */;
import ConjureNativeStatusLine from "ConjureNativeStatusLine" /* 19076 */;
import conjureNativeChatLayout from "conjureNativeChatLayout" /* 19083 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19084 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19088 */;
import ConjureChatRestore from "ConjureChatRestore" /* 19093 */;
import ConjureActivityBox from "ConjureActivityBox" /* 19120 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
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
  let tmp55;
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
        let tmp90Result;
        if ("" === trimmed) {
          let tmp90Result2;
          if (null == memo4) {
            tmp90Result2 = null;
          }
          return tmp90Result2;
        }
        let obj3 = { style: items8, onLongPress: tmp24, accessible: false, children: items12 };
        let tmp92 = null;
        const tmp91 = onToggleChecklist;
        if (groupStart) {
          let obj4 = { style: tmp.avatar, children: replied(tmp12(tmp13[23]).ConjureUserAvatar, obj5) };
          obj5 = { userId: message.user_id };
          tmp92 = replied(planSuperseded, obj4);
        }
        items12 = [tmp92, , , , ];
        let tmp95 = null;
        if (groupStart) {
          const obj6 = { style: tmp.header, children: replied(projectId(tmp13[23]).ConjureUserHeader, obj7) };
          obj7 = { userId: null, at: null };
          ({ user_id: obj53.userId, created_at: obj53.at } = message);
          tmp95 = replied(planSuperseded, obj6);
        }
        items12[1] = tmp95;
        if ("" !== trimmed) {
          let combined;
          const Text3 = tmp12(tmp13[24]).Text;
          if (!groupStart) {
            const intl3 = tmp12(tmp13[25]).intl;
            const _HermesInternal = HermesInternal;
            combined = "" + intl3.string(tmp12(tmp13[25]).t.KD6OJJ) + ": " + conjureMentionNames;
          }
          let tmp101 = null;
          const obj8 = { variant: "body-md/normal", color: "text-default", accessibilityLabel: combined, children: items13 };
          if (null != memo4) {
            const obj9 = { label: memo4.label, variant: "body-md/medium" };
            tmp101 = replied(tmp19(tmp13[26]), obj9);
          }
          items13 = [tmp101, , ];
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
          tmp90Result = tmp90(Text3, obj8);
        } else {
          tmp90Result = null;
        }
        items12[2] = tmp90Result;
        let tmp104 = null;
        if (null != tmp15) {
          const obj11 = { projectId, attachments: tmp15 };
          tmp104 = replied(tmp19(tmp13[28]), obj11);
        }
        items12[3] = tmp104;
        let tmp106 = null;
        if (null != message.agentReaction) {
          const obj12 = { reaction: message.agentReaction };
          tmp106 = replied(tmp19(tmp13[29]), obj12);
        }
        items12[4] = tmp106;
        tmp90Result2 = tmp90(tmp91, obj3);
      } else {
        if ("project_event" === message.kind) {
          if (null != message.projectEvent) {
            const obj13 = { style: items8, children: replied(tmp19(tmp13[30]), obj14) };
            obj14 = { projectId, askId: null, event: null, onInputFocusChange: tmp2 };
            ({ id: obj48.askId, projectEvent: obj48.event } = message);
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
          let tmp56Result20;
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
          let tmp41 = null;
          if (isNewest) {
            tmp41 = null;
            if (turnSettledResult) {
              tmp41 = null;
              if (!appBuildRequestDismissed) {
                appBuildRequest = message.appBuildRequest;
                if (appBuildRequest == null) {
                  appBuildRequest = null;
                }
                tmp41 = appBuildRequest;
              }
            }
          }
          appBuildRequest = tmp41;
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
          let tmp45 = memo.steps.length > 0;
          const closingContent = turnPresentation.closingContent;
          if (!tmp45) {
            tmp45 = memo.tasks.length > 0;
          }
          if (!tmp45) {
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
                                      if (null == tmp41) {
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
          const tmp12Result14 = projectId(tmp13[35]);
          const turnLeadsWithStretchResult = tmp12Result14.turnLeadsWithStretch(tmp45, turnPresentation);
          c24 = turnLeadsWithStretchResult;
          const found = memo1.filter((hasWork) => hasWork.hasWork);
          const atResult = found.at(-1);
          index = undefined;
          if (atResult != null) {
            index = atResult.index;
          }
          const tmp12Result15 = projectId(tmp13[10]);
          const tmp49 = !tmp12Result15.turnSettled(message);
          closure_26 = tmp49;
          const obj22 = { turnActive: tmp49 };
          const tmp12Result16 = projectId(tmp13[9]);
          open = tmp12Result16.turnLifecycle(memo1, obj22).open;
          let avatarSpokenReplying = groupStart && null != replied;
          let tmp53Result = null;
          const tmp51 = closure_9;
          if (avatarSpokenReplying) {
            const obj23 = { replied, onJump: tmp55 };
            tmp55 = undefined;
            const tmp19Result6 = tmp19(tmp13[7]);
            const tmp53 = replied;
            if (null != onJumpToReplied) {
              tmp55 = callback2;
            }
            tmp53Result = tmp53(tmp19Result6, obj23);
          }
          const items14 = [tmp53Result, , ];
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
          const tmp50Result = onJumpToReplied(tmp51, obj24);
          const obj28 = { style: items8, onLongPress: tmp24, accessible: false, children: null };
          let tmp56Result = null;
          const tmp59 = onToggleChecklist;
          if (turnLeadsWithStretchResult) {
            tmp56Result = null;
            if (groupStart) {
              const obj29 = { style: tmp.spoken, children: tmp50Result };
              tmp56Result = tmp56(tmp57, obj29);
            }
          }
          const items16 = [
            tmp56Result,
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
                      if (null == tmp41) {
                        if (null == ideas) {
                          if (null == tmp30) {
                            if (null == tmp34) {
                              if (null == tmp15) {
                                if (null == items18) {
                                  let tmp50Result2;
                                  if (null == provisionalTodo) {
                                    tmp50Result2 = null;
                                  }
                                  items16[2] = tmp50Result2;
                                  let tmp56Result16 = null;
                                  if (null != tmp32) {
                                    const obj30 = { style: tmp.spoken, children: replied(Text2, obj31) };
                                    obj31 = { variant: "body-xs/normal", color: "text-muted", children: intl.string(tmp19(tmp13[32]).YR8A2v) };
                                    Text2 = tmp12(tmp13[24]).Text;
                                    intl = tmp12(tmp13[25]).intl;
                                    tmp56Result16 = tmp56(tmp57, obj30);
                                  }
                                  items16[3] = tmp56Result16;
                                  obj28.children = items16;
                                  return onJumpToReplied(tmp59, obj28);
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
          let tmp62 = null;
          const obj32 = { style: tmp.spoken, children: items17 };
          if (groupStart) {
            tmp62 = null;
            if (!turnLeadsWithStretchResult) {
              tmp62 = tmp50Result;
            }
          }
          items17 = [tmp62, , , , , , , , , , , , , , ];
          let tmp56Result17 = null;
          if (showsClosingMessage) {
            const obj33 = { source: closingContent };
            tmp56Result17 = tmp56(tmp19(tmp13[36]), obj33);
          }
          items17[1] = tmp56Result17;
          let tmp56Result18 = null;
          if ("side_reply" === message.kind) {
            const obj34 = { variant: "body-xs/normal", color: "text-muted", children: tmp12Result17.midTurnCaption(message.acknowledges) };
            const Text = tmp12(tmp13[24]).Text;
            tmp12Result17 = projectId(tmp13[38]);
            tmp56Result18 = tmp56(Text, obj34);
          }
          items17[2] = tmp56Result18;
          let tmp56Result19 = null;
          if (null != tmp15) {
            const obj35 = { projectId, attachments: tmp15 };
            tmp56Result19 = tmp56(tmp19(tmp13[28]), obj35);
          }
          items17[3] = tmp56Result19;
          if (null != items18) {
            const tmp19Result7 = tmp19(tmp13[39]);
            const tmp19Result8 = tmp19(tmp13[40]);
            if (items18 == null) {
              items18 = [];
            }
            const obj36 = { children: replied(tmp19Result8, obj37) };
            obj37 = { todos: items18, provisional: provisionalTodo, agents: memo3, live: tmp12Result18.checklistLive(message), superseded: checklistSuperseded, expanded: checklistExpanded, onToggleExpanded: callback };
            tmp12Result18 = projectId(tmp13[41]);
            tmp56Result20 = tmp56(tmp19Result7, obj36);
          } else {
            tmp56Result20 = null;
          }
          items17[4] = tmp56Result20;
          let tmp56Result21 = null;
          if (null != proposal) {
            const obj38 = { projectId, proposal, version: planVersion, superseded: planSuperseded, expanded: planExpanded, onToggleExpanded: callback1, onApprove: onApprovePlan };
            tmp56Result21 = tmp56(tmp19(tmp13[42]), obj38);
          }
          items17[5] = tmp56Result21;
          let tmp56Result22 = null;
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
            tmp56Result22 = tmp56(tmp19(tmp13[43]), obj39);
          }
          items17[6] = tmp56Result22;
          let tmp56Result23 = null;
          if (null != tmp41) {
            const obj40 = {
              projectId,
              request: tmp41,
              canSend,
              onDismiss() {
                          return closure_10(appBuildRequest.id);
                        },
              onInputFocusChange: onCardInputFocusChange
            };
            tmp56Result23 = tmp56(tmp19(tmp13[44]), obj40);
          }
          items17[7] = tmp56Result23;
          let tmp56Result24 = null;
          if (null != tmp30) {
            const obj41 = { projectId, kind: "keys", cardId: message.render_id, request: tmp30, status: secretRequestStatus, awaiting: tmp32 };
            tmp56Result24 = tmp56(tmp19(tmp13[45]), obj41);
          }
          items17[8] = tmp56Result24;
          let tmp56Result25 = null;
          if (null != tmp34) {
            const obj42 = { projectId, kind: "settings", request: tmp34, askId: message.id, onInputFocusChange: tmp2 };
            tmp56Result25 = tmp56(tmp19(tmp13[45]), obj42);
          }
          items17[9] = tmp56Result25;
          let tmp56Result26 = null;
          if (null != tmp28) {
            const obj43 = { projectId, cta: tmp28 };
            tmp56Result26 = tmp56(tmp19(tmp13[46]), obj43);
          }
          items17[10] = tmp56Result26;
          let tmp56Result27 = null;
          if (null != ideas) {
            const obj44 = { ideas, onPick: onPickIdea };
            tmp56Result27 = tmp56(tmp19(tmp13[47]), obj44);
          }
          items17[11] = tmp56Result27;
          let tmp56Result28 = null;
          if (null != restoreProposal) {
            const obj45 = { proposal: restoreProposal, onRestore: fn };
            fn = undefined;
            const tmp19Result9 = tmp19(tmp13[48]);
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
            tmp56Result28 = tmp56(tmp19Result9, obj45);
          }
          items17[12] = tmp56Result28;
          let tmp56Result29 = null;
          if (null != prop) {
            const obj46 = { projectId, proposal: prop, current: isNewest };
            tmp56Result29 = tmp56(tmp19(tmp13[49]), obj46);
          }
          items17[13] = tmp56Result29;
          let tmp56Result30 = null;
          if (null != tmp38) {
            const obj47 = { projectId, change: tmp38, current: isNewest, onReply: fn2 };
            fn2 = undefined;
            const tmp19Result10 = tmp19(tmp13[50]);
            if (canSend) {
              fn2 = (implementation_prompt) => {
                const obj = conjureAttachmentDrafts;
                return obj.sendConjureCardReply(projectId, implementation_prompt);
              };
            }
            tmp56Result30 = tmp56(tmp19Result10, obj47);
          }
          items17[14] = tmp56Result30;
          tmp50Result2 = tmp50(tmp57, obj32);
        }
      }
    }
  }
});
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageRow.tsx");

export default memoResult;
