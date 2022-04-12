import * as chai from "chai"
import * as path from "path"
import * as chaiAsPromised from "chai-as-promised"
import { Pact, GraphQLInteraction, Matchers } from "@pact-foundation/pact"
import { Constants } from '../constants/constants';
import * as consumer from './consumer'
import * as prerequisite from './prerequest/prerequisite'

const { like } = Matchers
const expect = chai.expect
chai.use(chaiAsPromised)

describe("GraphQL example", () => {
  const provider = new Pact({
    port: 4000,
    log: path.resolve(process.cwd(), "src/logs", "pact.log"),
    dir: path.resolve(process.cwd(), "src/pacts"),
    consumer: "Consumer",
    provider: "Provider",
  })

  before(() => provider.setup())
  after(() => provider.finalize())

describe("Query to create empty cart", () => {
    before(() => {
      const graphqlQuery = new GraphQLInteraction()
        .uponReceiving("a create empty cart request")
        .withMutation(
          `
          mutation ${ Constants.MUTATION_NAME } {
            createEmptyCart
          }
        `
        )
        .withVariables({})
        .withOperation(Constants.MUTATION_NAME)
        .withRequest({
          path: Constants.PATH,
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          }
        })
        .willRespondWith({
          status: 200,
          headers: {
            "Content-Type": "application/json"
          },
          body: {
            data: {
              createEmptyCart: like("JAnCcj2U41GjrGQZjiVrCI4bgrC1t46N")
            },
          },
        })
      return provider.addInteraction(graphqlQuery)
    })

    it("An empty cart is created", () => {
      return expect(consumer.create_empty_cart()).to.eventually.deep.equal({ createEmptyCart: "JAnCcj2U41GjrGQZjiVrCI4bgrC1t46N" })
    })
    // verify with Pact, and reset expectations
    afterEach(() => provider.verify())
  })

  describe("Query to add an item to cart", () => {
    let cart_id: string
    before( async () => {
      cart_id = await prerequisite.get_cart_id()
    })
    before(() => {
      const graphqlQuery = new GraphQLInteraction()
        .uponReceiving("an add to cart request")
        .withMutation(
          `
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
        )
        .withVariables({})
        .withOperation(Constants.MUTATION_NAME)
        .withRequest({
          path: Constants.PATH,
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Store": "ati_en"
          }
        })
        .willRespondWith({
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
          body: {
            data: {

              addSimpleProductsToCart: {
                cart: {
                  items: [
                    {
                      id: like("58124"),
                      product: {
                        id: like(5126),
                        sku: like("TEASMOBILE0002"),
                        name: like("TEAS Mobile 90 Day Access"),
                        canonical_url: null,
                        stock_status: like("IN_STOCK")
                      },
                      quantity: like(1)
                    },
                  ]
                },
              },
          },
        },
        })
      return provider.addInteraction(graphqlQuery)
    })

    it("An item is added to the cart", () => {
      return expect(consumer.add_to_cart(cart_id)).to.eventually.deep.equal({
        addSimpleProductsToCart: {
          cart: {
            items: [
              {
                id: "58124",
                product: {
                  id: 5126,
                  sku: "TEASMOBILE0002",
                  name: "TEAS Mobile 90 Day Access",
                  canonical_url: null,
                  stock_status: "IN_STOCK"
                },
                quantity: 1
              }
            ]
          }
        }
      })
    })
    
    afterEach(() => provider.verify())
  })

  describe("Query to get cart details ", () => {
    let cart_id: string
    before( async () => {
      cart_id = await prerequisite.add_item_to_cart()
    })
    before(() => {
      const graphqlQuery = new GraphQLInteraction()
        .uponReceiving("a request to get cart details ")
        .withQuery(
          `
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
        `
        )
        .withVariables({})
        .withOperation(Constants.MUTATION_NAME)
        .withRequest({
          path: Constants.PATH,
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Store": "ati_en"
          }
        })
        .willRespondWith({
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
          body: {
            data: {
              cart: {
                email: null,
                id: like("BtUpHZUHZpn3bxRjJJYwJdliACKDP6k7"),
                billing_address: null,
                shipping_addresses: [],
                items: [
                  {
                    id: like("58172"),
                    product: {
                      name: like("TEAS Mobile 90 Day Access"),
                      sku: like("TEASMOBILE0002")
                    },
                    quantity: like(1)
                  }
                ],
                available_payment_methods: [
                  {
                    code: like("braintree"),
                    title: like("Credit Card")
                  }
                ],
                selected_payment_method: {
                  code: like(""),
                  title: like("")
                },
                applied_coupon: null,
                prices: {
                  grand_total: {
                    value: like(35.99),
                    currency: like("USD")
                  },
              },
            } 
          },
         },
        })
      return provider.addInteraction(graphqlQuery)
    })

    it("Returns the cart details", () => {
      return expect(consumer.cart_details(cart_id)).to.eventually.deep.equal({ 
        cart: {
          email: null,
          id: "BtUpHZUHZpn3bxRjJJYwJdliACKDP6k7",
          billing_address: null,
          shipping_addresses: [],
          items: [
            {
              id: "58172",
              product: {
                name: "TEAS Mobile 90 Day Access",
                sku: "TEASMOBILE0002"
              },
              quantity: 1
            }
          ],
          available_payment_methods: [
            {
              code: "braintree",
              title: "Credit Card"
            }
          ],
          selected_payment_method: {
            code: "",
            title: ""
          },
          applied_coupon: null,
          prices: {
            grand_total: {
              value: 35.99,
              currency: "USD"
            },
        },
      }
      })
    })
    
    afterEach(() => provider.verify())
  })

  describe("Query to remove an item from cart", () => {
    let data: string[]
    let cart_id: string
    let cart_item_id: string
    before( async () => {
      data = await prerequisite.get_cart_id_and_item_id()
      cart_id = data[0]
      cart_item_id = data[1]
    })
    before(() => {
      const graphqlQuery = new GraphQLInteraction()
        .uponReceiving("a remove an item request")
        .withMutation(
          `
          mutation mutation_name {
            removeItemFromCart(input: {cart_id: ${cart_id}, cart_item_id: ${cart_item_id}}) {
            cart {
              items {  
                id
                product {
                name
                }
                quantity
              }
             prices {
               grand_total {
                 value
                 currency
                }
              }
            }
          }
        }
        `
        )
        .withVariables({})
        .withOperation(Constants.MUTATION_NAME)
        .withRequest({
          path: Constants.PATH,
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Store": "ati_en"
          }
        })
        .willRespondWith({
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
          body: {
            data: {
              removeItemFromCart: {
                cart: {
                  items: [],
                  prices: {
                    grand_total: {
                      value: like(0),
                      currency: like("USD")
                    },
                  },
                },
              },
          },
        },
        })
      return provider.addInteraction(graphqlQuery)
    })

    it("An item is removed from the cart", () => {
      return expect(consumer.remove_an_item(cart_id,cart_item_id)).to.eventually.deep.equal({
        removeItemFromCart: {
          cart: {
            items: [],
            prices: {
              grand_total: {
                value: 0,
                currency: "USD"
              },
            },
          },
        },
      })
    })

    afterEach(() => provider.verify())
  })

})
