const form = document.getElementById('loginForm');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {

        const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {

            document.getElementById('mensaje')
                .style.color = "green";

            document.getElementById('mensaje')
                .innerText = "Login exitoso";

            localStorage.setItem("usuario", JSON.stringify(data.usuario));

            console.log(data);


            setTimeout(() => {
                window.location.href = "../views/dashboard.html";
            }, 800);

        } else {

            document.getElementById('mensaje')
                .style.color = "red";

            document.getElementById('mensaje')
                .innerText = data.message;

        }

    } catch (error) {

        document.getElementById('mensaje')
            .style.color = "red";

        document.getElementById('mensaje')
            .innerText = "Error conectando con servidor";

    }

});