let soSachMat = 0;
let soSachHetHang = 0;
let sachTonKhoNhieu =0;
let sachTonKhoBt = 0;
while(true){
    let question = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)").toLowerCase().trim();
    if(question === "không"){
        break;
    }
    if(question !== "có"){
        console.log(`vui lòng nhập đúng yêu cầu đề bài có/không`);
        continue;
    }
    let maSach = prompt("Mã sách").trim();
    let nameBook = prompt("Tên sách").trim();
    let soLuongTrongKho = parseInt(prompt("Số lượng thực tế đang có trong kho (số nguyên ≥ 0)").trim());
    let tinhTrangSach = parseInt(prompt(`Tình trạng sách(Nhập số tương ứng)
        i.1 - Bình thường (có thể cho mượn)
       ii.2 - Mất (Không còn trong kho)`).trim());
    if(!maSach || !nameBook){
        console.log(`Nhập lại mã sách và tên sách đeee`);
        continue;        
    }
    if(isNaN(soLuongTrongKho)||soLuongTrongKho < 0){
        console.log(`Troll à số lượng ảo ma vậy`);
        continue;
    }
    if(tinhTrangSach !== 1 && tinhTrangSach !== 2){
        console.log(`Đã bảo chỉ được chọn 1 hoặc 2 thôi màaa`);
        continue; 
    }
    if(tinhTrangSach === 2){
        soSachMat++;
    }else if(tinhTrangSach === 1 && soLuongTrongKho === 0){
        soSachHetHang++;
    }else if(tinhTrangSach === 1 && soLuongTrongKho >= 10){
        sachTonKhoNhieu++;
    }else if(tinhTrangSach ===1 &&  (soLuongTrongKho >= 1 && soLuongTrongKho <= 9)){
        sachTonKhoBt++;
    }
}
console.log(`Tổng số sách đã kiểm kê: ${soSachMat + soSachHetHang + sachTonKhoBt + sachTonKhoNhieu} cuốn`);
console.log(`Số sách mất:${soSachMat} cuốn`);
console.log(`Số sách hết hàng:${soSachHetHang} cuốn`);

