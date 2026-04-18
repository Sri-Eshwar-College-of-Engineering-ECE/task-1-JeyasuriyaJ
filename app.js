const API_URL = 'http://localhost:3000';

// Async data fetching using Promises
const fetchPatients = () => {
    return new Promise((resolve, reject) => {
        fetch(`${API_URL}/patients`)
            .then(response => {
                if (!response.ok) throw new Error('Network error');
                return response.json();
            })
            .then(data => resolve(data))
            .catch(error => reject(error));
    });
};

const addPatient = (patient) => {
    return new Promise((resolve, reject) => {
        fetch(`${API_URL}/patients`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(patient)
        })
            .then(response => response.json())
            .then(data => resolve(data))
            .catch(error => reject(error));
    });
};

// Render patients dynamically
const renderPatients = (patients) => {
    const container = document.getElementById('patients');
    container.innerHTML = patients.map(p => `
        <article class="patient-card">
            <h3>${p.name}</h3>
            <p><strong>ID:</strong> ${p.id}</p>
            <p><strong>Age:</strong> ${p.age} years</p>
            <p><strong>Disease:</strong> ${p.disease}</p>
            <p><strong>Date:</strong> ${p.date}</p>
        </article>
    `).join('');
};

// Update statistics
const updateStats = (patients) => {
    document.getElementById('totalCount').textContent = patients.length;
    const avgAge = patients.length ? 
        Math.round(patients.reduce((sum, p) => sum + p.age, 0) / patients.length) : 0;
    document.getElementById('avgAge').textContent = avgAge;
    document.getElementById('status').textContent = 'Loaded';
};

// Load patients
const loadPatients = async () => {
    try {
        document.getElementById('status').textContent = 'Loading...';
        const patients = await fetchPatients();
        renderPatients(patients);
        updateStats(patients);
    } catch (error) {
        document.getElementById('status').textContent = 'Error';
        alert('Failed to load patients');
    }
};

// Event listeners
document.getElementById('loadBtn').addEventListener('click', loadPatients);

document.getElementById('addBtn').addEventListener('click', () => {
    document.getElementById('addForm').classList.remove('hidden');
});

document.getElementById('cancelBtn').addEventListener('click', () => {
    document.getElementById('addForm').classList.add('hidden');
});

document.getElementById('patientForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const patient = {
        name: document.getElementById('name').value,
        age: parseInt(document.getElementById('age').value),
        disease: document.getElementById('disease').value,
        date: document.getElementById('date').value
    };
    
    try {
        await addPatient(patient);
        document.getElementById('addForm').classList.add('hidden');
        document.getElementById('patientForm').reset();
        await loadPatients();
    } catch (error) {
        alert('Failed to add patient');
    }
});

// Initial load
loadPatients();
