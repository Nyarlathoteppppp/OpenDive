import Foundation

public enum LensSoftmax {
    /// Returns probabilities in input order for nonempty logits and a positive temperature.
    public static func probabilities(logits: [Double], temperature: Double) -> [Double] {
        // Subtract the maximum before scaling so the largest exponential is always 1.
        let maximum = logits.reduce(-Double.infinity, max)
        let weights = logits.map { exp(($0 - maximum) / temperature) }
        let total = weights.reduce(0, +)
        return weights.map { $0 / total }
    }
}
