const ExcelJS = require('exceljs');

async function createMockExcel() {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Users');

  // Ad columns
  worksheet.columns = [
    { header: 'Username', key: 'username', width: 20 },
    { header: 'Email', key: 'email', width: 30 }
  ];

  // Add rows (these emails don't have to be real because Mailtrap intercepts them)
  worksheet.addRow({ username: 'nguyenvana', email: 'vana@example.com' });
  worksheet.addRow({ username: 'tranthib', email: 'thib@example.com' });

  await workbook.xlsx.writeFile('user_test.xlsx');
  console.log('Sample Excel file "user_test.xlsx" generated successfully.');
}

createMockExcel();
