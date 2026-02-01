let userName; 
let nameBook;
let soNgayDaMuon;
let soNgayMuonGiaHanThem;
let soLanGiaHanKhongThanhCong = 0;
let soLanGiaHanThanhcong = 0;
while(true){
    let question = prompt("Có yêu cầu gia hạn mới không?(có/không)").toLowerCase().trim();
    if(question === "không"){
        break;
    }
    if(question !== "có"){
        console.log(`Vui lòng nhập có hoặc không`);
        continue;
    }
    userName = prompt("Tên bạn đọc");
    nameBook = prompt("Tên sách");
    soNgayDaMuon = parseInt(prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1)"));
    soNgayMuonGiaHanThem = parseInt(prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1)"));

    if(isNaN(soNgayDaMuon) || soNgayDaMuon < 1){
        console.log(`Nhập sai yêu cầu vui lòng nhập đúng số ngày mượn hiện tại`);
        continue;
    }else if(isNaN(soNgayMuonGiaHanThem) || soNgayMuonGiaHanThem < 1){
        console.log(`Nhập sai yêu cầu vui lòng nhập đúng số ngày muốn gia hạn thêm`);
        continue;
    }else{
        if(soNgayDaMuon + soNgayMuonGiaHanThem > 60){
            console.log(`Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa`);
            soLanGiaHanKhongThanhCong++;
        }else if(soNgayDaMuon > 45){
            console.log(`Không được gia hạn: Đã mượn quá lâu (>45 ngày)`);
            soLanGiaHanKhongThanhCong++;
        } else if (tongNgay <= 30) {
            console.log("Gia hạn thành công");
            soLanGiaHanThanhcong++;
        } else {
            console.log("Không được gia hạn");
            soLanGiaHanKhongThanhCong++;

        }
    }
}
console.log(`Số lần gia hạn thành công: ${soLanGiaHanThanhcong}`);
console.log(`Số lần gia hạn không thành công: ${soLanGiaHanKhongThanhCong}`);

