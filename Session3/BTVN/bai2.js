let returnBook = parseInt(prompt(`Hôm nay có bao nhiêu lượt trả sách:`));
let soLuotMuon = 0;
if(isNaN(returnBook)||returnBook <= 0){
    console.log(`Vui lòng nhập đúng yêu cầu`);
}else{
    for(let i = 1 ; i <= returnBook ; i++){
        console.log(`Lượt trả thứ ${i}`);
        let userName = prompt(`Tên người trả (lượt thứ ${i})`);
        let nameBook = prompt(`Tên sách (lượt ${i})`);
        let soNgay;
        while(true){
            soNgay = parseInt(prompt(`Số ngày mượn thực tế của ${userName}`));
            if(!isNaN(soNgay) && soNgay >= 1 ){
                break;
            }else{
                alert("Nhập số ngày phải >= 1");
            }    
            }
            if(soNgay <= 14){
                console.log("Trả đúng hạn");
            }else{
                soLuotMuon++;
             if (soNgay <=21 ){
                console.log(`${userName}: Trả muộn nhẹ (15-21 ngày)`);           
             }else {
                console.log(`${userName}: Quá hạn nghiêm trọng (>21 ngày)`);
             }
        }
    }
}

console.log(`Tổng số lượt trả sách: ${returnBook}`);
console.log(`Số lượt trả muộn(>=15 ngày): ${soLuotMuon}`);
