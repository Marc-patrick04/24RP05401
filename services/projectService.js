const crypto = require('crypto');

function createProjectCode() {
  return `FYP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
}

function similarityLabel(score) {
  if (score >= 80) return 'Very similar';
  if (score >= 50) return 'Potentially similar';
  return 'Low textual similarity';
}

module.exports = { createProjectCode, similarityLabel };
