//hàm thêm kĩ năng
let listKynang=[];
function AddSkill(){
    //lấy giá trị của kĩ năng với mức độ
    let skill=$('#skillInput').val();
    let range=$('#rangeInput').val() || 0;      //range có thể bị rỗng
    let kynang={
        skill,
        range
    }
    //lưu giá trị của bảng tạm để chuyển trang còn dữ liệu
    let list=JSON.parse(localStorage.getItem('listKynang')) || [];
    list.push(kynang);
    localStorage.setItem('listKynang', JSON.stringify(list));

    //khi bấm thêm thì dữ liệu trong bảng 2 bị xóa
    $('#skillInput').val('');
    $('#rangeInput').val(0);

    //gọi hàm render kỹ năng để hiện ra màn hình
    renderSkill();
}

function renderSkill(){
    let user="";
    //lấy kỹ năng đã thêm từ local
    let listKynang =JSON.parse(localStorage.getItem('listKynang')) || [];

   
    //xem thông tin hiện ra là 1 chuỗi dữ liệu
    for(let i=0;i<listKynang.length;i++){
        let ski=listKynang[i];
        //hiển thị kỹ năng là thanh phần trăm giống mẫu
        user+=`
        <div>
            <p>${ski.skill}</p>
            <div style="width: 200px; background:#ccc; border-radius: 10px">
                <div style="width:${ski.range}%; background: green;border-radius: 10px; text-align: center ">${ski.range}%</div>
            </div>
        </div>
        `
    }
    
    //in ra màn hình
    $('#kynang').html(user);
}

//bấm vào nút đăng kí thì hiện ra trang nội dung đã điền trong form

function dangki(){
      let name=$('#nameInput').val();
      let add=$('#addInput').val();
      let email=$('#emailInput').val();
      let phone =$('#phoneInput').val();

    let ngdangki={
        name,
        add,
        email,
        phone
    }

    //lấy avatar: đọc file
    //đọc file để hiển thị ảnh (học thuộc)
    let file = $('#imgInput')[0].files[0];
    if(file){
        let reader = new FileReader();

        reader.onload = function(e){
            localStorage.setItem("avatar", e.target.result);
            localStorage.setItem('ngdangki', JSON.stringify(ngdangki));

            // 👉 chuyển trang sau khi xử lý xong
            window.location.href="CV.html";
        }

        reader.readAsDataURL(file);
    } else {
        localStorage.setItem("avatar", "");
        localStorage.setItem('ngdangki', JSON.stringify(ngdangki));
        window.location.href="CV.html";
    }
}

//sự kiện
$(document).ready(function(){
    let ngdangki = JSON.parse(localStorage.getItem('ngdangki'));
    let avatar = localStorage.getItem('avatar');

    //nếu có người dùng trong dữ liệu JSON thì in ra màn hình
    if(ngdangki){
        $('#name').text(ngdangki.name);
        $('#address').text(ngdangki.add);
        $('#email').text(ngdangki.email);
        $('#phone').text(ngdangki.phone);
    }

    //tương tự với avatar
    if(avatar){
        $('#avatar').attr('src', avatar);
    }
    renderSkill();
})

