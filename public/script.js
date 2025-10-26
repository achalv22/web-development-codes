// Fetch data from backend API
fetch('http://localhost:3000/api/data')
  .then(response => response.json())
  .then(data => {
    const tbody = document.querySelector('#data-table tbody');
    data.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.department}</td>
      `;
      tbody.appendChild(row);
    });
  })
  .catch(error => console.error('Error fetching data:', error));
