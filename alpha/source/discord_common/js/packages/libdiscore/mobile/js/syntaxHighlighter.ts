// Module ID: 8569
// Function ID: 8570
// Name: syntaxHighlighter
// Dependencies: [1369, 2]
// Exports: hasCodeHighlighter, highlightCode, highlightCodeAsync, loadGrammarPack, needsGrammarPack

// Module 8569 (syntaxHighlighter)
import global_types from "global_types" /* 1369 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdiscore/mobile/js/syntaxHighlighter.ts");

export const GRAMMAR_PACK = "syntax_grammars";
export const GRAMMAR_PACK_FILE = "syntax_grammars.hlpack";
export function hasCodeHighlighter() {
  const LIBDISCORE_JSI = global_types.typedGlobal.LIBDISCORE_JSI;
  let highlightCode;
  if (LIBDISCORE_JSI != null) {
    highlightCode = LIBDISCORE_JSI.highlightCode;
  }
  let tmp2 = typeof highlightCode === "function";
  if (typeof highlightCode === "function") {
    tmp2 = typeof LIBDISCORE_JSI.highlightCodeAsync === "function";
  }
  return tmp2;
}
export function needsGrammarPack() {
  const LIBDISCORE_JSI = global_types.typedGlobal.LIBDISCORE_JSI;
  let loadGrammarPack;
  if (LIBDISCORE_JSI != null) {
    loadGrammarPack = LIBDISCORE_JSI.loadGrammarPack;
  }
  let tmp2 = typeof loadGrammarPack === "function";
  if (typeof loadGrammarPack === "function") {
    const hasGrammarPack = LIBDISCORE_JSI.hasGrammarPack;
    let hasGrammarPackResult;
    if (hasGrammarPack != null) {
      hasGrammarPackResult = hasGrammarPack();
    }
    tmp2 = true !== hasGrammarPackResult;
  }
  return tmp2;
}
export function loadGrammarPack(value) {
  let resolveResult;
  const LIBDISCORE_JSI = global_types.typedGlobal.LIBDISCORE_JSI;
  let loadGrammarPack;
  if (LIBDISCORE_JSI != null) {
    loadGrammarPack = LIBDISCORE_JSI.loadGrammarPack;
  }
  if (typeof loadGrammarPack !== "function") {
    const LIBDISCORE_JSI2 = global_types.typedGlobal.LIBDISCORE_JSI;
    let highlightCode;
    if (LIBDISCORE_JSI2 != null) {
      highlightCode = LIBDISCORE_JSI2.highlightCode;
    }
    let tmp6 = typeof highlightCode === "function";
    if (typeof highlightCode === "function") {
      tmp6 = typeof LIBDISCORE_JSI2.highlightCodeAsync === "function";
    }
    resolveResult = resolve(tmp6);
  } else {
    resolveResult = LIBDISCORE_JSI.loadGrammarPack(value);
  }
  return resolveResult;
}
export function highlightCode(language, content2) {
  const LIBDISCORE_JSI = global_types.typedGlobal.LIBDISCORE_JSI;
  let highlightCodeResult;
  if (LIBDISCORE_JSI != null) {
    const highlightCode = LIBDISCORE_JSI.highlightCode;
    if (highlightCode != null) {
      highlightCodeResult = highlightCode(language, content2);
    }
  }
  if (highlightCodeResult == null) {
    highlightCodeResult = null;
  }
  return highlightCodeResult;
}
export function highlightCodeAsync(arg0, arg1) {
  const LIBDISCORE_JSI = global_types.typedGlobal.LIBDISCORE_JSI;
  let highlightCodeAsyncResult;
  if (LIBDISCORE_JSI != null) {
    const highlightCodeAsync = LIBDISCORE_JSI.highlightCodeAsync;
    if (highlightCodeAsync != null) {
      highlightCodeAsyncResult = highlightCodeAsync(arg0, arg1);
    }
  }
  if (highlightCodeAsyncResult == null) {
    highlightCodeAsyncResult = Promise.resolve(null);
  }
  return highlightCodeAsyncResult;
}
