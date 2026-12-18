import Foundation
import Testing
import FreefallCore

struct LensPricingTests {
    @Test(arguments: [
        (1, 4, 500, 15), (2, 8, 500, 30),
        (1, 4, 1_000, 21), (2, 8, 1_000, 42),
    ])
    func estimatesMonthlyUsage(inputRate: Int, outputRate: Int, outputTokens: Int, expected: Int) {
        let cost = LensPricing.monthlyCost(inputRatePerMillion: Decimal(inputRate), outputRatePerMillion: Decimal(outputRate),
                                           inputTokensPerCall: 3_000, outputTokensPerCall: outputTokens,
                                           callsPerDay: 100, days: 30)
        #expect(cost == Decimal(expected))
    }

    @Test func preservesFractionalRatesAndSubCentCosts() {
        let cost = LensPricing.monthlyCost(inputRatePerMillion: 1.25, outputRatePerMillion: 2.75,
                                           inputTokensPerCall: 800, outputTokensPerCall: 100,
                                           callsPerDay: 2, days: 1)
        #expect(cost == Decimal(255) / 100_000)
    }

    @Test func noCallsCostNothing() {
        let cost = LensPricing.monthlyCost(inputRatePerMillion: 1, outputRatePerMillion: 4,
                                           inputTokensPerCall: 3_000, outputTokensPerCall: 500,
                                           callsPerDay: 0, days: 30)
        #expect(cost == 0)
    }
}
