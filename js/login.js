const form = document.getElementById('loginForm')
const loginMessage = document.getElementById('loginMessage')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const email = form.querySelector('input[type="email"]').value.trim().toLowerCase()
    const password = form.querySelector('input[type="password"]').value

    if (!email || !password) {
        return showMessage('Эй, все поля быстро запполнил', 'red')
    }

    if (!validateEmail(email)){
        return showMessage('Введите корректный Email', 'red')
    }

    if (password.length < 6) {
        return showMessage('Пароль должен иметь 6 символов или больше', 'red')
    }

    const users = JSON.parse(localStorage.getItem("users"))|| [];
    const user = users.find(
        (user) => user.email === email && user.password === password
    );
    if (!user) {
        return showMessage("Невурный пароль или имейл", "red")
    }
    if (user.password != password) {
        return showMessage("Неверный пароль", "reg") 
    }

    localStorage.setItem(
        "currentUser",
        JSON.stringify({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
        })
    );
    showMessage("Вход выполнен успешно", "green");

    setTimeout (() => {
        window.location.href = "dashboard.html";

    }, 1500);


});
function showMessage(text, color) {
    loginMessage.textContent  = text;
    loginMessage.style.color = color;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}