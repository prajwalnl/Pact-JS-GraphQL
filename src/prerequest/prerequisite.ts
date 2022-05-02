import { GraphQLClient, gql } from 'graphql-request'
import { Constants } from "../../constants/constants"

//Add item to cart 
export async function get_country_code(): Promise<string> {

  /*const graphQLClient = new GraphQLClient(Constants.ENDPOINT, {
    headers: {
      Store: 'ati_en',
    },
  })

  const mutation = gql`
    mutation ${ Constants.MUTATION_NAME } {
      //<mutationbody>
    }
  `
  //If variables are needed
  //const variables = {}
  const data = await graphQLClient.request(mutation) //For variables .request(mutation, variables)
  return JSON.stringify(data.createEmptyCart, undefined, 2)*/

  return "US" // this is ust for demo purpose the above logic is actual logic
}
get_country_code().catch((error) => console.error(error))

