const fs = require('fs');

const TOTAL_RECORDS = 100000;

const nodes = [];

for (let i = 1; i <= TOTAL_RECORDS; i++) {
  const groupId = i % 2 === 0 ? 'SUB_1' : 'SUB_2';

  nodes.push({
    id: `NODE_${i}`,
    name: `Node ${i}`,
    description: `Description for node ${i}`,
    memo: `Memo for node ${i}`,
    nodeType: i % 3 === 0 ? 'Transponder' : 'Roadm',
    parentGroupId: groupId,
    parentGroupName: groupId === 'SUB_1' ? 'Sub Group A' : 'Sub Group B'
  });
}

const db = JSON.parse(fs.readFileSync('db.json', 'utf-8'));
db.nodes = nodes;

fs.writeFileSync('db.json', JSON.stringify(db, null, 2));

console.log('Mock nodes generated successfully:', TOTAL_RECORDS);
