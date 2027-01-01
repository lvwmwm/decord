// Module ID: 11398
// Function ID: 11399
// Name: ConjureChatActionCreators
// Dependencies: [572, 2]
// Exports: setComposerDraft

// Module 11398 (ConjureChatActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/chat/ConjureChatActionCreators.tsx");

export function setComposerDraft(CONJURE_HOME_DRAFT_KEY, draftPrompt) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_COMPOSER_DRAFT_SET", projectId: CONJURE_HOME_DRAFT_KEY, draft: draftPrompt };
  obj.dispatch(obj2);
}
