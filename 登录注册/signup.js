document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('forgotPasswordForm');
    const emailInput = document.getElementById('email');
    const verificationCodeInput = document.getElementById('verificationCode');
    const newPasswordInput = document.getElementById('newPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const errorMessages = document.querySelectorAll('.error-message');
    const messageDivs = document.querySelectorAll('.message');

    let generatedCode = '';

    function showStep(stepId) {
        document.querySelectorAll('.step').forEach(step => step.style.display = 'none');
        document.getElementById(stepId).style.display = 'block';
        document.getElementById(stepId).classList.add('active');
    }

    // 模拟发送验证码并显示弹窗
    function sendVerificationCode() {
        const enteredEmail = emailInput.value.trim();
        if (validateEmail(enteredEmail)) {
            // 如果是特殊认可的邮箱，直接通过
            if (enteredEmail.toLowerCase() === 'admin@123.com') {
                messageDivs[0].textContent = '已认可邮箱 "Admin@123.com"，验证码已发送，请查收您的邮箱。';
                messageDivs[0].style.display = 'block';

                // 直接模拟验证码发送成功
                generatedCode = Math.floor(100000 + Math.random() * 900000).toString(); // 生成随机6位数验证码
                console.log(`验证码已发送：${generatedCode}`);
                alert(`验证码已发送：${generatedCode}`);
                // 设置短暂延迟后切换到步骤2
                setTimeout(() => {
                    showStep('step2');
                    messageDivs[0].style.display = 'none'; // 隐藏消息
                }, 3000); // 延迟3秒
            } else {

                generatedCode = Math.floor(100000 + Math.random() * 900000).toString(); // 生成随机6位数验证码
                console.log(`验证码已发送：${generatedCode}`);
                alert(`验证码已发送：${generatedCode}`);
                // 显示验证码已发送的消息
                messageDivs[0].textContent = '验证码已发送，请查收您的邮箱。';
                messageDivs[0].style.display = 'block';

                // 设置短暂延迟后切换到步骤2
                setTimeout(() => {
                    showStep('step2');
                    messageDivs[0].style.display = 'none'; // 隐藏消息
                }, 3000); // 延迟3秒
            }
            errorMessages.forEach(msg => msg.style.display = 'none'); // 隐藏所有错误信息
        } else {
            errorMessages[0].textContent = '请输入有效的邮箱地址';
            errorMessages[0].style.display = 'block';
        }
    }

    // 验证验证码
    function verifyCode() {
        const enteredCode = verificationCodeInput.value.trim();
        if (enteredCode === generatedCode) {
            showStep('step3');
            errorMessages.forEach(msg => msg.style.display = 'none'); // 隐藏所有错误信息
        } else {
            errorMessages[1].textContent = '验证码不正确';
            errorMessages[1].style.display = 'block';
        }
    }

    // 重置密码
    function resetPassword() {
        const newPassword = newPasswordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        if (newPassword !== confirmPassword) {
            errorMessages[2].textContent = '两次输入的密码不一致';
            errorMessages[2].style.display = 'block';
            return;
        }


        alert('密码重置成功！');
        // 重置表单并返回第一步
        form.reset();
        showStep('step1');
    }

    // 清除错误信息当用户开始编辑输入框时
    [emailInput, verificationCodeInput, newPasswordInput, confirmPasswordInput].forEach(input => {
        input.addEventListener('input', function () {
            errorMessages.forEach(msg => msg.style.display = 'none');
        });
    });

    // 邮箱格式验证函数
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // 提供正确的输入规范提示
    function provideEmailHint() {
        const hintMessage = '（示例：Admin@123.com）';
        emailInput.placeholder = `${emailInput.placeholder || ''} ${hintMessage}`;
    }

    // 监听邮箱输入框的变化来实时验证邮箱格式
    emailInput.addEventListener('input', function () {
        const isValid = validateEmail(emailInput.value);
        errorMessages[0].textContent = isValid ? '' : '请输入有效的邮箱地址';
        errorMessages[0].style.display = isValid ? 'none' : 'block';
    });

    // 阻止表单默认提交行为
    form.addEventListener('submit', function (event) {
        event.preventDefault();
    });

    // 初始化时提供正确的输入规范提示
    provideEmailHint();
});