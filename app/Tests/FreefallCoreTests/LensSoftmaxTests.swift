import Testing
import FreefallCore

struct LensSoftmaxTests {
    @Test func higherTemperatureFlattensTheDistribution() throws {
        let base = LensSoftmax.probabilities(logits: [0, 1, 2], temperature: 1)
        let warmer = LensSoftmax.probabilities(logits: [0, 1, 2], temperature: 2)
        try #require(base.count == 3)
        try #require(warmer.count == 3)
        for (actual, expected) in zip(base, [0.0900, 0.2447, 0.6652]) {
            #expect(abs(actual - expected) < 0.0001)
        }
        #expect(warmer[2] < base[2])
        #expect(abs(base.reduce(0, +) - 1) < 1e-12)
        #expect(abs(warmer.reduce(0, +) - 1) < 1e-12)
    }

    @Test func largeConstantOffsetPreservesProbabilities() {
        let base = LensSoftmax.probabilities(logits: [0, 1, 2], temperature: 1)
        let shifted = LensSoftmax.probabilities(logits: [1_000, 1_001, 1_002], temperature: 1)
        #expect(shifted == base)
    }

    @Test func preservesOrderForUnsortedLogits() throws {
        let probabilities = LensSoftmax.probabilities(logits: [2, -1, 2, 0], temperature: 0.5)
        try #require(probabilities.count == 4)
        #expect(probabilities[0] == probabilities[2])
        #expect(probabilities[0] > probabilities[3])
        #expect(probabilities[3] > probabilities[1])
    }
}
