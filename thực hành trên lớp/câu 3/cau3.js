//hàm hiện ngày giờ
function getCurrentDateTime(){
    const now= new Date();
    const date=now.toLocaleDateString('vi-VN',{
        weekday:'long',
        year:'numeric',
        month: '2-digit',
        day:'2-digit'
    });
    const time= now.toLocaleTimeString();
    document.getElementById('submitTime').innerText=date+", "+time;

}

window.onload=function(){
    getCurrentDateTime();
}