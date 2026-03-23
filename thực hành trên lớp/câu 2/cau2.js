//hàm tính tiền
function Tinhtien(){
    let list=[];
    let total=0;
    //lấy giá trị của món ăn đc chọn
    $('.food option:selected').each(function(){
        let value=$(this).val();
        let arr=value.split('|');
        let monan=arr[0];
        let giaan=parseInt(arr[1]);
        list.push({monan, giaan});
        total+=giaan;
    })
    if($('#bandemInput').is(':checked')){
        total=total*1.1;
    }

    //đồ uống: làm tương tự
    let listuong=[];
    let totaluong=0;
    $('.drink option:selected').each(function(){
        let value1=$(this).val();
        let arr1=value1.split('|');
        let monuong=arr1[0];
        let giauong=parseInt(arr1[1]);
        listuong.push({monuong, giauong});
        totaluong+=giauong;
    })
     if($('#bandemInput').is(':checked')){
        totaluong=totaluong*1.1;
    }

    //gọi hàm render để hiển thị giá
    renderList(list,listuong);
}

function renderList(list,listuong, total,totaluong){
    $('#table2').show();
    let max=Math.max(list.length, listuong.length)
    //thêm dòng vào món ăn
        for(let i=0;i<max;i++){
             $('#table2').append(
        `
        <tr>
                <td>${list[i].monan}</td>
                <td>${list[i].giaan.toLocaleString()}</td>
                <td>${listuong[i].monuong}</td>
                <td>${listuong[i].giauong.toLocaleString()}</td>
            </tr>,
        `    
             )
        }    
}