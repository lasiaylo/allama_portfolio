// Set a variable that contains all the fields needed for articles when a fetch for
// content is performed
const PAGE_FIELDS = `
    title
    description
    yearFinished
    roles
    previewImage {
      url
      width
      height
    }
    previewVideo {
      url
      width
      height
    }
    link
`;

async function fetchGraphQL(query, preview = false) {
  console.log("TTT", process.env);
  console.log("token", process.env.CONTENTFUL_ACCESS_TOKEN);
  return fetch(
    `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Switch the Bearer token depending on whether the fetch is supposed to retrieve live
        // Contentful content or draft content
        Authorization: `Bearer ${
          preview
            ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN
            : process.env.CONTENTFUL_DELIVERY_API
        }`,
      },
      body: JSON.stringify({ query }),
      // Associate all fetches for articles with an "articles" cache tag so content can
      // be revalidated or updated from Contentful on publish
      next: { tags: ["pages"] },
    },
  ).then((response) => response.json());
}

function extract(response) {
  return response?.data?.knowledgeArticleCollection?.items;
}

function extractArticleEntries(fetchResponse) {
  return fetchResponse?.data?.pageCollection?.items;
}

export async function GetAllTabs() {
  const res = await fetchGraphQL(
    `query {
      tabCollection {
        items {
          name
          pagesCollection {
            items {
              sys {
                id
              }
              title
            }
          }
        }
      }
    }
    `,
  );
  return res;
}

// ["r6dErGWsmAdhd04U2MTmB", "68WAwkuW1cL1ZHI3r6XZQ9", "5b3iNhKKkoxMvIAu6OXeOY"]

export async function GetArticles(ids: string[]) {
  const articles = await fetchGraphQL(
    `query {
      pageCollection(
        where: {sys: {id_in: ${ids}}
      ) {
        total
        items {
          sys {
            id
          }
          title
          description
          yearFinished
          roles
          previewImage {
            url
            width
            height
          }
          previewVideo {
            url
            width
            height
          }
          link
        }
      }
    }`,
  );
  return extractArticleEntries(articles);
}
