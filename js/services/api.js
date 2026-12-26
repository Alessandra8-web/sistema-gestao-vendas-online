const api = axios.create({
    baseURL: 'http://localhost:3000',
    headers: {
        'Content-Type': 'application/json'
    }
});
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Interceptor de resposta
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (
            error.response?.status === 401 &&
            error.config?.url !== '/login'
        ) {
            sessionStorage.removeItem('token');
            sessionStorage.removeItem('usuario');

            window.location.replace('index.html');
        }

        return Promise.reject(error);
    }
);