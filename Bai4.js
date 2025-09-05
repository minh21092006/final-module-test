function person(stt,name,bd,address,salary,position){
    this.stt = stt;
    this.name = name;
    this.bd = bd;
    this.address = address;
    this.salary = salary;
    this.position = position;
}
let person1 = new person(1,"Nguyen Van A","01/03/2003","Hà Nội",5000,"Nhân viên");
let person2 = new person(2,"Nguyen Van B","05/12/1995","Hải Phòng",8000,"Trưởng phòng");
let person3 = new person(3,"Nguyen Van C","20/10/1990","Nam Định",10000,"Giám đốc");
let person4 = new person(4,"Nguyen Van D","15/06/1997","Thái Bình",12000,"Phó giám đốc");
let person5 = new person(5,"Nguyen Van E","30/09/1980","Ninh Bình",15000,"Nhân viên");
let arr = [person1,person2,person3,person4,person5];
var str="";
for(let i=0;i<arr.length;i++){
    str+=`<tr>
    <td>${arr[i].stt}</td>
    <td>${arr[i].name}</td>
    <td>${arr[i].bd}</td>
    <td>${arr[i].address}</td>
    <td>${arr[i].salary}</td>
    <td>${arr[i].position}</td>
    </tr>`;
}
document.getElementById("info").innerHTML=str;