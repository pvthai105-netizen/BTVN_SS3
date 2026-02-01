let bookSuccess = 0;
let bookRefuse = 0;
let bookWait = 0;
let totalBook = 0;
while(true){
    let yeucaudattruoc = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase();
    
    if(yeucaudattruoc === "không"){
        break;
    }
    if(yeucaudattruoc !== "có"){
        alert("Nhập đúng đeee!!!");
        continue;
    }
    totalBook++;
    let userName = prompt("Tên bạn đọc").trim().toUpperCase();
    let uidBook = prompt ("Mã sách bạn đọc muốn đặt trước").trim();
    let nameBook = prompt("Tên sách").trim();
    let songaydukien = parseInt(prompt("Số ngày dự kiến chờ").trim());
    let uutien = parseInt(prompt(`Ưu tiên (Nhập số)
    i. 1 = Sinh viên bình thường 
   ii. 2 = Giảng viên/Nghiên cứu sinh 
  iii. 3 = Nhân viên thư viện / Đặc cách`).trim());
  if(isNaN(songaydukien)||songaydukien < 1){
    console.log(`Số ngày dự kiến nhập sai kìaaa!`);
    continue;        
  }
  if(isNaN(uutien)||(uutien !== 1 && uutien !== 2 && uutien !== 3)){
    console.log(`Ưu tiên phải nhập các lựa chọn 1, 2 ,3 `);
    continue;
  }
  if(songaydukien > 45){
    console.log(`Từ chối: Thời gian chờ quá lâu (>45 ngày`);   
    bookRefuse++;
  }else if(uutien === 3){
    console.log(`Đặt trước thành công - Ưu tiên cao nhất`);
    bookSuccess++;
  }else if(uutien === 2 && songaydukien <= 30){
    console.log(`Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu`);
    bookSuccess++;
  }else if(uutien === 1 && songaydukien <= 21){
    console.log(`Đặt trước thành công!`);
    bookSuccess++;
  }else{
    console.log(`Đặt trước tạm thời - Chờ xét duyệt thêm`);
    bookWait++;
  }
}
console.log(`Tổng số yêu cầu đã xử lý: ${totalBook}`);
console.log(`Số yêu cầu được đặt trước thành công: ${bookSuccess}`);
console.log(`Số yêu cầu bị từ chối:${bookRefuse}`);
console.log(`Số yêu cầu chờ xét duyệt:${bookWait}`);


