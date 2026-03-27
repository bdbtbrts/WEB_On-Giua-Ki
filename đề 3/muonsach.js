let count=1;    //đã có sẵn 1 sách ban đầu
//hàm thêm sách mượn
function addmorebook(){
    //thêm sách để mượn (append)
    $('#books').append(
        `
        <select class="bookname">
        <option value="Nexus|7">Nexus</option>
        <option value="Bố già|7">Bố già</option>
        <option value="Số đỏ|7">Số đỏ</option>
        <option value="Rừng Na Uy|14">Rừng Na Uy</option>
        <option value="Xứ cát|14">Xứ cát</option>
        <option value="Gió đầu mùa|14">Gió đầu mùa</option>
        </select>
        `);
    count++;

     if(count>3){
        alert('Mượn tối đa 3 cuốn thôi nha')
        return;
    }
}

//tạo mảng rỗng gồm các phiếu mượn (hiển thị khi ấn nút thêm)
let listPhieu=[];
//hàm thêm sách vào phiếu mượn
function addtoForm(){
    //lấy giá trị của tên độc giả, số điện thoại, tên sách...
    let name=$('#nameInput').val();
    let phone=$('#phoneInput').val();
    let note=$('#note').val();
    let date=$('#dateInput').val();
    //riêng book là 1 mảng gồm tên sách_hạn mượn (tạo mảng thay vì object vì nó nằm trên 1 hàng)
    let book=[];

    //duyệt tất cả sách trong phần select
    $('.bookname').each(function(){
        //lấy giá trị của option đang chọn (là 1 chuỗi gồm tên sách và hạn mượn) gán cho biến value
        let value=$(this).val();    
        let arr=value.split('|'); 
        //thêm chuỗi vào mảng books, mỗi phần tử của mảng là 1 object, 1object gồm 2 phần là phần tử thứ 1 của chuỗi (title), phần tử thứ 2 của chuỗi (days)
        book.push({
            title: arr[0],
            days: arr[1]
        })
    })

    //tạo object data để lưu dữ liệu phiếu mượn
    let data={
        name:name,
        phone:phone,
        book:book,
        note:note,
        date:date
    }

    //lưu dữ liệu vào local storage để khi chuyển trang dữ liệu không bị mất
    let list=JSON.parse(localStorage.getItem('listPhieu')) || [];
    list.push(data);
    localStorage.setItem('listPhieu', JSON.stringify(list));

    //gọi hàm hiển thị danh sách
    renderList();
}

//hàm renderList: lấy danh sách, duyệt từng người, in ra màn hình
function renderList(){
    //lấy dữ liệu trong localstorage
    let listPhieu = JSON.parse(localStorage.getItem('listPhieu')) || [];
    let info="";

    for(let i=0;i<listPhieu.length;i++){
        let sach=listPhieu[i];

        //thêm tên độc giả dạng link vào chuỗi info
        info+= "<a href='#' onclick='viewDetail("+i+")'>"+sach.name+"</a><br>"
        //thêm ngày mượn vào chuỗi info
        info+="Ngày mượn: "+sach.date+"<br>";
        //duyệt từng cuốn sách được thêm (mảng book ở trên) và in ra tên của từng cuốn
        for(let j=0;j<sach.book.length;j++){
            info+= "Sách: "+sach.book[j].title+"<br>";
        }
        info+="<br>";
    }
    //in ra màn hình
    $('#list').html(info);
}

//hàm click vào tên độc giả thì chuyển qua trang thông tin mượn
function viewDetail(index){
    let list = JSON.parse(localStorage.getItem('listPhieu'));

    // lấy đúng phiếu mượn được click
    let data = list[index];

    // lưu riêng phiếu này
    localStorage.setItem('phieuMuon', JSON.stringify(data));

    // chuyển trang
    window.location.href = "thongtinmuon.html";
}
function reset(){
    location.reload();
}