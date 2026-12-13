# Diagnosis KAT-057 — Prepare Contract Request from a contract

Run fl-cr-revise_20261214-005931 · 2026-12-14T01:00:54+08:00

## Error
```
locator.fill: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('//textarea[@name=\'_flContractRequest_WAR_NGePportlet_:form:title\']').first()[22m

```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/contract-list#!
- Title: Contract List - ePerolehan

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
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/contract-list?p_p_auth=Zh5IQBFN&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
      - link "My Application":
        - /url: http://ngepsit.eperolehan.com.my/web/epapp/my-application
      - text: /
    - listitem:
      - link "Fulfilment":
        - /url: http://ngepsit.eperolehan.com.my/web/epapp/fullfillment
      - text: /
    - listitem:
      - link "Contract List":
        - /url: "#"
- main:
  - heading "Contract List Contract List" [level=1]
  - text: Only active contract will be displayed.
  - table:
    - rowgroup:
      - row "Search Contract List Letter Of Acceptance (LOA) No. LA260000000004233 Search":
        - cell "Search Contract List"
        - cell "Letter Of Acceptance (LOA) No.":
          - textbox
          - text: Letter Of Acceptance (LOA) No.
        - cell "LA260000000004233":
          - textbox: LA260000000004233
        - cell "Search":
          - button "Search"
  - grid:
    - rowgroup:
      - row "Contract No. Contract Name Schedule/Phase No. (Schedule Type) Physical Treasury Circular (PP) No. Period (Start) Period (End) Fulfilment Type Contract Type Supplier Name Action":
        - columnheader
        - columnheader "Contract No."
        - columnheader "Contract Name"
        - columnheader "Schedule/Phase No. (Schedule Type)"
        - columnheader "Physical Treasury Circular (PP) No."
        - columnheader "Period (Start)"
        - columnheader "Period (End)"
        - columnheader "Fulfilment Type"
        - columnheader "Contract Type"
        - columnheader "Supplier Name"
        - columnheader "Action"
    - rowgroup
    - rowgroup:
      - row "No records found":
        - gridcell "No records found"
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
```

## Form values (what the page would submit)
```
input/hidden _flContractList_WAR_NGePportlet_:form = _flContractList_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/contract-list?p_p_id=flContractList_W
select/select-one _flContractList_WAR_NGePportlet_:form:j_idt15_input = 11 [Letter Of Acceptance (LOA) No.]
input/text _flContractList_WAR_NGePportlet_:form:j_idt15_focus = 
input/text _flContractList_WAR_NGePportlet_:form:searchContractCriteria = LA260000000004233
```

## SIT database
- LA LA260000000004233: 62506 Letter of Acceptance Completed · no open task
