# Diagnosis KAT-009 — Supplier acknowledges Direct LOA - Global (product + services)

Run dloa-open-schedule-product-services_20261209-160405 · 2026-12-09T16:07:59+08:00

## Error
```
locator.fill: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('xpath=(//*[starts-with(normalize-space(text()),\'Document No\') and contains(text(),\':\')]/following::input[@type=\'text\'][1])[last()]').first()[22m
[2m    - locator resolved to <input value="" size="60" type="text" role="textbox" autocomplete="off" aria-disabled="false" aria-readonly="false" aria-multiline="false" id="_BpmTaskList_WAR_NGePportlet_:form:j_idt135" name="_BpmTaskList_WAR_NGePportlet_:form:j_idt135" class="ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all"/>[22m
[2m    - fill("")[22m
[2m  - attempting fill action[22m
[2m    2 × waiting for element to be visible, enabled and editable[22m
[2m      - element is not visible[22m
[2m    - retrying fill action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and editable[22m
[2m      - element is not visible[22m
[2m    - retrying fill action[22m
[2m      - waiting 100ms[22m
[2m    59 × waiting for element to be visible, enabled and editable[22m
[2m       - element is not visible[22m
[2m     - retrying fill action[22m
[2m       - waiting 500ms[22m

```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/task-list?p_auth=ZkNs5cOq&p_p_id=BpmTaskList_WAR_NGePportlet&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&p_p_col_id=column-1&p_p_col_count=2&p_p_col_pos=1&_BpmTaskList_WAR_NGePportlet__facesViewIdRender=%2Fxhtml%2Fbpmtasklist%2FtaskListView.xhtml#!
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
  - menuitem "My Account NURULAIN BINTI HALIM ":
    - img "My Account"
    - text: NURULAIN BINTI HALIM 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/task-list?p_p_auth=wRjng69S&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
    - rowgroup:
      - row "LA260000000004318 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _53_DLOA _AINHALIM 09/12/2026 15:50 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004318"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _53_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _53_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 15:50"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004314 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _45_DLOA _AINHALIM 09/12/2026 15:39 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004314"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _45_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _45_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 15:39"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004313 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _37_DLOA _AINHALIM 09/12/2026 15:36 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004313"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _37_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _37_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 15:36"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004312 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _34_DLOA _AINHALIM 09/12/2026 15:33 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004312"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _34_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _34_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 15:33"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004309 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _21_DLOA _AINHALIM 09/12/2026 15:26 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004309"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _21_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _21_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 15:26"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004305 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _13_DLOA _AINHALIM 09/12/2026 15:00 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004305"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _13_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _13_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 15:00"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004304 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _05_DLOA _AINHALIM 09/12/2026 14:57 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004304"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _05_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _05_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 14:57"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004301 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _29_DLOA _AINHALIM 09/12/2026 14:45 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004301"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _29_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _29_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 14:45"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "LA260000000004299 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _29_DLOA _AINHALIM 09/12/2026 14:27 Pending Acknowledgement Receipt's Letter Of Acceptance Claim":
        - gridcell "LA260000000004299"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _29_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _29_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 14:27"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Claim":
          - button "Claim"
      - row "PI260000000000872 Item Inquiry Title 1 07/12/2026 22:33 10/12/2026 22:33 Pending Supplier Response Claim":
        - gridcell "PI260000000000872"
        - gridcell "Item Inquiry"
        - gridcell "Title 1":
          - link "Title 1":
            - /url: "#"
        - gridcell "07/12/2026 22:33"
        - gridcell "10/12/2026 22:33"
        - gridcell "Pending Supplier Response"
        - gridcell "Claim":
          - button "Claim"
  - text: Page 1 / 20 p p 1 2 3 4 5 6 7 8 9 10 p p My Task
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
    - rowgroup:
      - row "LA260000000004322 Letter of Acceptance (LOA) WIP_JGNUSIK_28370 _07_DLOA _AINHALIM 09/12/2026 16:07 Pending Acknowledgement Receipt's Letter Of Acceptance Release":
        - gridcell "LA260000000004322"
        - gridcell "Letter of Acceptance (LOA)"
        - gridcell "WIP_JGNUSIK_28370 _07_DLOA _AINHALIM":
          - link "WIP_JGNUSIK_28370 _07_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "09/12/2026 16:07"
        - gridcell
        - gridcell "Pending Acknowledgement Receipt's Letter Of Acceptance"
        - gridcell "Release":
          - button "Release"
      - row "CT260000000000841 Amendment With Supplementary Contract CT_24336_WIP_05_DLOA _AINHALIM 02/12/2026 10:45 Pending Supplemental Contract Letter Acknowledgement Release":
        - gridcell "CT260000000000841"
        - gridcell "Amendment With Supplementary Contract"
        - gridcell "CT_24336_WIP_05_DLOA _AINHALIM":
          - link "CT_24336_WIP_05_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "02/12/2026 10:45"
        - gridcell
        - gridcell "Pending Supplemental Contract Letter Acknowledgement"
        - gridcell "Release":
          - button "Release"
      - row "CT260000000000846 Amendment With Supplementary Contract CT_24336_WIP_19_DLOA _AINHALIM 02/12/2026 10:43 Pending Supplemental Contract Letter Acknowledgement Release":
        - gridcell "CT260000000000846"
        - gridcell "Amendment With Supplementary Contract"
        - gridcell "CT_24336_WIP_19_DLOA _AINHALIM":
          - link "CT_24336_WIP_19_DLOA _AINHALIM":
            - /url: "#"
        - gridcell "02/12/2026 10:43"
        - gridcell
        - gridcell "Pending Supplemental Contract Letter Acknowledgement"
        - gridcell "Release":
          - button "Release"
      - row "PO260000000007001 Purchase Order Title 1 16/11/2026 11:06 Pending Invoice Release":
        - gridcell "PO260000000007001"
        - gridcell "Purchase Order"
        - gridcell "Title 1":
          - link "Title 1":
            - /url: "#"
        - gridcell "16/11/2026 11:06"
        - gridcell
        - gridcell "Pending Invoice"
        - gridcell "Release":
          - button "Release"
      - row "CO260000000005157 Purchase Order JGN USIK - FL 24336 - CT260000000001840 Pending Revision (Invoice Cancellation) 14/09/2026 09:58 Pending Revision (Invoice Cancellation)":
        - gridcell "CO260000000005157"
        - gridcell "Purchase Order"
        - gridcell "JGN USIK - FL 24336 - CT260000000001840 Pending Revision (Invoice Cancellation)":
          - link "JGN USIK - FL 24336 - CT260000000001840 Pending Revision (Invoice Cancellation)":
            - /url: "#"
        - gridcell "14/09/2026 09:58"
        - gridcell
        - gridcell "Pending Revision (Invoice Cancellation)"
        - gridcell
      - row "CO260000000005094 Purchase Order JGN USIK - FL 24336 - CT260000000001747 - Pending Revision (Invoice Cancellation) 09/09/2026 14:08 Pending Revision (Invoice Cancellation)":
        - gridcell "CO260000000005094"
        - gridcell "Purchase Order"
        - gridcell "JGN USIK - FL 24336 - CT260000000001747 - Pending Revision (Invoice Cancellation)":
          - link "JGN USIK - FL 24336 - CT260000000001747 - Pending Revision (Invoice Cancellation)":
            - /url: "#"
        - gridcell "09/09/2026 14:08"
        - gridcell
        - gridcell "Pending Revision (Invoice Cancellation)"
        - gridcell
      - row "KU-12082026-0041 Supplier Application Update MOF draft application ( AINHALIM ENTERPRISE ) 12/08/2026 17:25 12/08/2027 17:25 Pending Application Declaration":
        - gridcell "KU-12082026-0041"
        - gridcell "Supplier Application"
        - gridcell "Update MOF draft application ( AINHALIM ENTERPRISE )":
          - link "Update MOF draft application ( AINHALIM ENTERPRISE )":
            - /url: "#"
        - gridcell "12/08/2026 17:25"
        - gridcell "12/08/2027 17:25"
        - gridcell "Pending Application Declaration"
        - gridcell
      - row "CO260000000004803 Purchase Order JGN USIK CR2 - CT260000000000935 - FL24336 - Pending Revision (Invoice Cancellation) 11/08/2026 13:56 Pending Revision (I
```

## Form values (what the page would submit)
```
input/hidden _profileDisciplinaryAction_WAR_NGePportlet_:form = _profileDisciplinaryAction_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/task-list?p_p_id=profileDisciplinaryA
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
input/text _BpmTaskList_WAR_NGePportlet_:form:j_idt135 = 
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
input/hidden _BpmTaskList_WAR_NGePportlet_:form:normalViewPanelId_collapsed = true
```

## SIT database
- LA LA260000000004322: 62504 Pending Acknowledgement Receipt's Letter Of Acceptance · open tasks: Accept Manual LOA → 880801029878, nurulainmof
