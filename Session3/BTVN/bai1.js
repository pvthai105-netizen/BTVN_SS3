let luotmuonsach = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
if(isNaN(luotmuonsach) || luotmuonsach <0){
    console.log(`Vui lòng nhập đúng yêu cầu`);
}else{
    for (let i = 1; i <= luotmuonsach; i++) {
    console.log(`Lượt mượn thứ ${i}`);
    let userName =  prompt(`Tên nguoi mượn (lượt ${i})`);
    let nameBook = prompt(`Tên sách (lượt ${i})`);
    let songaymuon = parseInt(prompt(`Số ngày mượn(từ 1-30 ngày)`));
    if (songaymuon > 14) {
        console.log(`Người mượn : ${userName}`);
        console.log(`Sách :${nameBook}`);
        console.log(`Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)`);
    }else{
        console.log(`Người mượn : ${userName}`);
        console.log(`Sách :${nameBook}`);
        console.log(`Mượn thành công`);
    }
}
}
console.log(`Tổng số lượt mượn ${luotmuonsach}`);
