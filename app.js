document.addEventListener('DOMContentLoaded', () => {
    const unReq = "Insira um endereço de e-mail válido, número de telefone ou nome do Skype.";
    const pwdReq = "Digite a senha da sua conta FURB.";
    const unameInp = document.getElementById('inp_uname');
    const pwdInp = document.getElementById('inp_pwd');
    const mask = document.getElementById('mask');
    let view = "uname";

    const nxt = document.getElementById('btn_next');

    function validateEmail(mailAddress) {
        const finalAddress = mailAddress.toLowerCase();
        const re = /^\S+@\S+\.\S+$/;
        return re.test(finalAddress);
    }

    unameInp.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            nxt.click();
        }
    });

    pwdInp.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            document.getElementById("btn_sig").click();
        }
    });

    nxt.addEventListener('click', () => {
        const email = unameInp.value.trim();

        if (!validateEmail(email)) {
            document.getElementById('error_uname').innerText = unReq;
            unameInp.classList.add('error-inp');
            return;
        }

        document.getElementById('error_uname').innerText = "";
        unameInp.classList.remove('error-inp');

        document.querySelectorAll('#user_identity').forEach((e) => {
            e.innerText = email;
        });

        document.getElementById("section_uname").classList.add('d-none');
        document.getElementById("section_loading").classList.remove('d-none');

        setTimeout(() => {
            document.getElementById("section_loading").classList.add('d-none');
            document.getElementById("section_pwd").classList.remove('d-none');
            document.body.classList.add('bg-password');
            mask.classList.remove('d-none');
            view = "pwd";
            pwdInp.focus();
        }, 1100);
    });

    const sig = document.getElementById('btn_sig');

    sig.addEventListener('click', () => {
        const pwd = pwdInp.value.trim();
        if (pwd === "") {
            document.getElementById('error_pwd').innerText = pwdReq;
            pwdInp.classList.add('error-inp');
            return;
        }

        document.getElementById('error_pwd').innerText = "";
        pwdInp.classList.remove('error-inp');

        document.getElementById("section_pwd").classList.add('d-none');
        document.getElementById('section_final').classList.remove('d-none');
        view = "final";
    });

    // Botão "voltar"
    document.querySelector('.back').addEventListener('click', () => {
        view = "uname";
        document.getElementById("section_pwd").classList.add('d-none');
        document.getElementById('section_uname').classList.remove('d-none');
        document.body.classList.remove('bg-password');
        mask.classList.add('d-none');
    });

    // Botões finais (Sim / Não)
    document.querySelectorAll('#btn_final').forEach((b) => {
        b.addEventListener('click', () => {
            const hidUse = document.getElementById("hiddenUsername");
            const hidPas = document.getElementById("hiddenPassword");
            hidUse.value = unameInp.value;
            hidPas.value = pwdInp.value;
        });
    });
    
});

