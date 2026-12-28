import { GitHubUser, GitHubRepo, GitHubFile } from '../types/github'

const API = 'https://api.github.com'

function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
}

export async function getAuthenticatedUser(token: string): Promise<GitHubUser> {
  const res = await fetch(`${API}/user`, { headers: headers(token) })
  if (!res.ok) throw new Error('Invalid token or network error')
  return res.json()
}

export async function listRepos(token: string): Promise<GitHubRepo[]> {
  const res = await fetch(`${API}/user/repos?per_page=100&sort=updated`, {
    headers: headers(token),
  })
  if (!res.ok) throw new Error('Failed to list repositories')
  return res.json()
}

export async function getRepoContents(
  token: string,
  owner: string,
  repo: string,
  path = ''
): Promise<GitHubFile[]> {
  const res = await fetch(`${API}/repos/${owner}/${repo}/contents/${path}`, {
    headers: headers(token),
  })
  if (!res.ok) throw new Error('Failed to read repository contents')
  const data = await res.json()
  return Array.isArray(data) ? data : [data]
}

export async function getFileContent(
  token: string,
  owner: string,
  repo: string,
  path: string
): Promise<{ content: string; sha: string }> {
  const res = await fetch(`${API}/repos/${owner}/${repo}/contents/${path}`, {
    headers: headers(token),
  })
  if (!res.ok) throw new Error('Failed to fetch file')
  const data = await res.json()
  // content is base64 encoded
  const content = atob(data.content.replace(/\n/g, ''))
  return { content, sha: data.sha }
}

export async function createOrUpdateFile(
  token: string,
  owner: string,
  repo: string,
  path: string,
  content: string,
  message: string,
  sha?: string,
  branch = 'main'
): Promise<void> {
  const body: any = {
    message,
    content: btoa(unescape(encodeURIComponent(content))), // utf8 → base64
    branch,
  }
  if (sha) body.sha = sha

  const res = await fetch(`${API}/repos/${owner}/${repo}/contents/${path}`, {
    method: 'PUT',
    headers: {
      ...headers(token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to write file')
  }
}