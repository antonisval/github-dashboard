export type GithubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  location: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
};

export type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  html_url: string;
};

export type GithubFollower = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
};
