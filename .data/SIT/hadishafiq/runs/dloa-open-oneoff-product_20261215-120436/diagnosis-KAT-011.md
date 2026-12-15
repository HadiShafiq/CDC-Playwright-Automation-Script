# Diagnosis KAT-011 — Create Direct LOA: Open Open Direct LOA One-Off - Product

Run dloa-open-oneoff-product_20261215-120436 · 2026-12-15T12:14:55+08:00

## Error
```
locator.waitFor: Timeout 60000ms exceeded.
Call log:
[2m  - waiting for locator('.ui-messages-info-detail, .ui-growl-message').filter({ hasText: /(LA|RN|SQ|PI|CR|FN)\d+/ }).first() to be visible[22m

```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/create-manual-sourcing?p_auth=NHbfcV2a&p_p_id=scCreateManualSourcing_WAR_NGePportlet&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&p_p_col_id=column-1&p_p_col_count=1&_scCreateManualSourcing_WAR_NGePportlet__facesViewIdRender=%2Fxhtml%2Fsc%2Floa%2Fdirectnego%2FdirectLoaDetailsMain.xhtml#!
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
  - menuitem "My Account Desk Officer 52010700 ":
    - img "My Account"
    - text: Desk Officer 52010700 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/create-manual-sourcing?p_p_auth=q7TZZNQD&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
      - row "LOA No. -- System Generated -- PTJ BAHAGIAN PEMBANGUNAN Status Pending Letter Of Acceptance Submission":
        - cell "LOA No."
        - cell "-- System Generated --"
        - cell "PTJ"
        - cell "BAHAGIAN PEMBANGUNAN"
        - cell "Status"
        - cell "Pending Letter Of Acceptance Submission"
      - row "Quotation / Tender No. Title Letter of Acceptance WIP_JGNUSIK_28370 _17_DLOA _AINHALIM Prepared By Desk Officer 52010700":
        - cell "Quotation / Tender No."
        - cell
        - cell "Title Letter of Acceptance"
        - cell "WIP_JGNUSIK_28370 _17_DLOA _AINHALIM"
        - cell "Prepared By"
        - cell "Desk Officer 52010700"
  - table:
    - rowgroup:
      - row:
        - cell:
          - tablist:
            - tab "General Information":
              - link "General Information":
                - /url: javascript:void(0)
            - tab "Category Code":
              - link "Category Code":
                - /url: javascript:void(0)
            - tab "Letter Of Acceptance And Attachment":
              - link "Letter Of Acceptance And Attachment":
                - /url: javascript:void(0)
            - tab "Zone / Item Details" [expanded]:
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
          - text: "3. Make sure LOA details are same as per decision by finalization committee. 4. Fields with * are mandatory to fill in. 5. Reminder : The information in this screen will be used in contract administration matters. Please ensure the information provided is accurate and same as the final uploaded LOA to be sent to supplier. Please refer PROTÉGÉ-RTW Program guideline in PP/PK1.12. Please click for"
          - link "Item and Specification Preparation Guideline.":
            - /url: "#"
          - text: Please click the UOM link for unit of measurement name search as a guide. The desired units of measurement need to be enter in the UOM field box and selection from the display 'autocomplete' list. If payment by progressively required, please select template service. Zone / Item Details
          - link:
            - /url: javascript:void(0)
          - table:
            - rowgroup:
              - row "Specification Type Technical":
                - cell "Specification Type"
                - cell "Technical":
                  - textbox [disabled]: Technical
              - row "Type Of Goods Local Imported":
                - cell "Type Of Goods"
                - cell "Local Imported":
                  - table:
                    - rowgroup:
                      - row "Local Imported":
                        - cell "Local":
                          - radio "Local" [checked]
                        - cell "Local"
                        - cell "Imported":
                          - radio "Imported"
                        - cell "Imported"
              - row "Zone / Location Yes No":
                - cell "Zone / Location"
                - cell "Yes No":
                  - table:
                    - rowgroup:
                      - row "Yes No":
                        - cell "Yes":
                          - radio "Yes"
                        - cell "Yes"
                        - cell "No":
                          - radio "No" [checked]
                        - cell "No"
          - text: Product
          - link:
            - /url: javascript:void(0)
          - grid:
            - rowgroup:
              - row "* Item * UOM * Price Type * Quantity * Unit Price(RM) Offered Total Amount(RM) ui-button":
                - columnheader "* Item"
                - columnheader "* UOM"
                - columnheader "* Price Type"
                - columnheader "* Quantity"
                - columnheader "* Unit Price(RM)"
                - columnheader "Offered Total Amount(RM)"
                - columnheader "ui-button":
                  - button "ui-button"
              - row "* Specification":
                - columnheader "* Specification"
            - rowgroup:
              - row "Grand Total (RM) 10,000.00":
                - gridcell
                - gridcell
                - gridcell
                - gridcell
                - gridcell "Grand Total (RM)"
                - gridcell "10,000.00"
                - gridcell
            - rowgroup:
              - row "Product2 BOX - BOX UOM Normal Standard 10 1,000.00 ui-button ui-button":
                - gridcell "Product2":
                  - textbox: Product2
                  - link:
                    - /url: "#"
                - gridcell "BOX - BOX UOM":
                  - textbox "BOX - BOX"
                  - link "UOM":
                    - /url: "#"
                - gridcell "Normal Standard":
                  - combobox:
                    - option "- Select One -"
                    - option "Normal Standard" [selected]
                    - option "Tier Standard"
                - gridcell "10":
                  - textbox: "10"
                - gridcell "1,000.00":
                  - textbox: 1,000.00
                - gridcell
                - gridcell "ui-button ui-button":
                  - button "ui-button"
                  - button "ui-button"
              - row "Product1 BOX - BOX UOM Normal Standard 10 1,000.00 10,000.00 ui-button ui-button":
                - gridcell "Product1":
                  - textbox: Product1
                  - link:
                    - /url: "#"
                - gridcell "BOX - BOX UOM":
                  - textbox "BOX - BOX"
                  - link "UOM":
                    - /url: "#"
                - gridcell "Normal Standard":
                  - combobox:
                    - option "- Select One -"
                    - option "Normal Standard" [selected]
                    - option "Tier Standard"
                - gridcell "10":
                  - textbox: "10"
                - gridcell "1,000.00":
                  - textbox: 1,000.00
                - gridcell "10,000.00"
                - gridcell "ui-button ui-button":
                  - button "ui-button"
                  - button "ui-button"
              - row "Prodrn2 ui-button ui-button":
                - gridcell "Prodrn2":
                  - textbox: Prodrn2
                  - link:
                    - /url: "#"
                - gridcell
                - gridcell
                - gridcell
                - gridcell
                - gridcell
                - gridcell "ui-button ui-button":
                  - button "ui-button"
                  - button "ui-button"
          - button "Clone"
          - text: Service
          - link:
            - /url: javascript:void(0)
          - grid:
            - rowgroup:
              - row "* Item * UOM * Freq. per UOM * No. UOM per day * No. UOM per month * Quantity * Unit Price(RM) Offered Amount per year (RM) Offered Total Amount(RM) ui-button":
                - columnheader "* Item"
                - columnheader "* UOM"
                - columnheader "* Freq. per UOM"
                - columnheader "* No. UOM per day"
                - columnheader "* No. UOM per month"
                - columnheader "* Quantity"
                - columnheader "* Unit Price(RM)"
                - columnheader "Offered Amount per year (RM)"
                - columnheader "Offered Total Amount(RM)"
                - columnheader "ui-button":
                  - button "ui-button"
              - row "* Specification":
                - columnheader "* Specification"
            - rowgroup:
              - row "Grand Total (RM) 0.00":
                - gridcell
                - gridcell
                - gridcell
                - gridcell
                - gridcell
                - gridcell
                - gridcell "Grand Total (RM)"
                - gridcell
                - gridcell "0.00"
                - gridcell
            - rowgroup:
              - row "No records found":
                - gridcell "No records found"
          - button "Clone"
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
```

## Form values (what the page would submit)
```
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form = _scCreateManualSourcing_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/create-manual-sourcing?p_p_id=scCreat
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt47:inputTextBeforeSign = null471906
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt829 = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt831 = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:measurementPanel_collapsed = false
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:uomResultPanel_collapsed = false
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:loaCloneSpecStandardTemplate:0 = true
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:loaCloneSpecStandardTemplate:1 = false
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt857_input =  [- Select One -]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt857_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt862 = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:treeCatCode_selection = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt878 = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt883 = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt887 = 
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:procurementid_input =  [- Select One -]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:procurementid_focus = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt895 = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:crdateFrom_input = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:crdateTo_input = 
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt905_input =  [- Select One -]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt905_focus = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:loaCloneSpec_collapsed = false
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:listUpdate_collapsed = false
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt944 = Technical
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:itemOrigin:0 = true
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:itemOrigin:1 = false
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:zoneLocFlg:0 = false
input/radio _scCreateManualSourcing_WAR_NGePportlet_:form:zoneLocFlg:1 = true
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt927_collapsed = false
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:itemName = Product2
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:commodityCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:commodityTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:segmentCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:segmentTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:uom_input = BOX  - BOX
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:uom_hinput = 58
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:priceType = 294 [Normal Standard]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:qty = 10
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:0:ratePerUom = 1,000.00
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:itemName = Product1
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:commodityCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:commodityTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:segmentCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:segmentTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:uom_input = BOX  - BOX
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:uom_hinput = 58
select/select-one _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:priceType = 294 [Normal Standard]
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:qty = 10
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:1:ratePerUom = 1,000.00
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:2:specification = Prodrn2
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:2:commodityCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:2:commodityTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:2:segmentCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:questionTbl:2:segmentTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:commodityCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:commodityTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:segmentCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:segmentTitleId = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1017:spg_collapsed = false
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1169:commodityCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1169:commodityTitleId = 
input/text _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1169:segmentCodeId = 
textarea/textarea _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1169:segmentTitleId = 
input/hidden _scCreateManualSourcing_WAR_NGePportlet_:form:j_idt1169:spg_collapsed = false
```

## SIT database
