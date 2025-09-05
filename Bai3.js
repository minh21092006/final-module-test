function days(month){
    var m = parseInt(month.split("/")[0]);
    if (m == 1 || m == 3 || m == 5 || m == 7 || m == 8 || m == 10 || m == 12){
        console.log("Tháng " + "có 31 ngày");
    } 
    else if (m == 4 || m == 6 || m == 9 || m == 11){
        console.log("Tháng " + "có 30 ngày");
    } 
    else {
        var y = parseInt(month.split("/")[1]);
        if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0){
            console.log("Tháng " + "có 29 ngày");
        } 
        else console.log("Tháng " + "có 28 ngày");
    }
}
var month = prompt("Nhập tháng,năm (MM/YYYY): ");
var check = /^(0[1-9]|1[0-2])\/\d{4}$/;
while(!check.test(month)){
    month = prompt("Nhập lại tháng,năm (MM/YYYY): ");
}
days(month);