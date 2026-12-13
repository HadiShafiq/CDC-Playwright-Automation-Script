# Diagnosis KAT-023 — Prepare Request Note from a closed Simple Quote

Run dloa-from-dp-rn_20261213-085323 · 2026-12-13T09:36:36+08:00

## Error
```
SQ260000000002414 is not in this account's My Task (no result)
```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/task-list#!
- Title: Task List - ePerolehan

```yaml
- link "Skip to Content":
  - /url: "#main-content"
- menubar "Dockbar"
- menubar "Dockbar":
  - menuitem "My Sites "
  - listitem:
    - link:
      - /url: /web/epapp/notifications
      - img
  - menuitem "My Account Khairulakilah Binti Megat Sharuddin ":
    - img "My Account"
    - text: Khairulakilah Binti Megat Sharuddin 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/task-list?p_p_auth=eNtzhF8d&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
      - img "eP App"
  - navigation:
    - menubar "Site Pages":
      - menuitem "Overview"
      - menuitem "My Application "
      - menuitem "Task List"
      - menuitem "Notice Board"
      - menuitem "Information "
      - menuitem "More "
      - menuitem "Reports "
- navigation:
  - list "Breadcrumb":
    - listitem:
      - link "eP App":
        - /url: /web/epapp
      - text: /
    - listitem:
      - link "Task List":
        - /url: "#"
- main:
  - heading "Task List Task List" [level=1]
  - text: Group Task
  - link:
    - /url: javascript:void(0)
  - grid:
    - rowgroup:
      - row "Document No Document Type Description Created Date Due Date Status Action":
        - columnheader "Document No"
        - columnheader "Document Type"
        - columnheader "Description"
        - columnheader "Created Date"
        - columnheader "Due Date"
        - columnheader "Status"
        - columnheader "Action"
    - rowgroup
    - rowgroup
  - text: Page 20 / 20 p p 11 12 13 14 15 16 17 18 19 20 p p My Task
  - link:
    - /url: javascript:void(0)
  - table:
    - rowgroup:
      - 'row "Document No : SQ260000000002414 Document Type : All All"':
        - cell "Document No :"
        - cell "SQ260000000002414":
          - textbox: SQ260000000002414
        - cell "Document Type :"
        - cell "All All":
          - combobox:
            - option "All" [selected]
            - option "Amendment With Supplementary Contract"
            - option "Bpk Approval"
            - option "Committee Approval"
            - option "Contract Request"
            - option "Fulfilment Received Note"
            - option "Item Inquiry"
            - option "Letter of Acceptance (LOA)"
            - option "Letter of Intent (LOI)"
            - option "Procurement Board Approval"
            - option "Proposal Evaluation"
            - option "Proposal Evaluation (Technical)"
            - option "Ptj Approval"
            - option "Purchase In Default"
            - option "Purchase Request"
            - option "Quotation/Tender"
            - option "Request Note"
            - option "Shipping Instruction"
            - option "Simple Quote"
            - option "Specification"
            - option "Supplier Finalization"
          - textbox
          - text: All
      - 'row "Status : - Select One - - Select One -"':
        - cell "Status :"
        - cell "- Select One - - Select One -":
          - combobox [disabled]:
            - option "- Select One -" [selected]
          - textbox
          - text: "- Select One -"
        - cell
        - cell
      - 'row "Created From : ui-button Created To : ui-button"':
        - cell "Created From :"
        - cell "ui-button":
          - textbox
          - button "ui-button"
        - cell "Created To :"
        - cell "ui-button":
          - textbox
          - button "ui-button"
      - 'row "Sort By : Created Date Created Date Order By : Descending Descending"':
        - cell "Sort By :"
        - cell "Created Date Created Date":
          - combobox:
            - option "Created Date" [selected]
            - option "Document No"
          - textbox
          - text: Created Date
        - cell "Order By :"
        - cell "Descending Descending":
          - combobox:
            - option "Descending" [selected]
            - option "Ascending"
          - textbox
          - text: Descending
  - button "Reset"
  - button "Search"
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
```

## Form values (what the page would submit)
```
input/hidden _BpmTaskList_WAR_NGePportlet_:form = _BpmTaskList_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/task-list?p_p_id=BpmTaskList_WAR_NGeP
select/select-one _BpmTaskList_WAR_NGePportlet_:form:j_idt10:j_idt20_input =  [- Select One -]
input/text _BpmTaskList_WAR_NGePportlet_:form:j_idt10:j_idt20_focus = 
input/text _BpmTaskList_WAR_NGePportlet_:form:j_idt10:j_idt23 = 
input/hidden _BpmTaskList_WAR_NGePportlet_:form:j_idt10:j_idt19_collapsed = false
input/hidden _BpmTaskList_WAR_NGePportlet_:form:j_idt10:j_idt27_collapsed = false
input/text _BpmTaskList_WAR_NGePportlet_:form:j_idt46 = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:docTypeAnvanceId_input =  [All]
input/text _BpmTaskList_WAR_NGePportlet_:form:docTypeAnvanceId_focus = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:docStatusGroup_input = 0 [- Select One -]
input/text _BpmTaskList_WAR_NGePportlet_:form:docStatusGroup_focus = 
input/text _BpmTaskList_WAR_NGePportlet_:form:groupTaskCreatedDateFrom_input = 
input/text _BpmTaskList_WAR_NGePportlet_:form:groupTaskCreatedDateTo_input = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:taskListSortByGroup_input = CREATEDATE [Created Date]
input/text _BpmTaskList_WAR_NGePportlet_:form:taskListSortByGroup_focus = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:taskListOrderByGroup_input = false [Descending]
input/text _BpmTaskList_WAR_NGePportlet_:form:taskListOrderByGroup_focus = 
input/hidden _BpmTaskList_WAR_NGePportlet_:form:advanceViewPanelId_collapsed = true
input/text _BpmTaskList_WAR_NGePportlet_:form:j_idt135 = SQ260000000002414
select/select-one _BpmTaskList_WAR_NGePportlet_:form:docTypeNormalId_input =  [All]
input/text _BpmTaskList_WAR_NGePportlet_:form:docTypeNormalId_focus = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:docStatus_input = 0 [- Select One -]
input/text _BpmTaskList_WAR_NGePportlet_:form:docStatus_focus = 
input/text _BpmTaskList_WAR_NGePportlet_:form:myTaskCreatedDateFrom_input = 
input/text _BpmTaskList_WAR_NGePportlet_:form:myTaskCreatedDateTo_input = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:taskListSortBy_input = CREATEDATE [Created Date]
input/text _BpmTaskList_WAR_NGePportlet_:form:taskListSortBy_focus = 
select/select-one _BpmTaskList_WAR_NGePportlet_:form:taskListOrderBy_input = false [Descending]
input/text _BpmTaskList_WAR_NGePportlet_:form:taskListOrderBy_focus = 
input/hidden _BpmTaskList_WAR_NGePportlet_:form:normalViewPanelId_collapsed = false
```

## SIT database
- SQ SQ260000000002414: 60852 Pending Request Note Creation · open tasks: Prepare Request Note → 710527085562
