let pass;
let count = 0;

while (pass !== "admin123") {
    pass = prompt(`Nhập mật khẩu của bro`).trim().toLowerCase();

    if (pass !== "admin123") {
        console.log(`Nhập sai rồi, nhập lại đê`);
        count++;
    }
    if (count === 3) {
        break;
    }
}
if (count === 3) {
    console.log(`Hết cứu - Hệ thống bị khóa`);
} else {
    console.log(`Bingoooo - Đăng nhập thành công`);
    do {
        let chucnang = parseInt(prompt(`Chọn chức năng:
1 - Nhập lô sách mới
2 - Vẽ sơ đồ kệ sách
3 - Thoát`).trim());
        if (isNaN(chucnang) || chucnang < 1 || chucnang > 3) {
            console.log(`Yêu cầu nhập đúng chức năng`);
            continue;
        }
        if (chucnang === 1) {
            let tongtien = 0;
            let adminQues = parseInt(prompt(`Bạn muốn nhập bao nhiêu cuốn sách?`).trim());
            if (isNaN(adminQues) || adminQues <= 0) {
                console.log(`Số lượng sách không hợp lệ`);
                continue;
            }
            for (let i = 1; i <= adminQues; i++) {
                let giatien = parseInt(prompt(`Giá tiền cuốn sách thứ ${i}`));
                if (isNaN(giatien) || giatien <= 0) {
                    console.log(`Lỗi giá - bỏ qua cuốn này`);
                    continue;
                }
                tongtien += giatien;
            }
            console.log(`Tổng giá trị của lần nhập kho này: ${tongtien}`);
        } else if (chucnang === 2) {
            for (let khu = 0; khu < 3; khu++) {
                for (let ke = 0; ke < 5; ke++) {
                    let result = "";
                    if (khu === 1 && ke === 2) {
                        result = "Đang sửa chữa";
                    }
                    console.log(`Khu ${khu + 1} - Kệ ${ke + 1} - (${result})`);
                }
            }
        } else {
            console.log(`Hẹn gặp lại`);
            break;
        }
    } while (true);
}
