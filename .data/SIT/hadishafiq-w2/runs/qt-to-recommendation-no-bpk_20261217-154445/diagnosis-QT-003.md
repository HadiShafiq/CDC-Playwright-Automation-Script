# Diagnosis QT-003 — Approve the QT and its committee formation

Run qt-to-recommendation-no-bpk_20261217-154445 · 2026-12-18T14:52:55+08:00

## Error
```
Login as 580401035583 failed: still on the SSO page (wrong password, or the account is not active yet)
```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/dashboard
- Title: Overview - ePerolehan

```yaml
- link "Skip to Content":
  - /url: "#main-content"
- menubar "Dockbar"
- menubar "Dockbar":
  - menuitem "My Sites "
  - listitem:
    - link "6145":
      - /url: javascript:void(0);
      - img
      - text: "6145"
  - menuitem "My Account Hashmuddin Bin Mohammad ":
    - img "My Account"
    - text: Hashmuddin Bin Mohammad 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_auth=GKynRPKF&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
      - link "Overview":
        - /url: http://ngepsit.eperolehan.com.my/web/epapp/dashboard
- main:
  - text: Welcome, Hashmuddin Bin Mohammad Your last login was on 18 December 2026 14:48:53 GMT+8
  - table:
    - rowgroup:
      - row:
        - cell
  - heading "MyGPKI POC MyGPKI POC" [level=1]
  - table:
    - rowgroup:
      - row "Activate OTP":
        - cell "Activate OTP":
          - link "Activate OTP":
            - /url: "#"
      - row "Deactivate OTP":
        - cell "Deactivate OTP":
          - link "Deactivate OTP":
            - /url: "#"
  - heading "Quick Links Quick Links" [level=1]
  - img
  - text: Quotation/Tender
  - list:
    - listitem:
      - img
      - link "Create Quotation/Tender":
        - /url: /web/epapp/create-quotation-tender
    - listitem:
      - img
      - link "Quotation/Tender Maintenance":
        - /url: /web/epapp/quotation-tender-maintenance
    - listitem:
      - img
      - link "Bidding Management":
        - /url: /web/epapp/bidding-management
    - listitem:
      - img
      - link "Create LOA":
        - /url: /web/epapp/create-manual-sourcing
    - listitem:
      - img
      - link "No. Of Supplier Based On Criteria":
        - /url: /web/epapp/no-of-supplier
    - listitem:
      - img
      - link "Market Research":
        - /url: /web/epapp/market-research
    - listitem:
      - img
      - link "Desk Officer Maintenance":
        - /url: /web/epapp/desk-officer-maintenance
    - listitem:
      - img
      - link "Quotation/Tender Finalization Committee":
        - /url: /web/epapp/jawatankuasa-pemilihan-akhir-pembekal-sebut-harga/tender
    - listitem:
      - img
      - link "Finalization Committee Maintenance":
        - /url: /web/epapp/penyelenggaraan-jawatankuasa-pemilihan-akhir-pembekal
  - img
  - text: Direct Purchase
  - list:
    - listitem:
      - img
      - link "Catalogue Search":
        - /url: /web/epapp/catalogue-search
    - listitem:
      - img
      - link "Direct Purchase Maintenance":
        - /url: /web/epapp/direct-purchase-maintenance
  - img
  - text: Contract Management
  - list:
    - listitem:
      - img
      - link "Contract Maintenance":
        - /url: /web/epapp/contract-maintenance
  - img
  - text: Fulfilment
  - list:
    - listitem:
      - img
      - link "Fulfilment Maintenance":
        - /url: /web/epapp/fulfilment-maintenance
    - listitem:
      - img
      - link "Year End Process Task":
        - /url: /web/epapp/year-end-process-task
  - img
  - text: Template Maintenance
  - list:
    - listitem:
      - img
      - link "Template Specification Maintenance":
        - /url: /web/epapp/template-maintenance
    - listitem:
      - img
      - link "Template Document Maintenance":
        - /url: /web/epapp/template-document-maintenance
  - img
  - text: Audit
  - list:
    - listitem:
      - img
      - link "Procurement Plan Search":
        - /url: /web/epapp/procurement-plan-search
    - listitem:
      - img
      - link "Direct Purchase Search":
        - /url: /web/epapp/direct-purchase-search
    - listitem:
      - img
      - link "Fulfilment Search":
        - /url: /web/epapp/fulfilment-search
    - listitem:
      - img
      - link "Contract Management Search":
        - /url: /web/epapp/contract-search
    - listitem:
      - img
      - link "Quotation /Tender Search":
        - /url: /web/epapp/quotation-tender-search
  - heading "Temp User Search Temp User Search" [level=1]
  - table:
    - rowgroup:
      - row "Login ID":
        - rowheader "Login ID"
        - cell:
          - textbox
        - rowheader
        - cell
      - row "Search":
        - cell "Search":
          - button "Search"
  - table:
    - rowgroup:
      - row "Result Login ID:":
        - rowheader "Result Login ID:"
        - cell
  - grid:
    - rowgroup:
      - row "PM LIFERAY OIM":
        - columnheader "PM"
        - columnheader "LIFERAY"
        - columnheader "OIM"
    - rowgroup
    - rowgroup:
      - row "No Record Found.":
        - gridcell "No Record Found."
  - table:
    - rowgroup:
      - row "PM Liferay OIM":
        - columnheader "PM"
        - columnheader "Liferay"
        - columnheader "OIM"
      - row:
        - cell:
          - grid:
            - rowgroup:
              - row "Role Name":
                - columnheader "Role Name"
            - rowgroup
            - rowgroup:
              - row "No Record Found.":
                - gridcell "No Record Found."
        - cell:
          - grid:
            - rowgroup:
              - row "Role Name":
                - columnheader "Role Name"
            - rowgroup
            - rowgroup:
              - row "No Record Found.":
                - gridcell "No Record Found."
        - cell:
          - grid:
            - rowgroup:
              - row "Role Name":
                - columnheader "Role Name"
            - rowgroup
            - rowgroup:
              - row "No Record Found.":
                - gridcell "No Record Found."
  - heading "Task Status Search Task Status Search" [level=1]
  - table:
    - rowgroup:
      - row "Document Number Search":
        - cell "Document Number"
        - cell:
          - textbox
        - cell "Search":
          - button "Search"
  - grid:
    - rowgroup:
      - row "Task Id Task Name Assignees Claimed by Status Instance Version":
        - columnheader "Task Id"
        - columnheader "Task Name"
        - columnheader "Assignees"
        - columnheader "Claimed by"
        - columnheader "Status"
        - columnheader "Instance"
        - columnheader "Version"
    - rowgroup
    - rowgroup:
      - row "No records found.":
        - gridcell "No records found."
  - table:
    - rowgroup:
      - 'row "Current Build: N/A"':
        - 'cell "Current Build: N/A"'
  - combobox "Language (Changing the value of this field will reload the page.)":
    - option "Bahasa Melayu"
    - option "English" [selected]
  - heading "Customer Support Customer Support" [level=1]
  - text: 24-Hour Customer Support Supplier
  - img
  - text: ": +603 7985 7777"
  - img
  - text: ": +603 7787 1001"
  - img
  - text: ":"
  - link:
    - /url: "#"
    - img
  - text: Government
  - img
  - text: ": +603 7985 7888"
  - img
  - text: ": +603 7787 1001"
  - img
  - text: ":"
  - link:
    - /url: "#"
    - img
  - heading "System Announcement System Announcement" [level=1]
  - table:
    - rowgroup:
      - row "5/5/2014 Pilot Launch on Applications eProcurement of Ministry of Finance Malaysia":
        - cell "5/5/2014":
          - strong: 5/5/2014
        - cell "Pilot Launch on Applications eProcurement of Ministry of Finance Malaysia":
          - link "Pilot Launch on Applications eProcurement of Ministry of Finance Malaysia":
            - /url: http://ngepsit.eperolehan.com.my/web/epapp/sys-announcement?p_p_id=systemannouncementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-5&p_p_col_pos=3&p_p_col_count=4&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fsystemannouncementdetail%2Farticle.jsp&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=39145&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=22621&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Pilot+Launch+on+Applications+eProcurement+of+Ministry+of+Finance+Malaysia&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.1
      - row "28/4/2014 Pilot Launch NextGen eProcurement Portal":
        - cell "28/4/2014":
          - strong: 28/4/2014
        - cell "Pilot Launch NextGen eProcurement Portal":
          - link "Pilot Launch NextGen eProcurement Portal":
            - /url: http://ngepsit.eperolehan.com.my/web/epapp/sys-announcement?p_p_id=systemannouncementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-5&p_p_col_pos=3&p_p_col_count=4&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fsystemannouncementdetail%2Farticle.jsp&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=39123&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=22621&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Pilot+Launch+NextGen+eProcurement+Portal&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.1
  - link "» More Announcements":
    - /url: http://ngepsit.eperolehan.com.my/web/epapp/sys-announcement?p_p_id=systemannouncementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_state=normal&p_p_col_id=column-5&p_p_col_pos=3&p_p_col_count=4&_systemannouncementdetail_WAR_NGePRevampMainPortletportlet_tabs1=Current
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
```

## Form values (what the page would submit)
```
input/hidden _FirstTimeMessage_WAR_NGePportlet_:form = _FirstTimeMessage_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=FirstTimeMessage_WAR
input/hidden _myGPKIPOC_WAR_NGePportlet_:form = _myGPKIPOC_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=myGPKIPOC_WAR_NGePpo
input/hidden _myGPKIPOC_WAR_NGePportlet_:form:j_idt30 = _myGPKIPOC_WAR_NGePportlet_:form:j_idt30
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=myGPKIPOC_WAR_NGePpo
input/hidden _tempUserSearch_WAR_NGePportlet_:form = _tempUserSearch_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=tempUserSearch_WAR_N
input/text _tempUserSearch_WAR_NGePportlet_:form:j_idt10 = 
input/hidden _taskStatusSearch_WAR_NGePportlet_:form = _taskStatusSearch_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=taskStatusSearch_WAR
input/text _taskStatusSearch_WAR_NGePportlet_:form:j_idt6 = 
input/hidden _82_formDate = 1797576655079
select/select-one _82_languageId = en_US [English]
```

## SIT database
- QT QT260000000004939: 60024 Pending Quotation / Tender Approval · open tasks: Approve Committee → 580401035583
