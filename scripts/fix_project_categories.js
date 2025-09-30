const db = require('./lib/db');

// Example mapping based on title keywords
const categoryMap = [
  { keyword: 'web', category: 'Web Development' },
  { keyword: 'mobile', category: 'Mobile Development' },
  { keyword: 'enterprise', category: 'Enterprise Software' },
  { keyword: 'cloud', category: 'Cloud Solutions' },
  { keyword: 'ai', category: 'AI & ML' },
];

const projects = db.prepare('SELECT * FROM projects').all();

for (const project of projects) {
  if (!project.category || project.category.trim() === '') {
    let newCategory = 'Uncategorized';
    for (const map of categoryMap) {
      if (project.title.toLowerCase().includes(map.keyword)) {
        newCategory = map.category;
        break;
      }
    }
    db.prepare('UPDATE projects SET category = ? WHERE id = ?').run(newCategory, project.id);
  }
}