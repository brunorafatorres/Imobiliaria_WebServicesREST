const API_BASE_URL = 'http://localhost:8080/properties';

// Carregar imóveis quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    loadProperties();
    
    // Configurar o formulário
    document.getElementById('propertyForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveProperty();
    });
});

// Carregar todos os imóveis
async function loadProperties() {
    try {
        showLoading();
        
        const filterType = document.getElementById('filterType').value;
        const filterAvailable = document.getElementById('filterAvailable').value;
        
        let url = API_BASE_URL;
        if (filterType) {
            url = `${API_BASE_URL}/type/${filterType}`;
        }
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        let properties = await response.json();
        
        // Filtro adicional por disponibilidade no cliente
        if (filterAvailable !== '') {
            properties = properties.filter(p => p.available.toString() === filterAvailable);
        }
        
        displayProperties(properties);
    } catch (error) {
        console.error('Erro ao carregar imóveis:', error);
        showError('Erro ao carregar imóveis. Verifique se o backend está rodando.');
    }
}

// Carregar apenas imóveis disponíveis
async function loadAvailableProperties() {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/available`);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        const properties = await response.json();
        displayProperties(properties);
    } catch (error) {
        console.error('Erro ao carregar imóveis disponíveis:', error);
        showError('Erro ao carregar imóveis disponíveis.');
    }
}

// Exibir imóveis na lista
function displayProperties(properties) {
    const propertiesList = document.getElementById('propertiesList');
    
    if (properties.length === 0) {
        propertiesList.innerHTML = '<div class="loading">Nenhum imóvel encontrado</div>';
        return;
    }
    
    propertiesList.innerHTML = properties.map(property => `
        <div class="property-card">
            <div class="property-header">
                <span class="property-type">${getTypeDisplayName(property.type)}</span>
                <span class="property-price">R$ ${formatPrice(property.price)}</span>
            </div>
            
            <div class="property-address">${property.address}</div>
            
            <div class="property-details">
                <div class="detail-item">
                    <div class="detail-label">Área</div>
                    <div class="detail-value">${property.area} m²</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Quartos</div>
                    <div class="detail-value">${property.bedrooms}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Banheiros</div>
                    <div class="detail-value">${property.bathrooms}</div>
                </div>
            </div>
            
            ${property.description ? `<div class="property-description">${property.description}</div>` : ''}
            
            <div style="margin-bottom: 15px;">
                Status: <span class="${property.available ? 'status-available' : 'status-unavailable'}">
                    ${property.available ? 'Disponível' : 'Indisponível'}
                </span>
            </div>
            
            <div class="property-actions">
                <button class="btn btn-warning" onclick="editProperty(${property.id})">Editar</button>
                <button class="btn btn-danger" onclick="deleteProperty(${property.id})">Excluir</button>
            </div>
        </div>
    `).join('');
}

// Salvar imóvel (CREATE ou UPDATE)
async function saveProperty() {
    const propertyId = document.getElementById('propertyId').value;
    const property = {
        address: document.getElementById('address').value,
        type: document.getElementById('type').value,
        area: parseFloat(document.getElementById('area').value),
        bedrooms: parseInt(document.getElementById('bedrooms').value),
        bathrooms: parseInt(document.getElementById('bathrooms').value),
        price: parseFloat(document.getElementById('price').value),
        available: document.getElementById('available').value === 'true',
        description: document.getElementById('description').value
    };
    
    try {
        let response;
        if (propertyId) {
            // UPDATE
            response = await fetch(`${API_BASE_URL}/${propertyId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(property)
            });
        } else {
            // CREATE
            response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(property)
            });
        }
        
        if (response.ok) {
            clearForm();
            loadProperties();
            alert(propertyId ? 'Imóvel atualizado com sucesso!' : 'Imóvel cadastrado com sucesso!');
        } else {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao salvar imóvel. Verifique o console para detalhes.');
    }
}

// Editar imóvel
async function editProperty(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        const property = await response.json();
        
        // Preencher formulário
        document.getElementById('propertyId').value = property.id;
        document.getElementById('address').value = property.address;
        document.getElementById('type').value = property.type;
        document.getElementById('area').value = property.area;
        document.getElementById('bedrooms').value = property.bedrooms;
        document.getElementById('bathrooms').value = property.bathrooms;
        document.getElementById('price').value = property.price;
        document.getElementById('available').value = property.available;
        document.getElementById('description').value = property.description || '';
        
        // Rolagem suave para o formulário
        document.querySelector('.sidebar').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    } catch (error) {
        console.error('Erro ao carregar imóvel para edição:', error);
        alert('Erro ao carregar imóvel para edição.');
    }
}

// Excluir imóvel
async function deleteProperty(id) {
    if (confirm('Tem certeza que deseja excluir este imóvel?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                loadProperties();
                alert('Imóvel excluído com sucesso!');
            } else {
                throw new Error(`Erro HTTP: ${response.status}`);
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao excluir imóvel.');
        }
    }
}

// Limpar formulário
function clearForm() {
    document.getElementById('propertyForm').reset();
    document.getElementById('propertyId').value = '';
}

// Mostrar loading
function showLoading() {
    document.getElementById('propertiesList').innerHTML = 
        '<div class="loading">Carregando imóveis...</div>';
}

// Mostrar erro
function showError(message) {
    document.getElementById('propertiesList').innerHTML = 
        `<div class="error">${message}</div>`;
}

// Funções auxiliares
function getTypeDisplayName(type) {
    const types = {
        'CASA': 'Casa',
        'APARTAMENTO': 'Apartamento', 
        'COMERCIAL': 'Comercial',
        'TERRENO': 'Terreno'
    };
    return types[type] || type;
}

function formatPrice(price) {
    return new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(price);
}   