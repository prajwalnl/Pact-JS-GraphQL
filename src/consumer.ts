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
      Store: "ati_en",
    },
    uri: "http://localhost:4000/graphql",
  }),
})


export function create_empty_cart(): any {
  return client
    .mutate({
      mutation: gql`
      mutation ${ Constants.MUTATION_NAME } {
        createEmptyCart
        }
      `,
      variables: {},
    })
    .then((result: any) => result.data) 
}

export function add_to_cart(cart_id: string): any {
  return client
    .mutate({
      mutation: gql`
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
      `,
      variables: {},
    })
    .then((result: any) => result.data) 
}

export function cart_details(cart_id: string): any { 
  return client
    .query({
      query: gql`
      query ${ Constants.MUTATION_NAME } {
        cart(cart_id: ${ cart_id }) {
          email
          id
          billing_address {
            city
            country {
              code
              label
            }
            firstname
            lastname
            postcode
            region {
              code
              label
            }
            street
            telephone
          }
          shipping_addresses {
            firstname
            lastname
            street
            city
            region {
              code
              label
            }
            country {
              code
              label
            }
            telephone
            available_shipping_methods {
              amount {
                currency
                value
              }
              available
              carrier_code
              carrier_title
              error_message
              method_code
              method_title
              price_excl_tax {
                value
                currency
              }
              price_incl_tax {
                value
                currency
              }
            }
            selected_shipping_method {
              amount {
                value
                currency
              }
              carrier_code
              carrier_title
              method_code
              method_title
            }
          }
          items {
            id
            product {
              name
              sku
            }
            quantity
          }
          available_payment_methods {
            code
            title
          }
          selected_payment_method {
            code
            title
          }
          applied_coupon {
            code
            amount {
              value
              currency
            }
          }
          prices {
            grand_total {
              value
              currency
            }
          }
        }
      }
      `,
      variables: {},
    })
    .then((result: any) => result.data) 
}

export function remove_an_item(cart_id: string,cart_item_id: string): any {
  return client
    .mutate({
      mutation: gql`
      mutation ${Constants.MUTATION_NAME} {
        removeItemFromCart(
          input: {
            cart_id: ${ cart_id },
            cart_item_id: ${ cart_item_id }
          }
        )
       {
        cart {
          items {
            id
            product {
              name
            }
            quantity
          }
          prices {
            grand_total{
              value
              currency
            }
          }
        }
       }
      }
      `,
      variables: {},
    })
    .then((result: any) => result.data) 
}
