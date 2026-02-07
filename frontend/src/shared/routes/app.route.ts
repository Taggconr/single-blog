export const APP_ROUTES = {
    root: (path: string = "") => path,

    HOME: () => APP_ROUTES.root('/'),
    NEWS: {
        ALL: () => APP_ROUTES.root('/news'),
        SHOW: (slug: string)=> APP_ROUTES.root('/news/' + slug),
    },

    AUTH: {
        LOGIN: () => APP_ROUTES.root("/login"),
        REGISTER: () => APP_ROUTES.root("/register"),
    },

    ADMIN: {
        HOME: () => APP_ROUTES.root('/dashboard'),
        USERS: {
            ALL: () => APP_ROUTES.root('/dashboard/users'),
            CREATE: () => APP_ROUTES.root('/dashboard/users/create'),
            UPDATE: () => APP_ROUTES.root('/dashboard/users/update'),
        },
        NEWS: {
            ALL: () => APP_ROUTES.root('/dashboard/news'),
            CREATE: () => APP_ROUTES.root('/dashboard/news/create'),
            UPDATE: () => APP_ROUTES.root('/dashboard/news/update'),
        },
        CATEGORIES: {
            ALL: () => APP_ROUTES.root('/dashboard/categories'),
            CREATE: () => APP_ROUTES.root('/dashboard/categories/create'),
            UPDATE: () => APP_ROUTES.root('/dashboard/categories/update'),
        },
    },

    PROFILE: { INDEX: () => APP_ROUTES.root('/profile') },
} as const;