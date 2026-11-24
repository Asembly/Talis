import { create } from 'zustand'
import { getErrorMessage } from '../api/client'
import { tagApi, taskApi } from '../api/endpoints'
import { parseServerDate } from '../lib/format'

function normalizeTask(task, fallback = {}) {
    if (!task || typeof task !== 'object') return null

    const attributeId = Number(task.attributeId)

    return {
        ...task,
        potentialXp: Number(task.potentialXp) || 0,
        // TaskResponseDto now exposes the domain; the fallback keeps older backend
        // responses and optimistic creations rendering the domain card.
        attributeId: Number.isFinite(attributeId)
            ? attributeId
            : fallback.attributeId != null
                ? Number(fallback.attributeId)
                : null,
        // The backend now returns the task -> tag ids link directly.
        tagsId: Array.isArray(task.tagsId)
            ? task.tagsId.map(Number).filter(Number.isFinite)
            : [],
    }
}

function normalizeTasks(data, fallbackById = null) {
    return (Array.isArray(data) ? data : [])
        .map((task) => normalizeTask(task, fallbackById?.get(task?.id) || {}))
        .filter(Boolean)
}

function sortTasks(tasks) {
    return [...tasks].sort((first, second) => {
        const firstDate = parseServerDate(first.createdAt)?.getTime() ?? 0
        const secondDate = parseServerDate(second.createdAt)?.getTime() ?? 0
        if (secondDate !== firstDate) return secondDate - firstDate
        return (second.id ?? 0) - (first.id ?? 0)
    })
}

export const useTaskStore = create((set, get) => ({
    status: 'idle',
    error: null,
    profileId: null,
    tasks: [],
    tags: [],
    pendingTaskId: null,

    async fetchAll(profileId) {
        if (get().status === 'loading') return
        set({ status: 'loading', error: null })

        try {
            const [tasksResult, tagsResult] = await Promise.allSettled([
                profileId != null
                    ? taskApi.listByProfile(profileId)
                    : Promise.resolve({ data: [] }),
                tagApi.list(),
            ])

            if (tasksResult.status === 'rejected') {
                throw tasksResult.reason
            }

            const tasks = normalizeTasks(tasksResult.value?.data)
            let tags = tagsResult.status === 'fulfilled' ? (tagsResult.value.data ?? []) : []

            if (profileId != null) {
                tags = tags.filter((tag) => tag.profileId === profileId)
            }

            set({
                profileId: profileId ?? null,
                tasks: sortTasks(tasks),
                tags,
                status: 'ready',
                error: null,
            })
        } catch (error) {
            set({ status: 'error', error: getErrorMessage(error) })
        }
    },

    async fetchTasks(profileId) {
        const targetProfileId = profileId ?? get().profileId
        if (targetProfileId == null) return

        try {
            const { data } = await taskApi.listByProfile(targetProfileId)
            // Keep the locally known domain id while TaskResponseDto does not expose it.
            const fallbackById = new Map(get().tasks.map((task) => [task.id, task]))
            set({ tasks: sortTasks(normalizeTasks(data, fallbackById)) })
        } catch (error) {
            set({ error: getErrorMessage(error) })
        }
    },

    async createTask(payload) {
        const { data } = await taskApi.create(payload)
        const task = normalizeTask(data, { attributeId: payload.attributeId })

        if (task?.id != null) {
            set({ tasks: [task, ...get().tasks.filter((item) => item.id !== task.id)] })
            return task
        }

        await get().fetchTasks()
        return null
    },

    async changeDifficulty(id, difficulty) {
        set({ pendingTaskId: id })

        try {
            const current = get().tasks.find((task) => task.id === id)
            const { data } = await taskApi.changeDifficulty(id, difficulty)
            const updated = normalizeTask(data, current)

            if (updated?.id != null) {
                set({ tasks: get().tasks.map((task) => (task.id === id ? updated : task)) })
                return updated
            }

            set({
                tasks: get().tasks.map((task) =>
                    task.id === id ? { ...task, difficulty } : task,
                ),
            })
            return null
        } finally {
            set({ pendingTaskId: null })
        }
    },

    async completeTask(id) {
        set({ pendingTaskId: id })

        try {
            const current = get().tasks.find((task) => task.id === id)
            const { data } = await taskApi.complete(id)
            const updated = normalizeTask(data, current)

            if (updated?.id != null) {
                set({ tasks: get().tasks.map((task) => (task.id === id ? updated : task)) })
                return updated
            }

            await get().fetchTasks()
            return null
        } finally {
            set({ pendingTaskId: null })
        }
    },

    async cancelTask(id) {
        set({ pendingTaskId: id })

        try {
            const current = get().tasks.find((task) => task.id === id)
            const { data } = await taskApi.cancel(id)
            const updated = normalizeTask(data, current)

            if (updated?.id != null) {
                set({ tasks: get().tasks.map((task) => (task.id === id ? updated : task)) })
                return updated
            }

            await get().fetchTasks()
            return null
        } finally {
            set({ pendingTaskId: null })
        }
    },

    async createTag(payload) {
        const { data } = await tagApi.create(payload)

        if (data?.id != null) {
            set({ tags: [...get().tags.filter((item) => item.id !== data.id), data] })
            return data
        }

        const response = await tagApi.list()
        const tags = (response.data ?? []).filter((tag) => tag.profileId === payload.profileId)
        set({ tags })
        return null
    },

    applyStatus(id, status) {
        set({
            tasks: get().tasks.map((task) => (task.id === id ? { ...task, status } : task)),
        })
    },

    clearError() {
        set({ error: null })
    },
}))
