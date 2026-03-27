//sự kiện: nhấn nút tính tiền, gọi hàm tính tiền
//hàm tính tiền
function Tinhtien(){
    let sp=$('#sanphamInput').val();
    let sotien=$('#tienInput').val();
    let tongtien;
    let khuyenmai=$('#khuyenmaiInput').is(':checked');
    if(khuyenmai){
        tongtien=0.9*sp*sotien;
    }
    else tongtien=sp*sotien;
    $('#tongtienTitle').show();
    $('#tongtienOutput').text("Tổng tiền: "+ tongtien+" đồng");
}
$(document).ready(function(){
    $('#tinhtienButton').on('click',function(){
        Tinhtien();
    });
    
})