const loginForm = document.getElementById('loginForm');
const togglePass = document.getElementById('togglePass');
const passwordInput = document.getElementById('password');

// إظهار وإخفاء الباسورد
togglePass.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePass.classList.toggle('fa-eye-slash');
});

// الـ Validation عند الـ Submit
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = passwordInput.value;

    // مثال بسيط للتحقق (ممكن تعدليه)
    if (password.length < 6) {
        alert("Oops! Password is too short 🌸");
    } else {
        alert("Success! Welcome to your magical world, Asmaa! ✨");
        // هنا ممكن توجهيه لصفحة تانية
    }
});