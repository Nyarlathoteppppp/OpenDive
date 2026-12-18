import Foundation
import Testing
@testable import FreefallApp

@Test func historyDetailIgnoresASelectionHiddenBySearch() {
    let date = Date(timeIntervalSince1970: 0)
    let unrelated = TaskRecord(id: "1", title: "Shopping", state: "done", started: date, mode: "dryRun")
    let matching = TaskRecord(id: "2", title: "Draft notes", state: "done", started: date, mode: "dryRun")

    #expect(HistoryView.detailTask(from: [unrelated, matching], matching: "NOTES", selection: unrelated.id)?.id == matching.id)
    #expect(HistoryView.detailTask(from: [unrelated], matching: "notes", selection: unrelated.id) == nil)
    #expect(HistoryView.detailTask(from: [unrelated, matching], matching: "", selection: unrelated.id)?.id == unrelated.id)
}

@Test func historySearchIgnoresLeadingAndTrailingWhitespace() {
    let date = Date(timeIntervalSince1970: 0)
    let unrelated = TaskRecord(id: "1", title: "Shopping", state: "done", started: date, mode: "dryRun")
    let matching = TaskRecord(id: "2", title: "Draft notes", state: "done", started: date, mode: "dryRun")
    let tasks = [unrelated, matching]

    #expect(HistoryView.filter(tasks, matching: "  draft notes\n") == [matching])
    #expect(HistoryView.detailTask(from: tasks, matching: "\t \n", selection: unrelated.id)?.id == unrelated.id)
    #expect(HistoryView.filter(tasks, matching: "draft  notes").isEmpty)
}

@Test func historySearchFindsChineseNotesAndVisibleStepsOnly() {
    let step = Step(id: "1", line: "press cmd+s", text: "Saved document", status: .done)
    let task = TaskRecord(id: "1", title: "Draft", state: "done", started: Date(timeIntervalSince1970: 0),
                          mode: "dryRun", notes: ["版本一", "本周实验记录"], steps: [step])

    #expect(HistoryView.filter([task], matching: "  实验记录\n") == [task])
    #expect(HistoryView.filter([task], matching: "\tSAVED doc ") == [task])
    #expect(HistoryView.filter([task], matching: "cmd+s").isEmpty)
}

@Test func historySearchKeepsOrderAndSelectionWithoutRepeatingMatches() {
    let date = Date(timeIntervalSince1970: 0)
    let step = Step(id: "1", line: "press cmd+s", text: "Saved draft", status: .done)
    let first = TaskRecord(id: "3", title: "Draft", state: "done", started: date, mode: "dryRun",
                           notes: ["Draft ready"], steps: [step])
    let hidden = TaskRecord(id: "2", title: "Shopping", state: "done", started: date, mode: "dryRun")
    let last = TaskRecord(id: "1", title: "Review", state: "done", started: date, mode: "dryRun", notes: ["Final draft"])
    let tasks = [first, hidden, last]

    #expect(HistoryView.filter(tasks, matching: "DRAFT") == [first, last])
    #expect(HistoryView.detailTask(from: tasks, matching: "draft", selection: last.id)?.id == last.id)
    #expect(HistoryView.detailTask(from: tasks, matching: "saved", selection: hidden.id)?.id == first.id)
}
