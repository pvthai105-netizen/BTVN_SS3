let totalPhxKn = 0;
let knNgiemTrong = 0;
let knTrungBinh = 0;
let knNhe = 0;
let dexuatcaithien = 0;
let phanHoiTichCuc = 0;

while(true){
    let coknph = prompt(`Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)`).trim().toLowerCase();
    if(coknph === "không"){
        break;
    }
    if(coknph !== "có"){
        alert("Yêu cầu bro nhập có/không");
        continue;
    }
    totalPhxKn++;
    let userName = prompt(`Tên bạn đọc`).trim().toUpperCase();
    if(!userName){
        alert("Yêu cầu bro nhập tên");
        continue;
    }
    let uidthe = prompt("Mã thẻ bạn đọc (nếu có, có thể để trống)");
    let loaiph = parseInt(prompt(`Loại phản hồi (nhập số): 
   i. 1 = Phàn nàn / Khiếu nại 
  ii. 2 = Đề xuất cải thiện 
 iii. 3 = Phản hồi tích cực / Khen ngợi`).trim());

    if(isNaN(loaiph)|| (loaiph !== 1 && loaiph !== 2 && loaiph !== 3)){
        console.log(`Loại phản hồi phải nhập các lựa chọn 1, 2 ,3 `);
        continue;
    }
    let mucdonghiemtrong = null;
    if(loaiph === 1){
        mucdonghiemtrong = parseInt(prompt("Mức độ nghiêm trọng (chỉ áp dụng khi loại = 1, nhập số): 1 = Nhẹ (có thể xử lý nhanh) 2 = Trung bình 3 = Nghiêm trọng (cần báo cáo lãnh đạo)").trim()); 
        
        if (isNaN(mucdonghiemtrong) || mucdonghiemtrong < 1 || mucdonghiemtrong > 3) {
        console.log("Mức độ nghiêm trọng phải là 1, 2 hoặc 3");
        continue;
        }
    }
    if(loaiph === 1 && mucdonghiemtrong === 3){
        console.log(`Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng`);
        knNgiemTrong++;
    }else if (loaiph === 1 && mucdonghiemtrong === 2){
        console.log(`Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình`);
        knTrungBinh++;
    }else if(loaiph === 1 && mucdonghiemtrong === 1){
        console.log(`Xử lý ngay tại quầy - Khiếu nại nhẹ`);
        knNhe++;
    }else if(loaiph === 2){
        console.log(`Cảm ơn! Đề xuất đã được ghi nhận`);
        dexuatcaithien++;
    }else if(loaiph === 3){
        console.log(`Cảm ơn bạn đã phản hồi tích cực!`);
        phanHoiTichCuc++;
    }
}
console.log(`Tổng số phản hồi/khiếu nại đã xử lý: ${totalPhxKn}`);
console.log(`Số khiếu nại nghiêm trọng (mức 3): ${knNgiemTrong}`);
console.log(`Số khiếu nại trung bình (mức 2): ${knTrungBinh}`);
console.log(`Số khiếu nại nhẹ (mức 1): ${knNhe}`);
console.log(`Số đề xuất cải thiện: ${dexuatcaithien}`);
console.log(`Số phản hồi tích cực: ${phanHoiTichCuc}`);

