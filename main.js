const readline = require('readline');
const db = require('./db');
const fs = require('fs');
const path = require('path');
require('./events/logger');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const backupDir = path.join(__dirname, 'backups');

function createBackup(records) {
  fs.mkdirSync(backupDir, { recursive: true }); 
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-'); 
  const backupFile = path.join(backupDir, `backup_${timestamp}.json`);
  fs.writeFileSync(backupFile, JSON.stringify(records, null, 2), 'utf8');
  console.log(`🗄️ Backup created: ${backupFile}`);
}

async function menu() {
  console.log(`
===== NodeVault =====
1. Add Record
2. List Records
3. Update Record
4. Delete Record
5. Search Records
6. Sort Records
7. Export Data
8. View Vault Statistics
9. Exit
=====================
`);

  rl.question('Choose option: ', async ans => {
    switch (ans.trim()) {

      case '1': {
        rl.question('Enter name: ', async name => {
          rl.question('Enter value: ', async value => {
            await db.addRecord({ name, value });
            console.log('✅ Record added successfully!');
            const records = await db.listRecords();
            createBackup(records);
            menu();
          });
        });
        break;
      }

      case '2': {
        const records = await db.listRecords();
        if (!records.length) console.log('No records found.');
        else records.forEach(r => console.log(`ID: ${r._id} | Name: ${r.name} | Value: ${r.value}`));
        menu();
        break;
      }

      case '3': {
        rl.question('Enter record ID to update: ', async id => {
          rl.question('New name: ', async name => {
            rl.question('New value: ', async value => {
              const updated = await db.updateRecord(id, name, value);
              console.log(updated ? '✅ Record updated!' : '❌ Record not found.');
              menu();
            });
          });
        });
        break;
      }

      case '4': {
        rl.question('Enter record ID to delete: ', async id => {
          const deleted = await db.deleteRecord(id);
          console.log(deleted ? '🗑️ Record deleted!' : '❌ Record not found.');
          if (deleted) {
            const records = await db.listRecords();
            createBackup(records);
          }
          menu();
        });
        break;
      }

      case '5': {
        rl.question('Enter search keyword: ', async term => {
          term = term.trim().toLowerCase();
          const records = await db.listRecords();
          const results = records.filter(r => r._id.toString() === term || r.name.toLowerCase().includes(term));
          if (!results.length) console.log("No records found.");
          else results.forEach(r => console.log(`ID: ${r._id} | Name: ${r.name} | Value: ${r.value}`));
          menu();
        });
        break;
      }

      case '6': {
        rl.question('Sort by field (name/created): ', async field => {
          rl.question('Order (asc/desc): ', async order => {
            const records = await db.listRecords();
            const sorted = [...records];
            if (field.toLowerCase() === 'name') sorted.sort((a,b) => a.name.localeCompare(b.name));
            else sorted.sort((a,b) => new Date(a.created) - new Date(b.created));
            if (order.toLowerCase() === 'desc') sorted.reverse();
            sorted.forEach(r => console.log(`ID: ${r._id} | Name: ${r.name} | Value: ${r.value} | Created: ${r.created}`));
            menu();
          });
        });
        break;
      }

      case '7': {
        const records = await db.listRecords();
        const exportFile = path.join(__dirname, 'export.txt');
        const header = `Export Date: ${new Date().toISOString()}\nTotal Records: ${records.length}\nFile: export.txt\n\n`;
        const body = records.map((r,i) => `${i+1}. ID: ${r._id} | Name: ${r.name} | Value: ${r.value} | Created: ${r.created}\n`).join('');
        fs.writeFileSync(exportFile, header + body, 'utf8');
        console.log('Data exported successfully to export.txt');
        menu();
        break;
      }

      case '8': {
        const records = await db.listRecords();
        if (!records.length) console.log("No records to show stats.");
        else {
          const stats = {
            total: records.length,
            longestName: records.reduce((a,b)=>a.name.length>b.name.length?a:b).name,
            earliest: records.reduce((a,b)=>new Date(a.created)<new Date(b.created)?a:b).created,
            latest: records.reduce((a,b)=>new Date(a.created)>new Date(b.created)?a:b).created
          };
          console.log(`
Vault Statistics:
--------------------------
Total Records: ${stats.total}
Longest Name: ${stats.longestName} (${stats.longestName.length} chars)
Earliest Record: ${stats.earliest}
Latest Record: ${stats.latest}
`);
        }
        menu();
        break;
      }

      case '9': {
        console.log('👋 Exiting NodeVault...');
        rl.close();
        break;
      }

      default: {
        console.log('Invalid option.');
        menu();
      }

    }
  });
}

menu();

