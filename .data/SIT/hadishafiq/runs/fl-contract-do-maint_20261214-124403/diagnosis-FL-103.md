# Diagnosis FL-103 — Supplier cancels the Delivery Order

Run fl-contract-do-maint_20261214-124403 · 2026-12-14T12:49:12+08:00

## Error
```
Login as NURULAINMOF failed: still on the SSO page (wrong password, or the account is not active yet)
```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/dashboard
- Title: Overview - ePerolehan

```yaml
- link "Skip to Content":
  - /url: "#main-content"
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_auth=t6mYc869&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
        - /url: "#"
- main:
  - text: Welcome, NURULAIN BINTI HALIM Your last login was on 14 December 2026 12:44:23 GMT+8 Please click
  - link "here":
    - /url: update-sme-information
  - text: to update SME information Please click
  - link "here":
    - /url: comp-exp?redirect
  - text: to update company experience information in the Draft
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
  - text: Supplier Management
  - list:
    - listitem:
      - img
      - link "Application Status":
        - /url: /web/epapp/application-history
    - listitem:
      - img
      - link "Update SME Information":
        - /url: /web/epapp/update-sme-information
    - listitem:
      - img
      - link "Update GST Information":
        - /url: /web/epapp/update-gst-information
    - listitem:
      - img
      - link "Update Company Experience Information":
        - /url: /web/epapp/comp-exp
    - listitem:
      - img
      - link "Bumiputera Status Applicationicon":
        - /url: /web/epapp/apply-bumiputera-status
        - text: Bumiputera Status Application
        - img "icon"
    - listitem:
      - img
      - link "Add Category Applicationicon":
        - /url: /web/epapp/apply-new-category
        - text: Add Category Application
        - img "icon"
    - listitem:
      - img
      - link "Update MOF Profile Applicationicon":
        - /url: /web/epapp/apply-mof-profile-update
        - text: Update MOF Profile Application
        - img "icon"
    - listitem:
      - img
      - link "Renewal MOF Account Applicationicon":
        - /url: /web/epapp/renew-mof-account
        - text: Renewal MOF Account Application
        - img "icon"
    - listitem:
      - img
      - link "View Virtual Certification":
        - /url: /web/epapp/view-virtual-certification
    - listitem:
      - img
      - link "Delete Pending Application":
        - /url: /web/epapp/delete-pending-application
    - listitem:
      - img
      - link "Cancel MOF Account Application":
        - /url: /web/epapp/cancel-mof-registered
    - listitem:
      - img
      - link "Cancel Registered Category":
        - /url: /web/epapp/cancelled-category-code
    - listitem:
      - img
      - link "Supplier Profile":
        - /url: /web/epapp/supplier-profile
    - listitem:
      - img
      - link "Supplier User Maintenance":
        - /url: /web/epapp/supplier-user-maintenance1
    - listitem:
      - img
      - link "SoftCert Management":
        - /url: /web/epapp/pengurusan-sijil-digital
    - listitem:
      - img
      - link "Deactivate Supplier Admin":
        - /url: /web/epapp/deactivate-supplier-admin
    - listitem:
      - img
      - link "Resend Activation Email":
        - /url: /web/epapp/resend-activation-email
    - listitem:
      - img
      - link "Supplier Business Nature Maintenance":
        - /url: /web/epapp/supplier-business-nature-maintenance
    - listitem:
      - img
      - link "My SoftCert":
        - /url: /web/epapp/my-softcert
    - listitem:
      - img
      - link "Reprint Payment Receipt/Tax Invoice":
        - /url: /web/epapp/reprint-payment-receipt
    - listitem:
      - img
      - link "Task Reassignment":
        - /url: /web/epapp/sm-task-reassignment
  - img
  - text: Quotation/Tender
  - list:
    - listitem:
      - img
      - link "Online Bidding":
        - /url: /web/epapp/online-bidding
    - listitem:
      - img
      - link "Check Supplier Qualification":
        - /url: /web/epapp/check-supplier-qualification
    - listitem:
      - img
      - link "Quotation/Tender Proposal Preparation":
        - /url: /web/epapp/quotation-tender-proposal-preparation
  - img
  - text: Direct Purchase
  - list:
    - listitem:
      - img
      - link "Simple Quote Respond":
        - /url: /web/epapp/simple-quote-respond
  - img
  - text: Contract Management
  - list:
    - listitem:
      - img
      - link "Contract Maintenance":
        - /url: /web/epapp/contract-maintenance
  - img
  - text: Catalogue
  - list:
    - listitem:
      - img
      - link "Create New Catalogue Item":
        - /url: /web/epapp/create-catalogue-item
    - listitem:
      - img
      - link "Request Item Code":
        - /url: /web/epapp/request-unspsc
    - listitem:
      - img
      - link "Zone Maintenance":
        - /url: /web/epapp/zone-maintenance
    - listitem:
      - img
      - link "Catalogue Maintenance":
        - /url: /web/epapp/catalogue-maintenance-file
  - img
  - text: Fulfilment
  - list:
    - listitem:
      - img
      - link "Fulfilment Maintenance":
        - /url: /web/epapp/fulfilment-maintenance
    - listitem:
      - img
      - link "Pending Delivery List":
        - /url: /web/epapp/pending-delivery-list
  - img
  - text: Audit
  - list:
    - listitem:
      - img
      - link "Codification Search":
        - /url: /web/epapp/codification-search
    - listitem:
      - img
      - link "Catalogue Search":
        - /url: /web/epapp/audit-catalogue-search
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
    - listitem:
      - img
      - link "Supplier Application Search":
        - /url: /web/epapp/supplier-application-search
  - heading "Temp User Search Temp User Search" [level=1]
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
input/hidden _commonSmOverviewInfo_WAR_NGePportlet_:form = _commonSmOverviewInfo_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=commonSmOverviewInfo
input/hidden _alertSmeInfo_WAR_NGePportlet_:form = _alertSmeInfo_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=alertSmeInfo_WAR_NGe
input/hidden _smCompExpAlert_WAR_NGePportlet_:form = _smCompExpAlert_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=smCompExpAlert_WAR_N
input/hidden _profileDisciplinaryAction_WAR_NGePportlet_:form = _profileDisciplinaryAction_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=profileDisciplinaryA
input/hidden _FirstTimeMessage_WAR_NGePportlet_:form = _FirstTimeMessage_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=FirstTimeMessage_WAR
input/hidden _myGPKIPOC_WAR_NGePportlet_:form = _myGPKIPOC_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=myGPKIPOC_WAR_NGePpo
input/hidden _myGPKIPOC_WAR_NGePportlet_:form:j_idt30 = _myGPKIPOC_WAR_NGePportlet_:form:j_idt30
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=myGPKIPOC_WAR_NGePpo
input/hidden _taskStatusSearch_WAR_NGePportlet_:form = _taskStatusSearch_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=taskStatusSearch_WAR
input/text _taskStatusSearch_WAR_NGePportlet_:form:j_idt6 = 
input/hidden _supplierPromotion_WAR_NGePportlet_:form = _supplierPromotion_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/dashboard?p_p_id=supplierPromotion_WA
input/hidden _82_formDate = 1797223631708
select/select-one _82_languageId = en_US [English]
```

## SIT database
- CT CT260000000002351: 50300 Fulfilment Details Approved · no open task
- CR CR260000000006649: 40800 Contract Request Approved · no open task
- CO CO260000000007048: 41505 Pending Fulfilment · no open task
- DO 01400K003S2600006: 42000 Pending Acknowledgement · no open task
