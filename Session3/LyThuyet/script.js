console.log(`Hello world`);

// vong lap biet truoc so lan lap
// for (Biến khởi tạo; Điều kiện; Update)
// biến khởi tạo không nhất thiết phải một biến
// áp dụng đc cả toán tử logic
// có thể khởi tạo biến i , j ngoài ngoặc
let i = 0,
    j = 0; 
for ( ; i < 10 && j == 0 ; ){
    console.log(`Hello world lần thứ ${i}`);
    i++;
}


//Vòng lặp không biết trước số lần lặp
let number = 0;
while (number <= 10) {
    if(number % 2 == 0){
        console.log(`${number} là số chẵn`);
    }
    number++;
}


let pass;
let count = 0;
while(pass != "123"){
    pass = prompt("Nhập mật khẩu của bạn");
    if(pass!="123"){
    console.log(`Nhập sai vui lòng nhập lại `);
    count++;
    }
    if(count == 3){
        break;
    }
}
if(count == 3){
    console.log("Hết cứu");
}else{
    console.log("Bạn đã nhập đúng");
}

do{
// bla bla
}while(count == 3);


for(let khu = 0; khu < 3; khu++){
    for(let ke = 0; ke < 5; ke++){
        let result = "";
        if(khu = 2 && ke == 3){
            result = "Có nobita ngồi";
        }
        console.log(`khu = ${khu + 1} - ke = ${ke + 1} (${result})`);
    }
}