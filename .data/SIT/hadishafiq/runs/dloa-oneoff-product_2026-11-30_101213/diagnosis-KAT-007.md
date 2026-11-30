# Diagnosis KAT-007 — Supplier acknowledges Direct LOA - Product

Run dloa-oneoff-product_2026-11-30_101213 · 2026-11-30T10:28:21+08:00

## Error
```
locator.click: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('//div[@id=\'ui-datepicker-div\']/table/tbody/tr/td[6]/a').first()[22m

```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/manual-sourcing-supp-response?taskId=3660a879-612d-4acd-90c0-66a356ff1884&claim=true&docNo=LA260000000004259#!
- Title: Letter Of Acceptance Acknowledgement - ePerolehan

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
  - menuitem "My Account OWNER 3 ":
    - img "My Account"
    - text: OWNER 3 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/manual-sourcing-supp-response?p_p_auth=GMMW4iU2&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
        - /url: http://ngepsit.eperolehan.com.my/web/epapp/task-list
      - text: /
    - listitem:
      - link "Letter Of Acceptance Acknowledgement":
        - /url: "#"
- main:
  - heading "Letter Of Acceptance Acknowledgement Letter Of Acceptance Acknowledgement" [level=1]
  - table:
    - rowgroup:
      - row "View LOA Save Accept Reject":
        - cell "View LOA Save Accept Reject":
          - button "View LOA"
          - button "Save"
          - button "Accept"
          - button "Reject"
  - table:
    - rowgroup:
      - row "LOA No. LA260000000004259 PTJ BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN LOA Issue Date 30/11/2026":
        - cell "LOA No."
        - cell "LA260000000004259"
        - cell "PTJ"
        - cell "BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN"
        - cell "LOA Issue Date"
        - cell "30/11/2026"
      - row "Quotation / Tender No. DL260000000002285 Title Letter of Acceptance CR16025 - Automated":
        - cell "Quotation / Tender No."
        - cell "DL260000000002285"
        - cell "Title Letter of Acceptance"
        - cell "CR16025 - Automated"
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
            - tab "Fulfilment Schedule":
              - link "Fulfilment Schedule":
                - /url: javascript:void(0)
            - tab "Performance Bond":
              - link "Performance Bond":
                - /url: javascript:void(0)
        - cell:
          - text: "Please view Letter of Acceptance by clicking the “View LOA” button before updating the following information:"
          - list:
            - listitem: Supplier Details
            - listitem: Bank Details (Please select the bank account number to be used for this contract)
            - listitem: Supplier Signer Details
            - listitem: Supplier Witness Details
          - text: Supplier Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Supplier MOF FL Organization JPPM - New 3 View Company Information":
                - cell "Supplier"
                - cell "MOF FL Organization JPPM - New 3 View Company Information":
                  - textbox [disabled]: MOF FL Organization JPPM - New 3
                  - link "View Company Information":
                    - /url: "#"
                    - img "View Company Information"
              - row "ep Supplier No. eP-1400K0041 Disciplinary Action No":
                - cell "ep Supplier No."
                - cell "eP-1400K0041":
                  - textbox [disabled]: eP-1400K0041
                - cell "Disciplinary Action"
                - cell "No"
              - row "MOF No. 357-0002294191":
                - cell "MOF No."
                - cell "357-0002294191":
                  - textbox [disabled]: 357-0002294191
              - row "GST Registration No N/A":
                - cell "GST Registration No"
                - cell "N/A":
                  - textbox [disabled]: N/A
              - row "GST Registration Effective Date N/A":
                - cell "GST Registration Effective Date"
                - cell "N/A":
                  - textbox [disabled]: N/A
              - row "eP Declared Date N/A":
                - cell "eP Declared Date"
                - cell "N/A":
                  - textbox [disabled]: N/A
              - row "Branch HQ":
                - cell "Branch"
                - cell "HQ":
                  - textbox [disabled]: HQ
              - row "Branch Information File_pdf_for_testing.pdf":
                - cell "Branch Information"
                - cell "File_pdf_for_testing.pdf":
                  - link "File_pdf_for_testing.pdf":
                    - /url: "#"
                  - link:
                    - /url: "#"
              - row
              - row "LOA Signing Date By Supplier * ui-button":
                - cell "LOA Signing Date By Supplier *"
                - cell "ui-button":
                  - textbox
                  - button "ui-button"
          - text: Bank Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Account No. / Bank Name * - Select One -":
                - cell "Account No. / Bank Name *"
                - cell "- Select One -":
                  - textbox
                  - text: "- Select One -"
              - row "Bank Branch":
                - cell "Bank Branch"
                - cell:
                  - textbox [disabled]
              - row "Bank Address":
                - cell "Bank Address"
                - cell:
                  - textbox [disabled]
              - row "Procurement Type Category Supply Of Goods":
                - cell "Procurement Type Category"
                - cell "Supply Of Goods":
                  - textbox [disabled]: Supply Of Goods
              - row "Procurement Category Cooked Food/Beverages":
                - cell "Procurement Category"
                - cell "Cooked Food/Beverages":
                  - textbox [disabled]: Cooked Food/Beverages
              - row "LOA Offered Price (RM) 600,000.00":
                - cell "LOA Offered Price (RM)"
                - cell "600,000.00":
                  - textbox [disabled]: 600,000.00
              - row "Sales Tax / Service Tax (RM) 1,000.00":
                - cell "Sales Tax / Service Tax (RM)"
                - cell "1,000.00":
                  - textbox [disabled]: 1,000.00
              - row "Please ensure that offered price is complied with the rules related to the supply of goods/services and the category of suppliers for the determination of the applied Sales Tax / Service Tax.":
                - cell
                - cell "Please ensure that offered price is complied with the rules related to the supply of goods/services and the category of suppliers for the determination of the applied Sales Tax / Service Tax."
              - row "Overall Contract Amount (RM) 601,000.00":
                - cell "Overall Contract Amount (RM)"
                - cell "601,000.00":
                  - textbox [disabled]: 601,000.00
          - text: Supplier Signer Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Full Name of LOA Signer * OWNER 3":
                - cell "Full Name of LOA Signer *"
                - cell "OWNER 3":
                  - textbox
                  - text: OWNER 3
              - row "Identification No. * 810101100003":
                - cell "Identification No. *"
                - cell "810101100003":
                  - textbox [disabled]: "810101100003"
              - row "Address 23 lrg apaka, W.P. KUALA LUMPUR, 42211 BANDAR BAHARU SUNGAI BESI, WILAYAH PERSEKUTUAN KUALA LUMPUR":
                - cell "Address"
                - cell "23 lrg apaka, W.P. KUALA LUMPUR, 42211 BANDAR BAHARU SUNGAI BESI, WILAYAH PERSEKUTUAN KUALA LUMPUR":
                  - textbox [disabled]: 23 lrg apaka, W.P. KUALA LUMPUR, 42211 BANDAR BAHARU SUNGAI BESI, WILAYAH PERSEKUTUAN KUALA LUMPUR
          - text: Supplier Witness Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Name *":
                - cell "Name *"
                - cell:
                  - textbox
              - row "Identification No. *":
                - cell "Identification No. *"
                - cell:
                  - textbox
              - row "Designation *":
                - cell "Designation *"
                - cell:
                  - textbox
              - row "Address * Telephone No. *":
                - cell "Address *"
                - cell:
                  - textbox
                - cell "Telephone No. *"
                - cell:
                  - textbox
              - row "Fax No. *":
                - cell "Fax No. *"
                - cell:
                  - textbox
              - row "Mobile No.":
                - cell "Mobile No."
                - cell:
                  - textbox
              - row "Email":
                - cell "Email"
                - cell:
                  - textbox
          - text: Remarks
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Remarks OWNER 3,":
                - cell "Remarks"
                - cell "OWNER 3,":
                  - table:
                    - rowgroup:
                      - row "OWNER 3,":
                        - cell "OWNER 3,":
                          - table:
                            - rowgroup:
                              - row "OWNER 3,":
                                - cell:
                                  - img
                                - cell
                                - cell "OWNER 3,"
                              - row:
                                - cell
                                - cell:
                                  - textbox
                - cell
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
- text: Prev Next November 2026
- table:
  - rowgroup:
    - row "Su Mo Tu We Th Fr Sa":
      - columnheader "Su"
      - columnheader "Mo"
      - columnheader "Tu"
      - columnheader "We"
      - columnheader "Th"
      - columnheader "Fr"
      - columnheader "Sa"
  - rowgroup:
    - row "1 2 3 4 5 6 7":
      - cell "1"
      - cell "2"
      - cell "3"
      - cell "4"
      - cell "5"
      - cell "6"
      - cell "7"
    - row "8 9 10 11 12 13 14":
      - cell "8"
      - cell "9"
      - cell "10"
      - cell "11"
      - cell "12"
      - cell "13"
      - cell "14"
    - row "15 16 17 18 19 20 21":
      - cell "15"
      - cell "16"
      - cell "17"
      - cell "18"
      - cell "19"
      - cell "20"
      - cell "21"
    - row "22 23 24 25 26 27 28":
      - cell "22"
      - cell "23"
      - cell "24"
      - cell "25"
      - cell "26"
      - cell "27"
      - cell "28"
    - row "29 30":
      - cell "29"
      - cell "30":
        - link "30":
          - /url: "#"
      - cell
      - cell
      - cell
      - cell
      - cell
