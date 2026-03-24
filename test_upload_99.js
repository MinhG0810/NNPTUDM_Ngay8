const ExcelJS = require('exceljs');
const fs = require('fs');

async function automateImport() {
  console.log("---- Đang tạo file Excel danh_sach_99_user.xlsx ----");
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Users');
  
  // Tạo tiêu đề giống thầy cho
  worksheet.columns = [
    { header: 'username', key: 'username', width: 20 },
    { header: 'email', key: 'email', width: 30 }
  ];

  // Thêm 99 người dùng
  for(let i = 1; i <= 99; i++) {
    let un = `user${i.toString().padStart(2, '0')}`;
    let em = `${un}@haha.com`;
    worksheet.addRow({ username: un, email: em });
  }

  const filePath = 'danh_sach_99_user.xlsx';
  await workbook.xlsx.writeFile(filePath);
  console.log(`Đã tạo thành công file: ${filePath}`);

}

automateImport();
