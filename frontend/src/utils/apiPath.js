export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
    AUTH: {
        LOGIN: "/api/v1/auth/login",
        REGISTER: "/api/v1/auth/register",
        GET_USER_INFO: "/api/v1/auth/getUser",
        GET_USER_INFO: "/api/v1/auth/upload-image",
    },
    DASHBOARD: {
        LOGIN: "/api/v1/dashboard",
    },
    INCOME: {
        GET: "/api/v1/income",
        ADD: "/api/v1/income",
        DELETE: (incomeId) => `/api/v1/income/${incomeId}`,
        DOWNLOAD: "/api/v1/income/downloadexcel",
    },
    EXPENSE: {
        GET: "/api/v1/expense",
        ADD: "/api/v1/expense",
        DELETE: (expenseId) => `/api/v1/expense/${expenseId}`,
        DOWNLOAD: "/api/v1/expense/downloadexcel",
    },
}