import { GraphQLClient, gql } from 'graphql-request'
import { Constants } from "../../constants/constants"

//Add item to cart 
export async function get_cart_id(): Promise<string> {

  const graphQLClient = new GraphQLClient(Constants.ENDPOINT, {
    headers: {
      Store: 'ati_en',
    },
  })

  const mutation = gql`
    mutation ${ Constants.MUTATION_NAME } {
      createEmptyCart
    }
  `
  //If variables are needed
  //const variables = {}
  const data = await graphQLClient.request(mutation) //For variables .request(mutation, variables)
  return JSON.stringify(data.createEmptyCart, undefined, 2)
}
get_cart_id().catch((error) => console.error(error))

//Get cart details
export async function add_item_to_cart(): Promise<string>
{

  const cart_id = await get_cart_id() 
  const graphQLClient_add_to_cart = new GraphQLClient(Constants.ENDPOINT, {
    headers: {
      Store: 'ati_en',
    },
  })

  const mutation = gql`
  mutation ${ Constants.MUTATION_NAME } {
    addSimpleProductsToCart(
      input: {cart_id: ${ cart_id }, cart_items: [{data: {quantity: 1, sku: "TEASMOBILE0002"}}]}) {
      cart {
        items {
          id
          product {
            id
            sku
            name
            canonical_url
            stock_status
          }
          quantity
        }
      }
    }
  }
  `
  const data2 = await graphQLClient_add_to_cart.request(mutation)

  return cart_id
}
add_item_to_cart().catch((error) => console.error(error))

//remove item from cart
export async function get_cart_id_and_item_id(): Promise<string[]>  {

  const cart_id = await get_cart_id()

  const graphQLClient_add_to_cart = new GraphQLClient(Constants.ENDPOINT, {
    headers: {
      Store: 'ati_en',
    },
  })

  const mutation = gql`
  mutation ${ Constants.MUTATION_NAME } {
    addSimpleProductsToCart(
      input: {cart_id: ${ cart_id }, cart_items: [{data: {quantity: 1, sku: "TEASMOBILE0002"}}]}) {
      cart {
        items {
          id
          product {
            id
            sku
            name
            canonical_url
            stock_status
          }
          quantity
        }
      }
    }
  }
  `
  const data = await graphQLClient_add_to_cart.request(mutation)
  var cart_item_id_string = JSON.stringify(data.addSimpleProductsToCart.cart.items[0].id, undefined, 2)
  const cart_item_id = cart_item_id_string.replace(/[^\d]+/g, '');
  return [cart_id, cart_item_id]
}
get_cart_id_and_item_id().catch((error) => console.error(error))