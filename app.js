const apiURL = 'https://reqres.in/api/users?page=1';

async function fecthUsers() {
    try {
        const response = await fetch(apiURL);
        const data = await response.json();
        const usersDiv = document.getElementById('users');

        
        data.data.forEach(user => {
        const userElement = document.createElement('div');
        userElement.classList.add('user');
        userElement.innerHTML = `
            <img src="${user.avatar}" alt="${user.first_name}" width="50" height="50">
            <div>
            <strong>${user.first_name} ${user.last_name}</strong><br>
            ${user.email}
            </div>
        `;
        usersDiv.appendChild(userElement);
        });
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
    }
    }