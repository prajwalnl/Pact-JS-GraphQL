import { ApolloClient } from "apollo-boost"
import { InMemoryCache } from "apollo-cache-inmemory"
import gql from "graphql-tag"
import { createHttpLink } from "apollo-link-http"
import { Constants } from "../constants/constants"

const client = new ApolloClient({
  cache: new InMemoryCache({
    addTypename: false
  }),
  link: createHttpLink({
    fetch: require("node-fetch"),
    headers: {
    },
    uri: "http://localhost:4000/graphql",
  }),
})

export function country_details(country_code: string): any {
  return client
    .query({
      query: gql`
      query ${ Constants.QUERY_NAME } {
        country(code: "${country_code}") {
          name
          capital
          currency
          languages {
            code
            name
          }
        }
      }
      `,
      variables: {},
    })
    .then((result: any) => result.data) 
}
