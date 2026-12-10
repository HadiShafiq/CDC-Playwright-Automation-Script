# Diagnosis KAT-006 — Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service

Run dloa-schedule-product-services_20261210-192652 · 2026-12-10T19:28:50+08:00

## Error
```
locator.click: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('.ui-dialog button[onclick*="qtChangeAgreementReqDlg.hide"]:visible').filter({ hasText: 'Yes' }).first()[22m
[2m    - locator resolved to <button type="submit" role="button" aria-disabled="false" id="_scCreateManualSourcing_WAR_NGePportlet_:form:j_idt580" name="_scCreateManualSourcing_WAR_NGePportlet_:form:j_idt580" class="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-only ui-state-focus" onclick="PrimeFaces.ab({source:'_scCreateManualSourcing_WAR_NGePportlet_:form:j_idt580',process:'_scCreateManualSourcing_WAR_NGePportlet_:form:j_idt580',update:'_scCreateManualSourcing_WAR_NGePportlet_:form:agreementReqPG',partialSu…>…</button>[22m
[2m  - attempting click action[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is visible, enabled and stable[22m
[2m      - scrolling into view if needed[22m
[2m      - done scrolling[22m
[2m      - <span class="ui-button-text ui-c">Yes</span> from <div role="dialog" aria-live="polite" aria-hidden="false" id="_scCreateManualSourcing_WAR_NGePportlet_:form:qtChangeAgreementReqDlg" aria-labelledby="_scCreateManualSourcing_WAR_NGePportlet_:form:qtChangeAgreementReqDlg_title" class="ui-confirm-dialog ui-dialog ui-widget ui-widget-content ui-corner-all ui-shadow ui-overlay-visible">…</div> subtree intercepts pointer events[22m
[2m    - retrying click action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is visible, enabled and stable[22m
[2m      - scrolling into view if needed[22m
[2m      - done scrolling[22m
[2m      - <div class="ppRightBtn">…</div> from <div role="dialog" aria-live="polite" aria-hidden="false" id="_scCreateManualSourcing_WAR_NGePportlet_:form:qtChangeAgreementReqDlg" aria-labelledby="_scCreateManualSourcing_WAR_NGePportlet_:form:qtChangeAgreementReqDlg_title" class="ui-confirm-dialog
```

## Application messages
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/create-manual-sourcing#!
- Title: Create LOA - ePerolehan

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
  - menuitem "My Account Wan Nurhazwani Binti Wan Yusoff ":
    - img "My Account"
    - text: Wan Nurhazwani Binti Wan Yusoff 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/create-manual-sourcing?p_p_auth=Uni5SGCG&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
      - img "eP App"
  - navigation:
    - menubar "Site Pages":
      - menuitem "Overview"
      - menuitem "My Application "
      - menuitem "Task List"
      - menuitem "Notice Board"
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
      - link "Quotation/Tender":
        - /url: http://ngepsit.eperolehan.com.my/web/epapp/quotation-tender
      - text: /
    - listitem:
      - link "Create LOA":
        - /url: "#"
