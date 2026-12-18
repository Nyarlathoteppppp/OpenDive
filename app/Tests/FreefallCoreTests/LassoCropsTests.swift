import Foundation
import Testing
@testable import FreefallCore

struct LassoCropsTests {
    let left = Mapping(shotW: 200, shotH: 200, display:
        DisplayGeometry(id: 7, x: -100, y: 0, widthPt: 100, heightPt: 100, scale: 2))
    let right = Mapping(shotW: 100, shotH: 100, display:
        DisplayGeometry(id: 3, x: 0, y: 0, widthPt: 100, heightPt: 100, scale: 1))

    @Test func splitAcrossDifferentScales() {
        let selection = CGRect(x: -10, y: 10, width: 20, height: 20)
        #expect(LassoCrops.split(selection, across: [left, right]) == [
            .init(displayID: 7, pixels: [180, 20, 20, 40]),
            .init(displayID: 3, pixels: [0, 10, 10, 20]),
        ])
    }

    @Test(arguments: [
        CGRect(x: 110, y: 10, width: 20, height: 20),
        CGRect(x: -10, y: 100, width: 20, height: 20),
    ])
    func outsideOrTouchingAnEdge(_ selection: CGRect) {
        #expect(LassoCrops.split(selection, across: [left, right]).isEmpty)
    }

    @Test func usesDownsampledFrameDimensionsAndSkipsAdjacentDisplay() {
        let reduced = Mapping(shotW: 50, shotH: 50, display: left.display)
        let selection = CGRect(x: -20, y: 10, width: 20, height: 30)
        #expect(LassoCrops.split(selection, across: [reduced, right]) == [
            .init(displayID: 7, pixels: [40, 5, 10, 15]),
        ])
    }
}
