//định nghĩa object sản phẩm
let product={};

//hàm lưu thông tin hàng vào bảng: gồm tên sản phẩm và giá
function savetoCart(name, price){           //đã được định nghĩa trong nút button
   //nếu sản phẩm đã có trong giỏ hàng
    if(product[name]){
        product[name].sl++;
    }
    else{
        product[name]={
        sl:1,
        price: price
    }
    }
    //gọi hàm thêm vào giỏ
    addtoCart();
}
//hàm thêm vào giỏ
function addtoCart(){
    const table=$('#table tbody');
    table.empty();
    //duyệt tất cả sản phẩm 
    for(let name in product){       
    let sl=product[name].sl;
    let total=sl*product[name].price;

    const newRow=
    `<tr>
        <td>${name}</td>
        <td>${sl}</td>
        <td>${total.toLocaleString()}</td>
        <td><button onclick="deleteProduct('${name}')">Delete</button></td>
    </tr>`;
    table.append(newRow);
}
}
//hàm xóa sản phẩm
function deleteProduct(name){

delete product[name];

addtoCart();

}
//sự kiện: nhấn nút thêm vào giỏ hàng thì thêm vào bảng gồm tên, giá tiền (đã code ở html chỗ onclick button)
