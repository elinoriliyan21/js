const loginButton = document.getElementById('loginButton');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const resultEl = document.getElementById('result');

loginButton.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === 'admin' && password === '1234') {
        resultEl.textContent = 'ACCESS DENIED';
        resultEl.classList.remove('error');
        resultEl.classList.add('success');
    } else {
        resultEl.textContent = 'Невалидно потребителско име или парола.';
        resultEl.classList.remove('success');
        resultEl.classList.add('error');
    }
});
