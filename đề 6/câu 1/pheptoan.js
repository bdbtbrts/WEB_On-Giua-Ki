//hàm tính toán
function Tinhtoan(){
    //lấy giá trị của 2 số hạng
    let sohang1=$('#firstNumberInput').val();
    let sohang2=$('#secondNumberInput').val();
    let ketqua=0;
    if($('#congSelected').is(':checked')){
        ketqua=parseFloat(sohang1)+parseFloat(sohang2);
    }
    else if($('#chiaSelected').is(':checked')){
        ketqua=sohang1/sohang2;
    }
    else if($('#truSelected').is(':checked')){
        ketqua=sohang1-sohang2;
    }

    else{
        ketqua=sohang1*sohang2;
    }

    //in ra
    $('#ketqua').val(ketqua);
}