- main:
  - heading "Create LOA Create LOA" [level=1]
  - button "Save"
  - button "Submit"
  - table:
    - rowgroup:
      - row "LOA No. -- System Generated -- PTJ BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN Status Pending Letter Of Acceptance Submission":
        - cell "LOA No."
        - cell "-- System Generated --"
        - cell "PTJ"
        - cell "BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN"
        - cell "Status"
        - cell "Pending Letter Of Acceptance Submission"
      - row "Quotation / Tender No. Title Letter of Acceptance WIP_JGNUSIK_28370 _20_DLOA _AINHALIM Prepared By Wan Nurhazwani Binti Wan Yusoff":
        - cell "Quotation / Tender No."
        - cell
        - cell "Title Letter of Acceptance"
        - cell "WIP_JGNUSIK_28370 _20_DLOA _AINHALIM"
        - cell "Prepared By"
        - cell "Wan Nurhazwani Binti Wan Yusoff"
  - table:
    - rowgroup:
      - row:
        - cell:
          - tablist:
            - tab "General Information" [expanded]:
              - link "General Information":
                - /url: javascript:void(0)
            - tab "Category Code":
              - link "Category Code":
                - /url: javascript:void(0)
            - tab "Letter Of Acceptance And Attachment":
              - link "Letter Of Acceptance And Attachment":
                - /url: javascript:void(0)
            - tab "Zone / Item Details":
              - link "Zone / Item Details":
                - /url: javascript:void(0)
            - tab "Payment Deduction":
              - link "Payment Deduction":
                - /url: javascript:void(0)
            - tab "Bank Details":
              - link "Bank Details":
                - /url: javascript:void(0)
            - tab "Fulfilment Schedule":
              - link "Fulfilment Schedule":
                - /url: javascript:void(0)
            - tab "Performance Bond":
              - link "Performance Bond":
                - /url: javascript:void(0)
            - tab "Verification And Approval":
              - link "Verification And Approval":
                - /url: javascript:void(0)
        - cell:
          - text: 1. Agency is fully responsible to prepare the Letter Of Acceptance. Please
          - link "click here":
            - /url: "#"
          - text: "for the Guideline on Preparation of LOA. 2. Agency shall pay attention/take action on the followings:"
          - list:
            - listitem: Please click save button before downloading LOA document to ensure LOA No. is generated in LOA document.
            - listitem: Never amend/add clause in this LOA.
            - listitem: To select/remove the appropriate or irrelevant clause/information in red font.
            - listitem: To upload the signed LOA into the system in black font.
          - text: "3. Make sure LOA details are same as per decision by finalization committee. 4. Fields with * are mandatory to fill in. 5. Reminder : The information in this screen will be used in contract administration matters. Please ensure the information provided is accurate and same as the final uploaded LOA to be sent to supplier. Please refer PROTÉGÉ-RTW Program guideline in PP/PK1.12. Supplier Details"
          - link:
            - /url: javascript:void(0)
          - text: If payment by progressively required, please select Fulfiment Type as Periodic (As and When).
          - table:
            - rowgroup:
              - row "Supplier AINHALIM ENTERPRISE":
                - cell "Supplier"
                - cell "AINHALIM ENTERPRISE":
                  - textbox: AINHALIM ENTERPRISE
                  - link:
                    - /url: "#"
              - row "MOF No. 357-3000026007 Disciplinary Action No":
                - cell "MOF No."
                - cell "357-3000026007":
                  - textbox [disabled]: 357-3000026007
                - cell "Disciplinary Action"
                - cell "No"
              - row "GST Registration No 001234567890":
                - cell "GST Registration No"
                - cell "001234567890":
                  - textbox [disabled]: "001234567890"
              - row "GST Registration Effective Date 11/04/2018":
                - cell "GST Registration Effective Date"
                - cell "11/04/2018":
                  - textbox [disabled]: 11/04/2018
              - row "eP Declared Date 16/04/2026":
                - cell "eP Declared Date"
                - cell "16/04/2026":
                  - textbox [disabled]: 16/04/2026
              - row "Branch * HQ":
                - cell "Branch *"
                - cell "HQ":
                  - table:
                    - rowgroup:
                      - row "HQ":
                        - cell "HQ":
                          - textbox
                          - text: HQ
                        - cell
              - row "Address BANDAR KINRARA, BINTULU, 45322 BINTULU TOWN DISTRICT, SARAWAK Telephone No. +60 13 - 9943135":
                - cell "Address"
                - cell "BANDAR KINRARA, BINTULU, 45322 BINTULU TOWN DISTRICT, SARAWAK":
                  - textbox [disabled]: BANDAR KINRARA, BINTULU, 45322 BINTULU TOWN DISTRICT, SARAWAK
                - cell "Telephone No."
                - cell "+60 13 - 9943135":
                  - textbox [disabled]: +60 13 - 9943135
              - row "Fax No.":
                - cell "Fax No."
                - cell:
                  - textbox [disabled]
              - row "Mobile No. +60 13-9943135":
                - cell "Mobile No."
                - cell "+60 13-9943135":
                  - textbox [disabled]: +60 13-9943135
              - row "Contact Person NURULAIN BINTI HALIM Email nurulain.halim@commercedc.com.my":
                - cell "Contact Person"
                - cell "NURULAIN BINTI HALIM":
                  - textbox [disabled]: NURULAIN BINTI HALIM
                - cell "Email"
                - cell "nurulain.halim@commercedc.com.my":
                  - textbox [disabled]: nurulain.halim@commercedc.com.my
          - text: Letter Of Acceptance Information
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Ministry KEMENTERIAN KEWANGAN MALAYSIA":
                - cell "Ministry"
                - cell "KEMENTERIAN KEWANGAN MALAYSIA":
                  - textbox: KEMENTERIAN KEWANGAN MALAYSIA
              - row "PTJ BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN":
                - cell "PTJ"
                - cell "BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN":
                  - textbox: BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN
                  - link:
                    - /url: "#"
              - row "Quotation / Tender No.":
                - cell "Quotation / Tender No."
                - cell:
                  - textbox
                  - link:
                    - /url: "#"
              - row "Title Letter of Acceptance * WIP_JGNUSIK_28370 _20_DLOA _AINHALIM":
                - cell "Title Letter of Acceptance *"
                - cell "WIP_JGNUSIK_28370 _20_DLOA _AINHALIM":
                  - textbox: WIP_JGNUSIK_28370 _20_DLOA _AINHALIM
              - row "Procurement Method * Tender Quotation / Tender Type * PK 7/WP Item":
                - cell "Procurement Method *"
                - cell "Tender":
                  - textbox
                  - text: Tender
                - cell "Quotation / Tender Type *"
                - cell "PK 7/WP Item":
                  - textbox
                  - text: PK 7/WP Item
              - row "Procurement Type Category * Supply Of Goods Reason * PK 7.1 - Procurement of Organization Council / Government Official Events and Ceremony Reception Government Official":
                - cell "Procurement Type Category *"
                - cell "Supply Of Goods":
                  - textbox
                  - text: Supply Of Goods
                - cell "Reason *"
                - cell "PK 7.1 - Procurement of Organization Council / Government Official Events and Ceremony Reception Government Official":
                  - textbox
                  - text: PK 7.1 - Procurement of Organization Council / Government Official Events and Ceremony Reception Government Official
              - row "File Reference No. * Test1210192658 CDC Procurement Category * Cooked Food/Beverages":
                - cell "File Reference No. *"
                - cell "Test1210192658 CDC":
                  - textbox: Test1210192658
                  - textbox: CDC
                - cell "Procurement Category *"
                - cell "Cooked Food/Beverages":
                  - textbox
                  - text: Cooked Food/Beverages
              - row "Actual Total Indicative Price (RM)":
                - cell "Actual Total Indicative Price (RM)"
                - cell:
                  - textbox
              - row "LOA Offered Price (RM) * 300,000.00":
                - cell "LOA Offered Price (RM) *"
                - cell "300,000.00":
                  - textbox: 300,000.00
              - row "Fulfilment Type * Periodic (Schedule)":
                - cell "Fulfilment Type *"
                - cell "Periodic (Schedule)":
                  - table:
                    - rowgroup:
                      - row "Periodic (Schedule)":
                        - cell "Periodic (Schedule)":
                          - textbox
                          - text: Periodic (Schedule)
                        - cell
              - row "Sales Tax / Service Tax (RM) 0.00":
                - cell "Sales Tax / Service Tax (RM)"
                - cell "0.00":
                  - textbox: "0.00"
              - row "Please ensure that offered price is complied with the rules related to the supply of goods/services and the category of suppliers for the determination of the applied Sales Tax / Service Tax.":
                - cell
                - cell "Please ensure that offered price is complied with the rules related to the supply of goods/services and the category of suppliers for the determination of the applied Sales Tax / Service Tax."
              - row "Overall Contract Amount (RM) 300,000.00":
                - cell "Overall Contract Amount (RM)"
                - cell "300,000.00":
                  - textbox [disabled]: 300,000.00
              - row "Insurance / Warranty * Yes No Performance Bond * Yes":
                - cell "Insurance / Warranty *"
                - cell "Yes No":
                  - table:
                    - rowgro
