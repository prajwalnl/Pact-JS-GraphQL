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
    spec: 2,
    consumer: "consumer",
    provider: "provider",
  })

  before(() => provider.setup())
  after(() => provider.finalize())

  // verify with Pact, and reset expectations
  afterEach(() => provider.verify())

  describe("Query to to get country details", () => {
    let country_id: string
    before( async () => {
      country_id = await prerequisite.get_country_code()
    })
    before(() => {
      const graphqlQuery = new GraphQLInteraction()
        .uponReceiving("a get country details request")
        .withQuery(
          `
          query ${ Constants.QUERY_NAME } {
            country(code: "${country_id}") {
              name
              capital
              currency
              languages {
                code
                name
              }
            }
          }
            
        `
        )
        .withVariables({})
        .withOperation(Constants.QUERY_NAME)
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
            "Content-Type": "application/json; charset=utf-8",
          },
          body: {
            data: {
              country: {
                name: like("United States"),
                capital: like("Washington D.C."),
                currency: like("USD,USN,USS"),
                languages: [
                  {
                    code: like("en"),
                    name: like("English")
                  },
               ]
             },
           },
        },
        })
      return provider.addInteraction(graphqlQuery)
    })

    it("Got country details", () => {
      return expect(consumer.country_details(country_id)).to.eventually.deep.equal({
        country: {
          name: "United States",
          capital: "Washington D.C.",
          currency: "USD,USN,USS",
          languages: [
            {
              code: "en",
              name: "English"
            },
         ]
       }
      })
    })
  })

})
