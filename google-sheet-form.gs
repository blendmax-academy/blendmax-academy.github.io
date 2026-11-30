/**
 * Nhận form "Giữ chỗ" của trang khoá học BlendMax và ghi vào Google Sheet.
 *
 * Cách cài (5 phút):
 * 1. Tạo một Google Sheet mới, đặt tên ví dụ "Dang ky BlendMax K1".
 * 2. Trong Sheet: Tiện ích mở rộng > Apps Script. Xoá code mẫu, dán toàn bộ file này, bấm Lưu.
 * 3. Bấm Triển khai > Tuỳ chọn triển khai mới > loại "Ứng dụng web".
 *      Thực thi dưới dạng: Tôi.   Người có quyền truy cập: Bất kỳ ai.
 *    Bấm Triển khai, cấp quyền, rồi chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec).
 * 4. Mở index.html, tìm CONFIG, dán URL đó vào formEndpoint: "https://script.google.com/macros/s/.../exec".
 * 5. Điền thử form trên trang: một dòng mới sẽ hiện trong Sheet.
 */
const HEADERS = ["Thời gian", "Họ tên", "Điện thoại", "Email", "Phần mềm", "Mục tiêu", "Nguồn (UTM)", "Trang giới thiệu"];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { d = e.parameter || {}; }
  if (d.website) return ContentService.createTextOutput("ok");            // ô chống bot có chữ: bỏ qua
  sheet.appendRow([
    new Date(), d.name || "", "'" + (d.phone || ""), d.email || "",
    d.software || "", d.mode || "", d.utm || "", d.ref || ""
  ]);
  return ContentService.createTextOutput("ok");
}