```

## Form values (what the page would submit)
```
input/hidden _profileDisciplinaryAction_WAR_NGePportlet_:form = _profileDisciplinaryAction_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/manual-sourcing-supp-response?p_p_id=
input/hidden _scManualSourcingSupplierResponse_WAR_NGePportlet_:form = _scManualSourcingSupplierResponse_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/manual-sourcing-supp-response?p_p_id=
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt92 = MOF FL Organization JPPM - New 3
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt99 = eP-1400K0041
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt185 = 357-0002294191
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt189 = N/A
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt196 = N/A
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt203 = N/A
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:branch = HQ
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:supplierSignDate_input = 
input/hidden _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt88_collapsed = false
select/select-one _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:accountNoId_input =  [- Select One -]
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:accountNoId_focus = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:bankName = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:bankBranch = 
textarea/textarea _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:bankAddress = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt248 = Supply Of Goods
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:procCatTxt = Cooked Food/Beverages
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt255 = 600,000.00
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt259 = 1,000.00
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt265 = 601,000.00
input/hidden _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt228_collapsed = false
select/select-one _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:supplierContractSigner_input = 468799 [OWNER 3]
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:supplierContractSigner_focus = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:supplierContractSignerIdentificationNo = 810101100003
textarea/textarea _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:supplierContractSignerAddr = 23 lrg apaka, 
W.P. KUALA LUMPUR, 
42211 BANDAR BAHARU SUNGAI BESI, 
WILAYAH PER
input/hidden _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:supplierContractSignerPanel_collapsed = false
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:witnessName = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:identificationNo = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:designation = 
textarea/textarea _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:address = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:phoneNo = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:faxNo = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:mobileNo = 
input/text _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:email = 
input/hidden _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt281_collapsed = false
textarea/textarea _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt322:j_idt328:0:j_idt336 = 
input/hidden _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt322:scRemarkPanelId_collapsed = false
input/file _scManualSourcingSupplierResponse_WAR_NGePportlet_:form:j_idt449:j_idt449FU_input = 
```

## SIT database
- LA LA260000000004259: 62504 Pending Acknowledgement Receipt's Letter Of Acceptance · open tasks: Accept Manual LOA → mofflrosnew3
