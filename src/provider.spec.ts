import { Verifier } from "@pact-foundation/pact"
import * as path from "path"

let server: any

// Verify that the provider meets all consumer expectations
describe("Pact Verification", () => {
  it("validates the expectations of Matching Service", () => {
    const opts = {
      pactUrls: [path.resolve(process.cwd(), 'src/pacts/consumer-provider.json')],
      provider: "Provider",
      providerBaseUrl: "https://qa-magento.atitesting.com/graphql",
    }

    return new Verifier(opts).verifyProvider().then(output => {
    })
  })
})
