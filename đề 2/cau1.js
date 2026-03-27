//hàm lưu vào giỏ hàng
//tạo object rỗng
let book = JSON.parse(localStorage.getItem("cart")) || {};
function savetoCart(name, price){       //gọi hàm lúc cài nút button bên html
    //nếu chưa có trong giỏ hàng 
    if (book[name]){
        book[name].sl++;
    }
    //nếu đã tồn tại trong giỏ
    else{
        book[name]={
            sl:1,
            price: price
        }
    }
     //lưu vào bộ nhớ trình duyệt
    localStorage.setItem("cart", JSON.stringify(book));

    alert("Đã thêm vào giỏ hàng");
    
}

//hàm mở giỏ hàng
function openCart(){
    window.location.href="giohang.html";
}

//hàm thêm vào giỏ hàng
function addtoCart(){
    book = JSON.parse(localStorage.getItem("cart")) || {};
    //gọi id bảng và body của bảng
    let table=$('#table tbody');
    table.empty();
    //duyệt các sản phẩm
    let total=0;
    for(let name in book){
        //khi thêm vào bảng thì có tiền với số lượng thay đổi
        let sl=book[name].sl;
        let price=book[name].price;
        let money=sl*price;
        total+=money;
        let newRow=`
        <tr>
                <td>${name}</td>
                <td>${price}</td>
                <td>${sl}</td>
                <td>${money}</td>
                <td><button onclick="deleteBook('${name}')">Xóa</button></td>
        </tr>
        `
        table.append(newRow);
    }
    //gọi id total để hiển thị tổng tiền lên bảng
        $('#total').text(total);
}
//hàm xóa sách
function deleteBook(name){
    delete book[name];
    //cập nhật bảng
    addtoCart();
    localStorage.setItem("cart", JSON.stringify(book));
}
//mỗi lần thay đổi số lượng thì tiền & tổng tiền thay đổi
function updateMoney(name, value){
    book[name].sl=parseInt(value);          //số lượng hiện tại của sách là giá trị mới vừa nhập trong text box
    //cập nhật bảng
    addtoCart();
}