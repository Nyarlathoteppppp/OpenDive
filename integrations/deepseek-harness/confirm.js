// Executed by macOS JavaScript for Automation. Input is plain text on stdin.
ObjC.import('AppKit')

function run() {
  const data = $.NSFileHandle.fileHandleWithStandardInput.readDataToEndOfFile
  const text = $.NSString.alloc.initWithDataEncoding(data, $.NSUTF8StringEncoding)
  const zh = ObjC.unwrap($.NSLocale.preferredLanguages.firstObject).startsWith('zh')
  const app = $.NSApplication.sharedApplication
  app.setActivationPolicy($.NSApplicationActivationPolicyAccessory)
  const alert = $.NSAlert.alloc.init
  alert.messageText = zh ? 'OpenDive · 启动桌面指引？' : 'OpenDive · Start desktop guidance?'
  const detail = zh
    ? '将下方步骤发送给本机正在运行的 OpenDive / Freefall 会话并切换到指引模式。桌面端会把共享画面发送给它配置的模型，可能产生 API 费用。'
    : 'Send this step to the running OpenDive / Freefall session in Guide mode. The desktop app shares screen content with its configured model. API charges may apply.'
  alert.informativeText = detail + '\n\n' + ObjC.unwrap(text)
  alert.addButtonWithTitle(zh ? '取消' : 'Cancel')
  alert.addButtonWithTitle(zh ? '开始指引' : 'Start guide')
  app.activateIgnoringOtherApps(true)
  return Number(alert.runModal) === Number($.NSAlertSecondButtonReturn) ? 'yes' : 'no'
}