```

## Form values (what the page would submit)
```
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form = _scCreateManualSourcing_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/create-manual-sourcing?p_p_id=scCreat
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt45:inputTextBeforeSign = null86577
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt76:j_idt86_input =  [- Select One -]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt76:j_idt86_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt76:j_idt89 = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt76:j_idt85_collapsed = false
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt76:lovTb_selection = 1009925
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt76:j_idt93_collapsed = false
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:supplierId:supplierIdlov = AINHALIM ENTERPRISE
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt165 = 357-3000026007
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt248 = 001234567890
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt255 = 11/04/2018
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt262 = 16/04/2026
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:branch_input =  [HQ]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:branch_focus = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:suppAddr = BANDAR KINRARA, 
BINTULU, 
45322 BINTULU TOWN DISTRICT, 
SARAWAK
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:suppPhoneNo = +60  13 - 9943135
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:suppFaxNo = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:suppMobNo = +60  13-9943135
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:suppContact = NURULAIN BINTI HALIM
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:suppEmail = nurulain.halim@commercedc.com.my
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt117_collapsed = false
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt299 = KEMENTERIAN KEWANGAN MALAYSIA
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:ptjProfile:ptjProfilelov = BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:directLoaQT:directLoaQTlov = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:title = WIP_JGNUSIK_28370 _20_DLOA _AINHALIM
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:procMode_input = 186 [Tender]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:procMode_focus = 
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:qtType_input = 3459 [PK 7/WP Item]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:qtType_focus = 
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:procTypeBoCategory_input = 815 [Supply Of Goods]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:procTypeBoCategory_focus = 
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:justificationId_input = PK70089 [PK 7.1 - Procurement of Organization Council / Government Official Even
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:justificationId_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:fileNoId = Test1210192658
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:fileExtNo = CDC
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:procBoCategory_input = 165 [Cooked Food/Beverages]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:procBoCategory_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt423 = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:loaAmtId = 300,000.00
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:fulfilId_input = 149 [Periodic (Schedule)]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:fulfilId_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt440 = 0.00
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:ContractAmtId = 300,000.00
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:insWarranty:0 = false
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:insWarranty:1 = true
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:bondReqPk7_input = 207 [Yes]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:bondReqPk7_focus = 
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:approvalReq:0 = true
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:approvalReq:1 = false
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:sl1mReq:0 = false
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:sl1mReq:1 = true
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt295_collapsed = false
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:contractType_input = 146 [Ministry]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:contractType_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:itSelectedPtj = BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:itMin = Ministry
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:somMinistry_input =  [- Select One -]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:somMinistry_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:somJab = Kumpulan PTJ
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:somJabatan_input =  [- Select One -]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:somJabatan_focus = 
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:j_idt498_input = ptjcode [PTJ Code]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:j_idt498_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:itPtjCodeValue = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:orgProfilePnlId_collapsed = false
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:dtOrgProfile_selection = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:orgProfileCcId:orgProfileResultPnlId_collapsed = false
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:loaContractDuration = 24
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:effdate_input = 10/12/2026
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:expdate_input = 09/12/2028
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:agreementReqPk7Per_input = 208 [No]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:agreementReqPk7Per_focus = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:contractDetailsId_collapsed = false
input/file _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt583_input = 
```

## SIT database
