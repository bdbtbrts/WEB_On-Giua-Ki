//hàm thêm kinh nghiệm làm việc (khi nhấn nút thêm)
//tạo mảng kinh nghiệm để lưu các kinh nghiệm
let listKinhnghiem=[];
function addKinhnghiem(){
//lấy giá trị của từng hàng
    let vitri=$('#vitrijobInput').val();
    let fromDate=$('#fromDate').val();
    let toDate=$('#toDate').val();
    let mota=$('#Mota').val();
    let exper={
        vitri:vitri,
        fromDate:fromDate,
        toDate: toDate,
        mota:mota
    }

    //lưu giá trị của bảng tạm để chuyển trang còn dữ liệu
    let list=JSON.parse(localStorage.getItem('listKinhnghiem')) || [];
    list.push(exper);
    localStorage.setItem('listKinhnghiem', JSON.stringify(list));

    //sau khi bấm thêm thì xóa dữ liệu chỗ kinh nghiệm để nhập cái khác
    $('#vitrijobInput').val('');
    $('#fromDate').val('');
    $('#toDate').val('');
    $('#Mota').val('');
}

//hàm renderKinhnghiem: lấy list kinh nghiệm, duyệt theo từng kinh nghiệm và in ra màn hình
function renderKinhnghiem(){
    //lấy dữ liệu trong localstorage
    let listKinhnghiem =JSON.parse(localStorage.getItem('listKinhnghiem')) || [];
    let kn="";
    for(let i=0;i<listKinhnghiem.length;i++){
        let ex=listKinhnghiem[i];

        //thêm các thông tin vào chuỗi kn
        kn+=ex.vitri+"<br>"
        kn+=ex.fromDate +"-"+ex.toDate+"<br>"
        kn+=ex.mota+"<br>"
        kn+="<br>"
    }
    //in ra màn hình
    $('#kinhnghiem').html(kn);
}
//bấm vào nút đăng kí thì chuyển qua trang CV kèm theo thông tin đã điền trong form
function dangki(){
    let name= $('#nameInput').val();
    let address=$('#addInput').val();
    let phone=$('#phoneInput').val();
    let email=$('#emailInput').val();
    let job =$('#jobInput').val();

    let user={
        name:name,
        address:address,
        phone: phone,
        email: email,
        job: job
    }

    //đọc file để hiển thị ảnh (học thuộc)
    let file = $('#fileInput')[0].files[0];
    if(file){
        let reader = new FileReader();

        reader.onload = function(e){
            localStorage.setItem("avatar", e.target.result);
            localStorage.setItem('user', JSON.stringify(user));

            // 👉 chuyển trang sau khi xử lý xong
            window.location.href="mauCV.html";
        }

        reader.readAsDataURL(file);
    } else {
        localStorage.setItem("avatar", "");
        localStorage.setItem('user', JSON.stringify(user));
        window.location.href="mauCV.html";
    }
}


$(document).ready(function(){
    let user = JSON.parse(localStorage.getItem('user'));
    let avatar = localStorage.getItem('avatar');

    if(user){
        $('#name').text(user.name);
        $('#job').text(user.job);
        $('#address').text(user.address);
        $('#phone').text(user.phone);
        $('#email').text(user.email);
    }

    if(avatar){
        $('#avatar').attr('src', avatar);
    }

    renderKinhnghiem(); 
});