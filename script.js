const defaultData = [
    { name: "Zoe Sanders", position: "Product Designer", department: "Design", email: "zoe@mail.com", phone: "123-456", avatar: "https://via.placeholder.com/150" },
    { name: "Aaron Brody", position: "Software Engineer", department: "Engineering", email: "aaron@mail.com", phone: "987-654", avatar: "https://via.placeholder.com/150" },
    { name: "John Johnson", position: "Backend Developer", department: "Engineering", email: "john@mail.com", phone: "555-0192", avatar: "https://via.placeholder.com/150" },
    { name: "Carl McAllister", position: "Systems Architect", department: "IT", email: "carl@mail.com", phone: "444-8372", avatar: "https://via.placeholder.com/150" },
    { name: "Molly Lee", position: "Marketing Lead", department: "Marketing", email: "molly@mail.com", phone: "111-2223", avatar: "https://via.placeholder.com/150" },
    { name: "Eli Ross", position: "Support Engineer", department: "Support", email: "eli@mail.com", phone: "333-4445", avatar: "https://via.placeholder.com/150" },
    { name: "Bryan Cox", position: "Director of Engineering", department: "Engineering", email: "bryan@mail.com", phone: "777-8889", avatar: "https://via.placeholder.com/150" },
    { name: "Amy Cooper", position: "Senior Project Manager", department: "Product", email: "amy@mail.com", phone: "222-3334", avatar: "https://via.placeholder.com/150" }
];

if (!localStorage.getItem('employees')) {
    localStorage.setItem('employees', JSON.stringify(defaultData));
}

function render(filter = '') {
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    const grid = document.getElementById('directoryGrid');
    
    const filtered = employees.filter(emp => emp.name.toLowerCase().includes(filter.toLowerCase()));

    grid.innerHTML = filtered.map(emp => `
        <div class="card">
            <img src="${emp.avatar}" class="avatar" onerror="this.style.display='none'">
            <div class="name">${emp.name}</div>
            <div class="position">${emp.position}</div>
            <div class="contact">
                <div>${emp.email}</div>
                <div>${emp.phone}</div>
            </div>
        </div>
    `).join('');
}

document.getElementById('searchInput').addEventListener('input', e => render(e.target.value));
render();