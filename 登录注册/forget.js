document.addEventListener('DOMContentLoaded', function () {
    const emailInput = document.getElementById('email');
    const messageDiv = document.querySelector('.message');
    const errorMessages = document.querySelectorAll('.error-message');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const sendEmailButton = document.getElementById('sendEmailButton');
    const goBackButton = document.getElementById('goBackButton');

    // 模拟发送验证码并显示弹窗
    function sendVerificationCode() {
        const enteredEmail = emailInput.value.trim();
        if (validateEmail(enteredEmail)) {
            // 在实际应用中，这里应该通过API请求发送验证码到用户的邮箱
            const generatedCode = Math.floor(100000 + Math.random() * 900000).toString(); // 生成随机6位数验证码
            console.log(`验证码已发送：${generatedCode}`); // 只用于测试，实际应删除或注释此行

            // 显示验证码已发送的消息
            messageDiv.textContent = '验证码已发送，请查收您的邮箱。';
            messageDiv.style.display = 'block';

            // 隐藏所有错误信息
            errorMessages.forEach(msg => msg.style.display = 'none');

            // 切换到步骤2
            step1.style.display = 'none';
            step2.style.display = 'block';
        } else {
            errorMessages[0].textContent = '请输入有效的邮箱地址';
            errorMessages[0].style.display = 'block';
        }
    }

    // 返回上一步
    function goBack() {
        step1.style.display = 'block';
        step2.style.display = 'none';
        messageDiv.style.display = 'none'; // 隐藏消息
    }

    // 邮箱格式验证函数
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // 监听邮箱输入框的变化来实时验证邮箱格式
    emailInput.addEventListener('input', function () {
        const isValid = validateEmail(emailInput.value);
        errorMessages[0].textContent = isValid ? '' : '请输入有效的邮箱地址';
        errorMessages[0].style.display = isValid ? 'none' : 'block';
    });

    // 阻止表单默认提交行为
    document.getElementById('forgotPasswordForm').addEventListener('submit', function (event) {
        event.preventDefault();
    });

    // 添加事件监听器而不是使用内联事件处理程序
    sendEmailButton.addEventListener('click', sendVerificationCode);
    goBackButton.addEventListener('click', goBack);
});