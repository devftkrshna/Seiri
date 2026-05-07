import Dexie from 'dexie';

export const db = new Dexie('DevDashDB');

db.version(1).stores({
  contents: '++id, type, url, title, tags, isFavorite, createdAt',
  jobs: '++id, company, role, status, appliedAt, updatedAt',
  problems: '++id, number, title, difficulty, *topics, status, solvedAt',
  contests: '++id, name, date',
  pomodoros: '++id, taskId, duration, type, completedAt',
  tasks: '++id, title, category, priority, completed, dueDate, createdAt',
  gateTopics: '++id, subject, name, status',
  gateScores: '++id, testName, score, maxScore, date',
  settings: 'key'
});

db.version(2).stores({
  formulas: '++id, title, category, createdAt',
  snippets: '++id, title, category, createdAt',
  habits: '++id, name, category, order',
  habitLogs: '++id, habitId, date, completed',
  quickLinks: '++id, name, url, order',
});

// v3: revision counts, problems solved, attachments
db.version(3).stores({}).upgrade(tx => {
  // Add revisionCount to existing problems
  tx.table('problems').toCollection().modify(p => {
    if (p.revisionCount === undefined) p.revisionCount = 0;
    if (p.lastRevised === undefined) p.lastRevised = null;
  });
  // Add revisionCount and problemsSolved to GATE topics
  tx.table('gateTopics').toCollection().modify(t => {
    if (t.revisionCount === undefined) t.revisionCount = 0;
    if (t.problemsSolved === undefined) t.problemsSolved = 0;
  });
});

export default db;
