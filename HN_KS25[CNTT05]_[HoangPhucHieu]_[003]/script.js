let players = [
    {id:1, name:"Hieu", age:25, position:"tiền đạo", transfer:200, weakfoot:3},
    {id:2, name:"Thuy", age:27, position:"tiền vê", transfer:300, weakfoot:2},
    {id:3, name:"Hoàng", age:28, position:"hậu vệ", transfer:400, weakfoot:5},
    {id:4, name:"Văn", age:29, position:"thủ môn", transfer:100, weakfoot:1},
    {id:5, name:"Beckham", age:30, position:"trung vệ ", transfer:500, weakfoot:4},


];

function showAll(){
        if(students.length === 0){
        alert("No record found");
        return;
    }
    alert("Student List:");
    for(let i = 0; i < students.length; i++){
        alert(
            "ID: " + students[i].id +
            " | Name: " + students[i].name +
            " | Age: " + students[i].age +
            " | GPA: " + students[i].gpa +
            " | Status: " + students[i].status
        );
    }
    alert("Total: " + students.length + " students");
}
 
 

function addPlayer(){
    let id = +prompt("Nhập id:");
    if(players.some(p=>p.id===id)){alert("Id đã tồn tại");return;}
    let name = prompt("Nhập tên:");
    if(players.some(p=>p.name.toLowerCase()===name.toLowerCase())){alert("Cầu thủ đã có");return;}
    let age = +prompt("Nhập tuổi:");
    if(age<16||age>41){alert("Tuổi không hợp lệ");return;}
    let position = prompt("Nhập vị trí:");
    let validPos = ["tiền đạo","hậu vệ","tiền vệ","thủ môn"];
    if(!validPos.includes(position)){alert("Vị trí không hợp lệ");return;}
    let transfer = +prompt("Nhập giá trị chuyển nhượng:");
    if(transfer<=0){alert("Giá trị không hợp lệ");return;}
    let weakfoot = +prompt("Nhập chân không thuận (0-5):");
    if(weakfoot<0||weakfoot>5){alert("Chân không thuận không hợp lệ");return;}
    players.push({id,name,age,position,transfer,weakfoot});
    alert("Thêm thành công");
}

function deletePlayer(){
    let name = prompt("Nhập tên cầu thủ muốn xóa:");
    let index = players.findIndex(p=>p.name.toLowerCase()===name.toLowerCase());
    if(index===-1){alert("Không tồn tại");return;}
    let confirmDel = prompt("Xác nhận xóa? yes/no");
    if(confirmDel.toLowerCase()==="yes"){players.splice(index,1);alert("Đã xóa");}
}

function updatePlayer(){
    let id = +prompt("Nhập id cầu thủ cần cập nhật:");
    let player = players.find(p=>p.id===id);
    if(!player){alert("Không tồn tại");return;}
    player.age = +prompt("Nhập tuổi mới:");
    if(age<16||age>41){alert("Tuổi không hợp lệ");return;}
    player.transfer = +prompt("Nhập giá trị chuyển nhượng mới:");
    player.weakfoot = +prompt("Nhập chân không thuận mới (0-5):");
    if(weakfoot<0||weakfoot>5){alert("Chân không thuận không hợp lệ");return;}
    alert("Cập nhật thành công");
}

function findPlayer(){
    let name = prompt("Nhập tên cầu thủ:");
    let found = players.filter(p=>p.name.toLowerCase()===name.toLowerCase());
    if(found.length===0){alert("Không tìm thấy");}
    else{console.log(found);}
}

function filterPlayer(){
    let pos = prompt("Nhập vị trí cần lọc:");
    let list = players.filter(p=>p.position===pos);
    console.log(list);
    let total = list.reduce((sum,p)=>sum+p.transfer,0);
    alert("Tổng giá trị chuyển nhượng vị trí "+pos+" là: "+total);
}

function sortPlayer(){
    let byTransfer = [...players].sort((a,b)=>b.transfer-a.transfer);
    console.log("Sắp xếp theo giá trị:",byTransfer);
    let byAge = [...players].sort((a,b)=>a.age-b.age);
    console.log("Sắp xếp theo tuổi:",byAge);
}

function statistic(){
    alert("Tổng số cầu thủ: "+players.length);
    let avgAge = players.reduce((s,p)=>s+p.age,0)/players.length;
    alert("Tuổi trung bình: "+avgAge);
}

let choice;
const running=true;
while(running){
    choice= +prompt(`Quản lí đội hình cầu thủ ngoại hạng anh
1.Xem toàn bộ danh sách cầu thủ 
2.Thêm cầu thủ mới 
3.Xóa cầu thủ 
4.Cập nhật thông tin cầu thủ 
5.Tìm kiếm cầu thủ 
6.Lọc cầu thủ theo vị trí + tổng giá trị chuyển nhượng vị trí
7.Sắp xếp cầu thủ
8.Thống kê đội bóng 
0.Thoát chương trình 
Mời nhập lựa chọn của bạn:`);

    switch(choice){
        case 1: showAll(); break;
        case 2: addPlayer(); break;
        case 3: deletePlayer(); break;
        case 4: updatePlayer(); break;
        case 5: findPlayer(); break;
        case 6: filterPlayer(); break;
        case 7: sortPlayer(); break;
        case 8: statistic(); break;
        case 0: alert("Goodbye");
        running =false;
        ; break;
    }
    if(choice===0) break;
    
};


