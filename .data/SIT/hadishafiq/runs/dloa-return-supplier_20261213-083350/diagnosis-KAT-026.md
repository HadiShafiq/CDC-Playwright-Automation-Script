# Diagnosis KAT-026 — Supplier accepts the LOA (DP-LOA route)

Run dloa-return-supplier_20261213-083350 · 2026-12-13T08:40:34+08:00

## Error
```
locator.click: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('//*[@id="_scLoaSupplierResponse_WAR_NGePportlet_:form:loaSuppUploadBtn:loaSuppUploadBtnBtn"]').first()[22m

```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/loa-supplier-response?taskId=0571d72b-3039-43ca-9d3e-e2252fee6f88&claim=true&docNo=LA260000000004377#!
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
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/loa-supplier-response?p_p_auth=DvKIU2mu&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
      - row "View LOA Save Re-Submit":
        - cell
        - cell "View LOA Save Re-Submit":
          - button "View LOA"
          - button "Save"
          - button "Re-Submit"
  - table:
    - rowgroup:
      - row "LOA No. LA260000000004377 PTJ BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN LOA Issue Date 14/12/2026":
        - cell "LOA No."
        - cell "LA260000000004377"
        - cell "PTJ"
        - cell "BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN"
        - cell "LOA Issue Date"
        - cell "14/12/2026"
      - row "Document No. SQ260000000002413 Title Letter of Acceptance WIP_SM/FL40863_04_NEW_1":
        - cell "Document No."
        - cell "SQ260000000002413"
        - cell "Title Letter of Acceptance"
        - cell "WIP_SM/FL40863_04_NEW_1"
  - table:
    - rowgroup:
      - row:
        - cell:
          - tablist:
            - tab "General Information" [expanded]:
              - link "General Information":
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
          - text: Supplier Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Supplier Basic FL ROC (registration with SSM as ROC) 3 View Company Information":
                - cell "Supplier"
                - cell "Basic FL ROC (registration with SSM as ROC) 3 View Company Information":
                  - textbox [disabled]: Basic FL ROC (registration with SSM as ROC) 3
                  - link "View Company Information":
                    - /url: "#"
                    - img "View Company Information"
              - row "ep Supplier No. eP-1400K002N":
                - cell "ep Supplier No."
                - cell "eP-1400K002N":
                  - textbox [disabled]: eP-1400K002N
              - row "MOF No.":
                - cell "MOF No."
                - cell:
                  - textbox [disabled]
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
                    - img
              - row "LOA Signing Date By Supplier * 13/12/2026 ui-button":
                - cell "LOA Signing Date By Supplier *"
                - cell "13/12/2026 ui-button":
                  - textbox: 13/12/2026
                  - button "ui-button"
          - text: Bank Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Account No. 09002228481":
                - cell "Account No."
                - cell "09002228481":
                  - textbox [disabled]: "09002228481"
              - row "Bank Name AGROBANK":
                - cell "Bank Name"
                - cell "AGROBANK":
                  - textbox [disabled]: AGROBANK
              - row "Bank Branch":
                - cell "Bank Branch"
                - cell:
                  - textbox [disabled]
              - row "Bank Address":
                - cell "Bank Address"
                - cell:
                  - textbox [disabled]
              - row "Procurement Type Category Services":
                - cell "Procurement Type Category"
                - cell "Services":
                  - textbox [disabled]: Services
              - row "Proposal Offered Price (RM) 30.00":
                - cell "Proposal Offered Price (RM)"
                - cell "30.00":
                  - textbox [disabled]: "30.00"
              - row "Sales Tax / Service Tax (RM)":
                - cell "Sales Tax / Service Tax (RM)"
                - cell:
                  - textbox [disabled]
              - row "Please ensure that offered price is complied with the rules related to the supply of goods/services and the category of suppliers for the determination of the applied Sales Tax / Service Tax.":
                - cell
                - cell "Please ensure that offered price is complied with the rules related to the supply of goods/services and the category of suppliers for the determination of the applied Sales Tax / Service Tax."
              - row "Overall Contract Amount (RM) 30.00":
                - cell "Overall Contract Amount (RM)"
                - cell "30.00":
                  - textbox [disabled]: "30.00"
          - text: Supplier Signer Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Full Name of LOA Signer OWNER 3":
                - cell "Full Name of LOA Signer"
                - cell "OWNER 3":
                  - textbox [disabled]: OWNER 3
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
              - row "Name Muhammad Ahmad Idham Bin Kamal":
                - cell "Name"
                - cell "Muhammad Ahmad Idham Bin Kamal":
                  - textbox [disabled]: Muhammad Ahmad Idham Bin Kamal
              - row "Identification No. 940712140001":
                - cell "Identification No."
                - cell "940712140001":
                  - textbox [disabled]: "940712140001"
              - row "Designation Manager":
                - cell "Designation"
                - cell "Manager":
                  - textbox [disabled]: Manager
              - 'row "Address Cyberjaya City Centre (MRT): Persiaran Apec, Cyber 3, 63000 Cyberjaya, Selangor. Telephone No. 60149467382"':
                - cell "Address"
                - 'cell "Cyberjaya City Centre (MRT): Persiaran Apec, Cyber 3, 63000 Cyberjaya, Selangor."':
                  - textbox [disabled]: "Cyberjaya City Centre (MRT): Persiaran Apec, Cyber 3, 63000 Cyberjaya, Selangor."
                - cell "Telephone No."
                - cell "60149467382":
                  - textbox [disabled]: "60149467382"
              - row "Fax No. 91237192138":
                - cell "Fax No."
                - cell "91237192138":
                  - textbox [disabled]: "91237192138"
              - row "Mobile No.":
                - cell "Mobile No."
                - cell:
                  - textbox [disabled]
              - row "Email":
                - cell "Email"
                - cell:
                  - textbox [disabled]
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
```

## Form values (what the page would submit)
```
input/hidden _profileDisciplinaryAction_WAR_NGePportlet_:form = _profileDisciplinaryAction_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/loa-supplier-response?p_p_id=profileD
input/hidden _scLoaSupplierResponse_WAR_NGePportlet_:form = _scLoaSupplierResponse_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/loa-supplier-response?p_p_id=scLoaSup
input/hidden _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt9:inputTextBeforeSign = LA260000000004377468602
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt127 = Basic FL ROC (registration with SSM as ROC) 3
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt649 = eP-1400K002N
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt135 = 
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt221 = N/A
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt228 = N/A
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt235 = N/A
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:branch = HQ
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:supplierSignDate_input = 13/12/2026
input/hidden _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt123_collapsed = false
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt660 = 09002228481
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:bankName = AGROBANK
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:bankBranch = 
textarea/textarea _scLoaSupplierResponse_WAR_NGePportlet_:form:bankAddress = 
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt280 = Services
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt284 = 30.00
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt288 = 
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt294 = 30.00
input/hidden _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt260_collapsed = false
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt661 = OWNER 3
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:supplierContractSignerIdentificationNo = 810101100003
textarea/textarea _scLoaSupplierResponse_WAR_NGePportlet_:form:supplierContractSignerAddr = 23 lrg apaka, 
W.P. KUALA LUMPUR, 
42211 BANDAR BAHARU SUNGAI BESI, 
WILAYAH PER
input/hidden _scLoaSupplierResponse_WAR_NGePportlet_:form:supplierContractSignerPanel_collapsed = false
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt662 = Muhammad Ahmad Idham Bin Kamal
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt663 = 940712140001
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt664 = Manager
textarea/textarea _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt665 = Cyberjaya City Centre (MRT): Persiaran Apec, Cyber 3, 63000 Cyberjaya, Selangor.
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt666 = 60149467382
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt667 = 91237192138
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt668 = 
input/text _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt669 = 
input/hidden _scLoaSupplierResponse_WAR_NGePportlet_:form:j_idt310_collapsed = false
```

## SIT database
- LA LA260000000004377: 62520 Pending Acknowledgement Receipt's Letter Of Acceptance (Supplier Action) · open tasks: Accept LOA → basicflros3
