# Flow run qt-loa-no-loi_20261130-121320

| | |
|---|---|
| Flow | qt-loa-no-loi — QT at SF 62213, no LOI, to Letter of Acceptance verified (LA 62506) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T12:13:20+08:00 / 2026-11-30T13:09:27+08:00 |
| Documents | QT QT260000000004618, LA LA260000000004263 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-024 Award without a Letter of Intent: LOI Required = No | VERIFIED (3 attempts) | LOI_NOT_REQUIRED |  | Katalon default account of the step |   |
| 2 | QT-021 Prepare the Letter of Acceptance and submit it | VERIFIED (3 attempts) | QT_LOA_SUBMITTED | LA LA260000000004263 | Katalon default account of the step |   |
| 3 | QT-025 Approve the QT Letter of Acceptance (only when SIT asks for approval) | not run |  |  |  |   |
| 4 | QT-022 Supplier accepts the Letter of Acceptance | VERIFIED | QT_LOA_ACCEPTED |  | Katalon default account of the step |   |
| 5 | QT-023 Desk Officer verifies the accepted Letter of Acceptance | VERIFIED | QT_LOA_VERIFIED |  | Katalon default account of the step |   |

## Application messages per step

**QT-024** attempt 2026-11-30T12:13:25+08:00 → failed · evidence `evidence\SIT\FLOW\qt-loa-no-loi\01_QT-024\2026-11-30_121320`

**QT-024** attempt 2026-11-30T12:38:23+08:00 → failed · evidence `evidence\SIT\FLOW\qt-loa-no-loi\01_QT-024\2026-11-30_123811`

**QT-024** attempt 2026-11-30T13:00:55+08:00 → verified · evidence `evidence\SIT\FLOW\qt-loa-no-loi\01_QT-024\2026-11-30_130046`
- info: Quotation/Tender QT260000000004618 is saved.
- info: Quotation/Tender QT260000000004618 is submitted successfully.

**QT-021** attempt 2026-11-30T13:01:21+08:00 → failed · evidence `evidence\SIT\FLOW\qt-loa-no-loi\02_QT-021\2026-11-30_130046`
- error: Accumulated Procurement Amount can exceed Contract Value is mandatory.

**QT-021** attempt 2026-11-30T13:03:38+08:00 → failed · evidence `evidence\SIT\FLOW\qt-loa-no-loi\02_QT-021\2026-11-30_130319`
- error: Accumulated Procurement Amount can exceed Contract Value is mandatory.

**QT-021** attempt 2026-11-30T13:05:31+08:00 → verified · evidence `evidence\SIT\FLOW\qt-loa-no-loi\02_QT-021\2026-11-30_130519`
- info: Letter of Acceptance (LOA) LA260000000004263 has been successfully saved. Further action needs to be taken through Task List.
- info: Letter of Acceptance (LOA) LA260000000004263 is successfully saved.
- info: Letter of Acceptance (LOA) LA260000000004263 is submitted successfully.

**QT-022** attempt 2026-11-30T13:06:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-loa-no-loi\04_QT-022\2026-11-30_130519`
- info: Letter Of Acceptance LA260000000004263 is accepted successfully.

**QT-023** attempt 2026-11-30T13:06:53+08:00 → verified · evidence `evidence\SIT\FLOW\qt-loa-no-loi\05_QT-023\2026-11-30_130519`
- info: Letter of Acceptance (LOA) LA260000000004263 is completed.

