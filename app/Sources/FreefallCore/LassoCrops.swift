import Foundation

public enum LassoCrops {
    public struct Crop: Equatable, Sendable {
        public let displayID: UInt32
        /// Frame-local pixels in [x, y, width, height] order.
        public let pixels: [Int]
    }

    /// Split a selection in Quartz global points, preserving the order of intersected frames.
    public static func split(_ selection: CGRect, across mappings: [Mapping]) -> [Crop] {
        let bounds = (x: Double(selection.minX), y: Double(selection.minY),
                      w: Double(selection.width), h: Double(selection.height))
        return mappings.compactMap { mapping in
            guard let pixels = CaptureSource.maskRects(windows: [bounds], mapping: mapping).first else { return nil }
            return Crop(displayID: mapping.display.id, pixels: pixels)
        }
    }
}
