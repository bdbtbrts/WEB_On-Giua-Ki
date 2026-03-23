//hàm tính lương tháng
function Tinhluongthang(){
    //lấy giá trị của lương với hệ số lương
    let luong=$('#luongInput').val();       //đang ở string
    let heso=$('#hesoInput').val();        
    let luongthang=parseInt(luong)*parseFloat(heso);
    $('#luongthang').text(luongthang.toLocaleString());
}