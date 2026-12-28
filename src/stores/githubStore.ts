import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { GitHubUser, GitHubRepo } from '../types/github'
import * as gh from '../lib/github'

interface GitHubState {
  token: string | null
  user: GitHubUser | null
  repos: GitHubRepo[]
  selectedRepo: GitHubRepo | null
  isLoading: boolean
  error: string | null

  setToken: (token: string) => Promise<void>
  logout: () => void
  loadRepos: () => Promise<void>
  selectRepo: (repo: GitHubRepo | null) => void
  clearError: () => void
}

export const useGitHubStore = create<GitHubState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      repos: [],
      selectedRepo: null,
      isLoading: false,
      error: null,

      setToken: async (token: string) => {
        set({ isLoading: true, error: null })
        try {
          const user = await gh.getAuthenticatedUser(token)
          set({ token, user, isLoading: false })
          // auto load repos
          await get().loadRepos()
        } catch (e: any) {
          set({ isLoading: false, error: e.message || 'Authentication failed', token: null, user: null })
        }
      },

      logout: () => {
        set({ token: null, user: null, repos: [], selectedRepo: null, error: null })
      },

      loadRepos: async () => {
        const { token } = get()
        if (!token) return
        set({ isLoading: true, error: null })
        try {
          const repos = await gh.listRepos(token)
          set({ repos, isLoading: false })
        } catch (e: any) {
          set({ isLoading: false, error: e.message })
        }
      },

      selectRepo: (repo) => set({ selectedRepo: repo }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'comfy-studio-github',
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
)