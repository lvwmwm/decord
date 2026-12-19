// Module ID: 19861
// Function ID: 19862
// Name: snowballStemmer
// Dependencies: [19862, 2]
// Exports: snowballStem

// Module 19861 (snowballStemmer)
import stem from "stem" /* 19862 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
