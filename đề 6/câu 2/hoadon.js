//hàm lưu sản phẩm vào bảng
let sanpham={};
let listSanpham=[];

//khi click vào option thì lưu tên và giá tiền
$('.product').on('click', function(){
    let value=$('this').val();
    let [name, price]=value.split('|');
    savetoCart(name, parseFloat(price));
})
function savetoCart(name, price){
    //nếu đã có trong giỏ thì tăng số lượng lên 1
    if(sanpham[name]){
        sanpham[name].sl++;
    }
    else{
        sanpham[name]={
            name:name,
            price:price,
        }
    }
    //lưu giá trị của bảng tạm để chuyển trang còn dữ liệu
    let list=JSON.parse(localStorage.getItem('listSanpham')) || [];
    list.push(sanpham[name]);
    localStorage.setItem('listSanpham', JSON.stringify(list));

    renderCart();
}

function renderCart(){
    //lấy dữ liệu trong localstorage
    let listSanpham =JSON.parse(localStorage.getItem('listSanpham')) || [];
    let name=sanpham[name];
    let sl=sanpham[name].sl;
    let money=sanpham[name].price;
    let total=money*sl
    const table=$('#table tbody');
    table.empty();
    const newRow=(
        `
        <tr>
            <td>${ma}</td>
            <td>${name}</td>
            <td>${money}</td>
            <td>${sl}</td>
            <td><button onclick="deleteSanpham()">Xóa</button></td>
        </tr>`
    )
     table.append(newRow);
}