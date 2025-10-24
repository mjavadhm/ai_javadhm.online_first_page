export interface PinnedRepo {
  name: string;
  description: string;
  url: string;
  languages: {
    nodes: {
      name: string;
      color: string;
    }[];
  };
}

export async function getPinnedRepos(): Promise<PinnedRepo[]> {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        query {
          user(login: "mjavadhm") {
            pinnedItems(first: 6, types: REPOSITORY) {
              nodes {
                ... on Repository {
                  name
                  description
                  url
                  languages(first: 5, orderBy: {field: SIZE, direction: DESC}) {
                    nodes {
                      name
                      color
                    }
                  }
                }
              }
            }
          }
        }
      `,
    }),
  });

  if (!response.ok) {
    console.error("Failed to fetch pinned repos", await response.text());
    return [];
  }

  const { data } = await response.json();
  return data.user.pinnedItems.nodes;
}
