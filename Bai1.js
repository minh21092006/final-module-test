var a=[];
var n=parseInt(prompt("Nhập số phần tử của mảng:"));
while(n<=0 || n>50 || isNaN(n)){
    n=parseInt(prompt("Nhập lại số phần tử của mảng:"));
}
for(var i=0;i<n;i++){
    a[i]=parseInt(prompt("Nhập phần tử thứ "+(i+1)+":"));
}
console.log("Mảng vừa nhập: ",a);
var result=0;
var cnt=0;
for(let val of a){
    if(val%3==0) {
        result+=val;
        cnt++;
    }
}
console.log("Trung bình cộng các số chia hết cho 3 là: ",result/cnt);