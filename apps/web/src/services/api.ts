const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function request(path: string, options: RequestInit = {}) {
  const url = `${BASE_URL}${path}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Log para requests POST de orçamentos
  if (config.method === 'POST' && path === '/orcamentos' && config.body) {
    console.log('📤 FRONTEND enviando para /orcamentos:', {
      bodyLength: config.body.toString().length,
      bodyPreview: config.body.toString().substring(0, 200),
      headers: config.headers,
      contentType: (config.headers as any)?.['Content-Type'] || (config.headers as any)?.['content-type']
    });
  }

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `HTTP ${response.status}`);
  }
  
  return response.json();
}

export const api = {
  // Autenticação
  async register(name: string, email: string, password: string) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },

  async login(email: string, password: string) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Orçamentos
  async getOrcamentos(token: string) {
    return request('/orcamentos', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createOrcamento(token: string, nome: string, dados: any) {
    return request('/orcamentos', {
      method: 'POST',
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, dados }),
    });
  },

  async updateOrcamento(token: string, id: string, nome: string, dados?: any) {
    return request(`/orcamentos/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ nome, dados }),
    });
  },

        async deleteOrcamento(token: string, id: string) {
          return request(`/orcamentos/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
          });
        },

        // Configurações do usuário
        async getUserConfig(token: string) {
          return request('/user/config', {
            headers: { Authorization: `Bearer ${token}` },
          });
        },

        async updateUserConfig(token: string, config: { darkMode: boolean }) {
          return request('/user/config', {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` },
            body: JSON.stringify(config),
          });
        },
};