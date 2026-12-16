// Module ID: 19783
// Function ID: 19784
// Name: snowballStemmer
// Dependencies: [19784, 2]
// Exports: snowballStem

// Module 19783 (snowballStemmer)
import stem from "stem" /* 19784 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
