import client from './client'

/**
 * The backend both declares `spring.mvc.servlet.path: /api/v1` and maps
 * AuthenticationController to `/api/v1/auth`, so the real auth prefix depends on
 * the deployment. Try the servlet-relative path first, then the doubled one.
 */
export const authApi = {
    login: (payload) => client.post('/auth/authenticate', payload),
    register: (payload) => client.post('/auth/register', payload),
    refresh: (refreshToken) =>
        client.post('/auth/refresh-token', null, {
            headers: refreshToken ? { Authorization: `Bearer ${refreshToken}` } : undefined,
        }),
}

export const profileApi = {
    // The signed-in user's profile. `/profile/get` returns every profile and
    // must not be used to pick "the current one".
    me: () => client.get('/profile/get/me'),
    attributes: (id) => client.get(`/profile/get/${id}/attribute`),
    getLeaderboard: (page = 0, limit = 10) =>
        client.get('/profile/get/leaderboard', { params: { page, limit } }),
}

export const userApi = {
    // The endpoint resolves the user from the JWT principal; multipart carries a
    // single `file` part. Content-Type is left to the browser so it can add the
    // multipart boundary.
    uploadAvatar: (file) => {
        const form = new FormData()
        form.append('file', file)

        return client.patch('/users/avatar', form, {
            headers: { 'Content-Type': undefined },
            transformRequest: [(data) => data],
        })
    },
    removeAvatar: () => client.delete('/users/avatar'),
}

export const taskApi = {
    list: () => client.get('/task/get'),
    listByProfile: (profileId) => client.get(`/task/get/profile/${profileId}`),
    byId: (id) => client.get(`/task/get/${id}`),
    create: (payload) => client.post('/task/create', payload),
    complete: (id) => client.patch(`/task/${id}/status/done`),
    cancel: (id) => client.patch(`/task/${id}/status/cancel`),
    changeDifficulty: (id, difficulty) =>
        client.patch(`/task/${id}/difficulty`, { id, difficulty }),
    startTimer: (id) => client.post(`/task/${id}/timer/start`),
    stopTimer: (id) => client.patch(`/task/${id}/timer/stop`),
}

export const sessionApi = {
    // Session history is scoped to the signed-in profile: `/session/get` returns
    // every user's sessions and must not be used by the client.
    history: (profileId) => client.get(`/session/get/history/${profileId}`),
    byId: (id) => client.get(`/session/get/${id}`),
    active: (profileId) => client.get(`/session/get/active/${profileId}`),
}

export const tagApi = {
    list: () => client.get('/tag/get'),
    byId: (id) => client.get(`/tag/get/${id}`),
    create: (payload) => client.post('/tag/create', payload),
}
