/* 
Fallout games have a hacking minigame, where you have a series of words that are randomly given across a page. 

As you select words, you are given a score, x/y correct, where x is the letters correct in the right spot, and y is the length of the ltters. 

All words given should have the same number of letters

Goal: Write a program that suggest which words have the most liekly change to being the answer

Ideas: 
- Intake all words on the page
- Organize them by unique letter count
- Suggest words that have most unique letter count

Guessing:
- Upon picking a word that has potential letters, suggest a prompt to ask how many letters were correct
- Upon putting that into the computer, identify which words can no longer be 

*/

// Compare two words have the same letters in position
const chalk = require('chalk');

function matchCount(word1, word2) {
    let count = 0;
    for (let i = 0; i < word1.length; i++) {
        if (word1[i] == word2[i]) count++;
    }
    return count;
}

// Match Table
function buildMatchTable(words) {
  const table = {};

  for (let i = 0; i < words.length; i++) {
    const w1 = words[i];
    table[w1] = {};

    for (let j = 0; j < words.length; j++) {
      const w2 = words[j];
      table[w1][w2] = matchCount(w1, w2);
    }
  }
  return table;
}

// Print the table
function printMatchTableColored(words, matchTable) {
  const tableData = {};

  for (let w1 of words) {
    tableData[w1] = {};
    for (let w2 of words) {
      tableData[w1][w2] = matchTable[w1][w2];
    }
  }

  console.table(tableData);
}

// Test words
const list = [
  "RELEASED",
  "DETECTOR",
  "REPRINTS",
  "RELATION",
  "DEFENDED",
  "CONCERNS",
  "PLANNING",
  "CREATURE",
  "PRACTICE",
  "DISCOVER"
]

const matchTable = buildMatchTable(list);
printMatchTableColored(list, matchTable);
