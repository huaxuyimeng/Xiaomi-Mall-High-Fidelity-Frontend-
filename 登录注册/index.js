document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('loginForm');
    const usernameOrEmailInput = document.getElementById('usernameOrEmail');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.querySelector('.error-message');

    // 设置默认的初始账号和密码组合
    const defaultUsernameOrEmail = 'admin@123.com';
    const defaultPassword = 'Admin123';

    // 假设正确的账号和密码组合（实际应用中应从服务器端验证）
    const validCredentials = {
        [defaultUsernameOrEmail]: defaultPassword
    };

    // 可选：在页面加载时自动填充默认账号和密码（仅用于开发或测试环境）
    if (window.location.href.includes('debug=true')) { // 仅当URL包含特定参数时自动填充
        usernameOrEmailInput.value = defaultUsernameOrEmail;
        passwordInput.value = defaultPassword;
    }

    function validateLogin() {
        const enteredUsernameOrEmail = usernameOrEmailInput.value.trim();
        const enteredPassword = passwordInput.value;

        if (validCredentials[enteredUsernameOrEmail] === enteredPassword) {
            // 登录成功，跳转到主页或其他页面
            window.location.href = '../主页/xiaomishancheng.html'; // 替换为目标页面的URL
            return true;
        } else {
            errorMessage.textContent = '账号或密码不正确';
            errorMessage.style.display = 'block';
            return false;
        }
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault(); // 阻止默认提交行为

        if (validateLogin()) {
            // 如果验证通过，可以允许默认提交行为或者使用JavaScript跳转
            // 这里我们已经手动处理了跳转，所以不需要再执行默认提交行为
        }
    });

    // 清除错误信息当用户开始编辑输入框时
    [usernameOrEmailInput, passwordInput].forEach(input => {
        input.addEventListener('input', function () {
            errorMessage.style.display = 'none';
        });
    });
});