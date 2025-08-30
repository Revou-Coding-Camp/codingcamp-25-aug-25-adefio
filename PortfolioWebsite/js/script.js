// Menjalankan kode setelah seluruh konten halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Logika untuk Sapaan Selamat Datang (hanya berjalan jika elemen #welcome-text ada)
    const welcomeTextElement = document.getElementById('welcome-text');
    if (welcomeTextElement) {
        const userName = prompt("Please enter your name:", "Guest");
        if (userName) {
            welcomeTextElement.textContent = `Hi, ${userName}!`;
        }
    }

});

// 2. Logika untuk Validasi dan Menampilkan Nilai Form
function validateForm() {
    // Mengambil nilai dari setiap input
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    // Validasi sederhana: pastikan tidak ada yang kosong
    if (name === "" || email === "" || phone === "" || message === "") {
        alert("All fields must be filled out!");
        return false; // Mencegah form untuk submit
    }
    
    // Menampilkan nilai yang di-submit
    const resultContainer = document.getElementById('form-result');
    resultContainer.innerHTML = `
        <h3>Thank you for your message!</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
    `;

    // Mencegah form mengirim data ke server (sesuai instruksi "show value")
    return false;
}