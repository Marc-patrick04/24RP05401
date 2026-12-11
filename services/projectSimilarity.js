const stopWords = new Set([
  'the','is','are','a','an','and','or','of','in','on','to','for','with','by','from',
  'that','this','it','be','as','at','was','were','which','their','they','will','can',
  'using','use','based','system','application','project'
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(word => word.length > 1 && !stopWords.has(word));
}

function buildVectors(documents) {
  const tokenized = documents.map(tokenize);
  const df = new Map();
  tokenized.forEach(tokens => {
    for (const word of new Set(tokens)) df.set(word, (df.get(word) || 0) + 1);
  });

  return tokenized.map(tokens => {
    const counts = new Map();
    tokens.forEach(word => counts.set(word, (counts.get(word) || 0) + 1));
    const vector = new Map();
    const length = tokens.length || 1;
    counts.forEach((count, word) => {
      const tf = count / length;
      const idf = Math.log((documents.length + 1) / ((df.get(word) || 0) + 1)) + 1;
      vector.set(word, tf * idf);
    });
    return vector;
  });
}

function cosineSimilarity(a, b) {
  let dot = 0, normA = 0, normB = 0;
  a.forEach((value, word) => {
    dot += value * (b.get(word) || 0);
    normA += value * value;
  });
  b.forEach(value => { normB += value * value; });
  if (!normA || !normB) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function compareField(newText, existingTexts) {
  const vectors = buildVectors([newText || '', ...existingTexts.map(x => x || '')]);
  return existingTexts.map((_, index) => cosineSimilarity(vectors[0], vectors[index + 1]) * 100);
}

function compareProjects(newProject, existingProjects) {
  const weights = {
    ProjectName: 0.15,
    ProjectProblems: 0.30,
    ProjectSolutions: 0.25,
    ProjectAbstract: 0.30
  };
  const fields = Object.keys(weights);
  const scores = {};
  for (const field of fields) {
    scores[field] = compareField(newProject[field], existingProjects.map(p => p[field]));
  }

  return existingProjects.map((project, index) => {
    const row = {
      ProjectCode: project.ProjectCode,
      ProjectName: project.ProjectName,
      NameSimilarity: Number(scores.ProjectName[index].toFixed(2)),
      ProblemSimilarity: Number(scores.ProjectProblems[index].toFixed(2)),
      SolutionSimilarity: Number(scores.ProjectSolutions[index].toFixed(2)),
      AbstractSimilarity: Number(scores.ProjectAbstract[index].toFixed(2))
    };
    row.OverallSimilarity = Number(fields.reduce((sum, field) =>
      sum + scores[field][index] * weights[field], 0).toFixed(2));
    return row;
  }).sort((a, b) => b.OverallSimilarity - a.OverallSimilarity);
}


function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

// Finds exact shared phrases of three or more consecutive words. This is a
// visual review aid; it does not establish plagiarism or copied authorship.
function sharedWordIndexes(sourceText, comparisonText) {
  const wordPattern = /[\p{L}\p{N}]+/gu;
  const source = [...String(sourceText || '').matchAll(wordPattern)];
  const comparisonWords = [...String(comparisonText || '').matchAll(wordPattern)]
    .map(match => match[0].toLocaleLowerCase());
  const comparisonPhrases = new Set();
  for (let i = 0; i <= comparisonWords.length - 3; i++) {
    comparisonPhrases.add(comparisonWords.slice(i, i + 3).join(' '));
  }

  const indexes = new Set();
  const sourceWords = source.map(match => match[0].toLocaleLowerCase());
  for (let i = 0; i <= sourceWords.length - 3; i++) {
    if (comparisonPhrases.has(sourceWords.slice(i, i + 3).join(' '))) {
      indexes.add(i);
      indexes.add(i + 1);
      indexes.add(i + 2);
    }
  }
  return { source, indexes };
}

function highlightSharedPhrases(sourceText, comparisonText) {
  const original = String(sourceText || '');
  const { source, indexes } = sharedWordIndexes(original, comparisonText);
  if (!source.length || !indexes.size) return escapeHtml(original);

  let html = '';
  let cursor = 0;
  source.forEach((match, index) => {
    const start = match.index;
    const end = start + match[0].length;
    html += escapeHtml(original.slice(cursor, start));
    const word = escapeHtml(match[0]);
    html += indexes.has(index) ? `<mark class="similarity-match">${word}</mark>` : word;
    cursor = end;
  });
  html += escapeHtml(original.slice(cursor));
  return html;
}

function buildHighlightedComparison(submittedProject, existingProject) {
  const fields = [
    { key: 'ProjectName', label: 'Project title' },
    { key: 'ProjectProblems', label: 'Problem statement' },
    { key: 'ProjectSolutions', label: 'Proposed solution' },
    { key: 'ProjectAbstract', label: 'Abstract' }
  ];
  return fields.map(field => ({
    ...field,
    submittedHtml: highlightSharedPhrases(submittedProject[field.key], existingProject[field.key]),
    existingHtml: highlightSharedPhrases(existingProject[field.key], submittedProject[field.key])
  }));
}

function hasSharedPhrase(submittedProject, existingProject) {
  return ['ProjectName', 'ProjectProblems', 'ProjectSolutions', 'ProjectAbstract']
    .some(field => sharedWordIndexes(submittedProject[field], existingProject[field]).indexes.size > 0);
}

module.exports = { tokenize, buildVectors, cosineSimilarity, compareProjects, buildHighlightedComparison, hasSharedPhrase };
