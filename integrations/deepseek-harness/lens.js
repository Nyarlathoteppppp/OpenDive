// Run with /usr/bin/osascript -l JavaScript. The host closes stdin after one JSON request.
ObjC.import('AppKit')
ObjC.import('QuartzCore')

function readRequest() {
  const data = $.NSFileHandle.fileHandleWithStandardInput.readDataToEndOfFile
  return JSON.parse(ObjC.unwrap($.NSString.alloc.initWithDataEncoding(data, $.NSUTF8StringEncoding)))
}

function run(argv) {
  const testing = argv.includes('--self-test')
  const request = testing ? {
    title: '检查原型 · OpenDive',
    items: ['保留原文 📋', 'Review notes', '核对多行文字。'.repeat(80), 'longword'.repeat(90)],
  } : readRequest()

  const app = $.NSApplication.sharedApplication
  app.setActivationPolicy($.NSApplicationActivationPolicyAccessory)
  const rect = $.NSMakeRect
  const screen = $.NSScreen.mainScreen.visibleFrame
  const width = 360, inset = 20, inner = width - 2 * inset, header = 56
  const rows = []
  const count = $.NSTextField.labelWithString('')
  const progress = $.NSProgressIndicator.alloc.initWithFrame(rect(inset, 4, inner, 6))
  progress.controlSize = $.NSControlSizeSmall
  progress.indeterminate = false
  progress.maxValue = request.items.length

  function report() {
    const done = rows.filter(row => row.box.state === $.NSControlStateValueOn).map(row => Number(row.box.tag))
    count.stringValue = done.length + ' / ' + rows.length
    progress.doubleValue = done.length
    const line = JSON.stringify({ done }) + '\n'
    $.NSFileHandle.fileHandleWithStandardOutput.writeData($(line).dataUsingEncoding($.NSUTF8StringEncoding))
  }

  ObjC.registerSubclass({
    name: 'OpenDiveChecklist', superclass: 'NSObject', protocols: ['NSWindowDelegate'],
    methods: {
      'toggle:': { types: ['void', ['id']], implementation: function (sender) {
        const row = rows[sender.tag]
        sender.attributedTitle = sender.state === $.NSControlStateValueOn ? row.checked : row.plain
        report()
      } },
      'windowWillClose:': { types: ['void', ['id']], implementation: function () {
        app.stop(null)
        // A programmatic close can arrive while AppKit is waiting for the next event.
        const wake = $.NSEvent.otherEventWithTypeLocationModifierFlagsTimestampWindowNumberContextSubtypeData1Data2(
          $.NSEventTypeApplicationDefined, $.NSMakePoint(0, 0), 0, 0, 0, null, 0, 0, 0)
        app.postEventAtStart(wake, true)
      } },
    },
  })
  const controller = $.OpenDiveChecklist.alloc.init

  // Measure against the real font and column width, including the checkbox glyph.
  ObjC.registerSubclass({
    name: 'OpenDiveList', superclass: 'NSView',
    methods: { isFlipped: { types: ['bool', []], implementation: function () { return true } } },
  })
  const doc = $.OpenDiveList.alloc.initWithFrame(rect(0, 0, width, 0))
  const title = $.NSTextField.wrappingLabelWithString(request.title)
  title.font = $.NSFont.systemFontOfSizeWeight(18, $.NSFontWeightSemibold)
  title.preferredMaxLayoutWidth = inner
  const titleHeight = Math.ceil(title.fittingSize.height)
  title.frame = rect(inset, 10, inner, titleHeight)
  doc.addSubview(title)
  let y = titleHeight + 18
  request.items.forEach((text, index) => {
    const box = $.NSButton.checkboxWithTitleTargetAction(text, controller, 'toggle:')
    box.tag = index
    box.font = $.NSFont.systemFontOfSize(14)
    box.cell.wraps = true
    box.cell.lineBreakMode = $.NSLineBreakByWordWrapping
    const height = Math.ceil(box.cell.cellSizeForBounds(rect(0, 0, inner, Number.MAX_VALUE)).height)
    box.frame = rect(inset, y + 9, inner, height)
    doc.addSubview(box)
    const plain = box.attributedTitle
    const checked = plain.mutableCopy
    const range = $.NSMakeRange(0, checked.length)
    checked.addAttributeValueRange($.NSStrikethroughStyleAttributeName, $(1), range)
    checked.addAttributeValueRange($.NSForegroundColorAttributeName, $.NSColor.secondaryLabelColor, range)
    rows.push({ box, plain, checked })
    y += height + 18
    if (index < request.items.length - 1) {
      const line = $.NSBox.alloc.initWithFrame(rect(inset + 22, y - 1, inner - 22, 2))
      line.boxType = $.NSBoxSeparator
      doc.addSubview(line)
    }
  })
  doc.frame = rect(0, 0, width, y + 12)
  const height = Math.min(header + doc.frame.size.height, Math.floor(screen.size.height * 0.72), 540)
  const frame = rect(screen.origin.x + screen.size.width - width - 24,
    screen.origin.y + screen.size.height - height - 24, width, height)
  const panel = $.NSPanel.alloc.initWithContentRectStyleMaskBackingDefer(
    frame, $.NSWindowStyleMaskNonactivatingPanel, $.NSBackingStoreBuffered, false)
  panel.title = 'OpenDive'
  panel.releasedWhenClosed = false
  panel.delegate = controller
  panel.opaque = false
  panel.backgroundColor = $.NSColor.clearColor
  panel.hasShadow = true
  panel.floatingPanel = true
  panel.level = $.NSFloatingWindowLevel
  panel.hidesOnDeactivate = false
  panel.becomesKeyOnlyIfNeeded = true
  panel.movableByWindowBackground = true
  panel.collectionBehavior = $.NSWindowCollectionBehaviorCanJoinAllSpaces | $.NSWindowCollectionBehaviorFullScreenAuxiliary

  const surface = $.NSVisualEffectView.alloc.initWithFrame(panel.contentView.bounds)
  surface.material = $.NSVisualEffectMaterialPopover
  surface.blendingMode = $.NSVisualEffectBlendingModeBehindWindow
  surface.state = $.NSVisualEffectStateActive
  surface.wantsLayer = true
  surface.layer.cornerRadius = 18
  surface.layer.masksToBounds = true
  panel.contentView = surface

  const bar = $.NSView.alloc.initWithFrame(rect(0, height - header, width, header))
  surface.addSubview(bar)
  const icon = $.NSImageView.imageViewWithImage($.NSImage.imageWithSystemSymbolNameAccessibilityDescription('checklist', 'OpenDive'))
  icon.contentTintColor = $.NSColor.systemTealColor
  icon.frame = rect(inset, 19, 20, 20)
  bar.addSubview(icon)
  const brand = $.NSTextField.labelWithString('OpenDive')
  brand.font = $.NSFont.systemFontOfSizeWeight(14, $.NSFontWeightSemibold)
  brand.frame = rect(inset + 26, 19, 100, 20)
  bar.addSubview(brand)
  count.alignment = $.NSTextAlignmentRight
  count.font = $.NSFont.monospacedDigitSystemFontOfSizeWeight(12, $.NSFontWeightMedium)
  count.textColor = $.NSColor.secondaryLabelColor
  count.frame = rect(width - 152, 19, 96, 18)
  bar.addSubview(count)
  bar.addSubview(progress)
  const xmark = $.NSImage.imageWithSystemSymbolNameAccessibilityDescription('xmark.circle.fill', 'Close OpenDive')
  const close = $.NSButton.buttonWithImageTargetAction(xmark, panel, 'close')
  close.bordered = false
  close.contentTintColor = $.NSColor.secondaryLabelColor
  close.frame = rect(width - 44, 15, 28, 28)
  bar.addSubview(close)

  const scroll = $.NSScrollView.alloc.initWithFrame(rect(0, 0, width, height - header))
  scroll.drawsBackground = false
  scroll.hasVerticalScroller = true
  scroll.scrollerStyle = $.NSScrollerStyleOverlay
  scroll.documentView = doc
  surface.addSubview(scroll)

  if (testing) {
    if (panel.visible || panel.canBecomeKeyWindow || scroll.documentVisibleRect.origin.y !== 0 ||
        scroll.documentVisibleRect.size.height >= doc.frame.size.height ||
        rows[2].box.frame.size.height <= rows[0].box.frame.size.height ||
        rows[3].box.frame.size.height <= rows[0].box.frame.size.height) throw Error('Panel layout failed')
    // Exercise the real event loop and close handler without ordering the panel onto the screen.
    rows[1].box.performSelectorWithObjectAfterDelay('performClick:', null, 0.1)
    rows[0].box.performSelectorWithObjectAfterDelay('performClick:', null, 0.2)
    rows[1].box.performSelectorWithObjectAfterDelay('performClick:', null, 0.3)
    close.performSelectorWithObjectAfterDelay('performClick:', null, 0.4)
  } else {
    panel.orderFrontRegardless
  }
  report()
  app.run
  if (testing && (ObjC.unwrap(count.stringValue) !== '1 / 4' || progress.doubleValue !== 1)) throw Error('Toggle failed')
}
