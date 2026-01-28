// Giả lập dữ liệu lớn (Thay bằng mảng 32 người của bạn)
let userData = JSON.parse(localStorage.getItem('userData')) || [];
let currentPage = 1;
const rowsPerPage = 10; // Chỉ hiện 10 người mỗi trang cho mượt

function displayTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = "";
    
    let start = (currentPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;
    let paginatedItems = userData.slice(start, end);

    paginatedItems.forEach((user, index) => {
        let row = `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td class="p-2"><b>${user.name}</b></td>
                <td class="p-2 text-center">${user.dob}</td>
                <td class="p-2 text-center">
                    <span class="element-badge badge-${user.element.toLowerCase()}">${user.element}</span>
                </td>
                <td class="p-2 text-center score-high">${user.score}</td>
                <td class="p-2 text-center">
                    <button onclick="deleteUser(${start + index})" style="background:none; border:none; color:var(--red)"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    document.getElementById('pageInfo').innerText = `Trang ${currentPage} / ${Math.ceil(userData.length / rowsPerPage) || 1}`;
}

// Hàm chuyển trang mượt mà
function nextPage() {
    if (currentPage * rowsPerPage < userData.length) {
        currentPage++;
        displayTable();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayTable();
    }
}

// CHỐNG LIỆT CẢM ỨNG: Đảm bảo các sự kiện click hoạt động ngay lập tức
document.addEventListener('DOMContentLoaded', () => {
    displayTable();
    
    // Thêm passive listener để cuộn mượt hơn trên mobile
    window.addEventListener('touchstart', function() {}, {passive: true});
});
