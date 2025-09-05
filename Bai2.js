function sohoanhao(n){
    var sum=0;
    for(var i=1;i<=n/2;i++){
        if(n%i==0) sum+=i;
    }
    if(sum==n) return true;
    return false;
}
var n=parseInt(prompt("Nhập số cần kiểm tra: "));
if(sohoanhao(n)) console.log("True");
else console.log("False");
