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

function pickBestFirstGuess(words, matchTable) {
  const wordLength = words[0].length;

  let bestWord = null;
  let lowestExpected = Infinity;

  for (let guess of words) {
    const distribution = {}; // matchCount -> number of words

    for (let candidate of words) {
      const matches = matchTable[guess][candidate];
      distribution[matches] = (distribution[matches] || 0) + 1;
    }

    // Compute expected remaining candidates
    let expectedRemaining = 0;
    for (let count of Object.values(distribution)) {
      const prob = count / words.length;
      expectedRemaining += prob * count;
    }

    if (expectedRemaining < lowestExpected) {
      lowestExpected = expectedRemaining;
      bestWord = guess;
    }
  }

  return { bestWord, expectedRemaining: lowestExpected };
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
const bestGuess = pickBestFirstGuess(list, matchTable);

console.log("Best first guess:", bestGuess.bestWord, "Expected remaining:", bestGuess.expectedRemaining.toFixed(2));