export const API_ROUTES = {
    AUTH: {
        LOGIN: () => "/auth/login",
        REGISTER: () => "/auth/register",
        LOGOUT: () => "/auth/logout",
        REFRESH:  () => "/auth/refresh",
    },
    USERS: {
        ALL: () => "/users",
        SHOW: (id: string) => "/users/" + id,
        CREATE: () => "/users",
        UPDATE: (id: string) => "/users/" + id,
        DELETE: (id: string) => "/users/" + id,
    },
    CATEGORIES: {
        ALL: () => "/categories",
        SHOW: (id: string) => "/categories/" + id,
        CREATE: () => "/categories",
        UPDATE: (id: string) => "/categories/" + id,
        DELETE: (id: string) => "/categories/" + id,
    },
    NEWS: {
        ALL: () => "/news",
        SHOW: (id: string) => "/news/" + id,
        CREATE: () => "/news",
        UPDATE: (id: string) => "/news/" + id,
        DELETE: (id: string) => "/news/" + id,
    },
} as const;