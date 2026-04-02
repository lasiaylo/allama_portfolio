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

export async function FetchPersonalInfo() {
  const res = await fetchGraphQL(
    `query {
      personalInfoCollection(limit: 1) {
        items {
          name
          profilePic {
            url
          }
          description
          contactEmail
        }
      }
  }`,
  );
  return res?.data?.personalInfoCollection?.items[0];
}

export async function FetchTabandPageNames() {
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
  return res?.data?.tabCollection?.items;
}

export async function FetchPages(tabName) {
  const res = await fetchGraphQL(
    `query {
    tabCollection(limit: 1, where: {name: "${tabName}"}) {
    items {
      pagesCollection {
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
    }
  }
}
    `,
  );
  return res?.data?.tabCollection?.items[0]?.pagesCollection.items;
}

// export async function FetchPages(ids) {
//   const articles = await fetchGraphQL(
//     `query {
//       pageCollection(
//         where: {sys: {id_in: ${ids}}
//       ) {
//         total
//         items {
//           sys {
//             id
//           }
//           title
//           description
//           yearFinished
//           roles
//           previewImage {
//             url
//             width
//             height
//           }
//           previewVideo {
//             url
//             width
//             height
//           }
//           link
//         }
//       }
//     }`,
//   );
//   return res?.data?.pagesColelction?.items;
// }
