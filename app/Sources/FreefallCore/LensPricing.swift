import Foundation

public enum LensPricing {
    /// Estimated cost in the rates' currency, before any display rounding.
    public static func monthlyCost(inputRatePerMillion: Decimal, outputRatePerMillion: Decimal,
                                   inputTokensPerCall: Int, outputTokensPerCall: Int,
                                   callsPerDay: Int, days: Int) -> Decimal {
        let input = inputRatePerMillion * Decimal(inputTokensPerCall)
        let output = outputRatePerMillion * Decimal(outputTokensPerCall)
        return (input + output) * Decimal(callsPerDay) * Decimal(days) / 1_000_000
    }
}
