# Diagnosis KAT-060 — Supplier submits delivery against the Contract Order

Run fl-contract-inv-maint_20261214-123434 · 2026-12-14T12:37:03+08:00

## Error
```
locator.click: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('xpath=(//button[.//span[text()=\'Sign\']])[2]').first()[22m
[2m    - locator resolved to <button type="submit" role="button" aria-disabled="false" id="_flPendingDeliveryList_WAR_NGePportlet_:form:spkiPopUp:spkiSign" name="_flPendingDeliveryList_WAR_NGePportlet_:form:spkiPopUp:spkiSign" class="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-only" onclick="spkiBlockWidget.show(); setRunEnableAutoUpdate(false);;PrimeFaces.ab({source:'_flPendingDeliveryList_WAR_NGePportlet_:form:spkiPopUp:spkiSign',update:'_flPendingDeliveryList_WAR_NGePportlet_:form:spkiPopUp:spkiPanel',onc…>…</button>[22m
[2m  - attempting click action[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not visible[22m
[2m    - retrying click action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not visible[22m
[2m    - retrying click action[22m
[2m      - waiting 100ms[22m
[2m    58 × waiting for element to be visible, enabled and stable[22m
[2m       - element is not visible[22m
[2m     - retrying click action[22m
[2m       - waiting 500ms[22m

```

## Application messages
- error: Delivery Order No (Supplier) DO-CO260000000007048 already exists for MOF FL LLP (registration with SSM as LLP)6. (ERR-740042)

## Page
- URL: http://ngepsit.eperolehan.com.my/web/epapp/pending-delivery-list?p_auth=ZyjO6OBW&p_p_id=flPendingDeliveryList_WAR_NGePportlet&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&p_p_col_id=column-1&p_p_col_count=2&p_p_col_pos=1&_flPendingDeliveryList_WAR_NGePportlet__facesViewIdRender=%2Fxhtml%2Ffl%2Fdeliveryorder%2FdoBasePage.xhtml#!
- Title: Pending Delivery List - ePerolehan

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
  - menuitem "My Account OWNER 6 ":
    - img "My Account"
    - text: OWNER 6 
- banner:
  - heading "eP App" [level=1]:
    - link "eP App":
      - /url: http://ngepsit.eperolehan.com.my/web/epapp/pending-delivery-list?p_p_auth=Oiq3eDxq&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=22621&_49_privateLayout=false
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
      - link "Pending Delivery List":
        - /url: "#"
- main:
  - heading "Pending Delivery List Pending Delivery List" [level=1]
  - link:
    - /url: "#"
  - list:
    - listitem: Delivery Order No (Supplier) DO-CO260000000007048 already exists for MOF FL LLP (registration with SSM as LLP)6. (ERR-740042)
  - table:
    - rowgroup:
      - row "<< Back Save Submit":
        - cell "<< Back":
          - button "<< Back"
        - cell "Save Submit":
          - button "Save"
          - button "Submit"
  - table:
    - rowgroup:
      - row "Purchase Order No. CO260000000007048 PTJ Name BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN Status Pending Fulfilment":
        - cell "Purchase Order No."
        - cell "CO260000000007048":
          - link "CO260000000007048":
            - /url: "#"
        - cell
        - cell
        - cell "PTJ Name"
        - cell "BAHAGIAN PENTADBIRAN - CAWANGAN KEWANGAN - KEMENTERIAN KEWANGAN"
        - cell "Status"
        - cell "Pending Fulfilment"
  - table:
    - rowgroup:
      - row "Delivery Address Fields with (*) are mandatory. 1. Click at the item row to update the Delivery Quantity for each item. 2. Maximum decimal points that can be keyed-in as the Delivery Quantity is based on the Unit of Measurement. Please click here to view the Unit Of Measurement Reference Table. Please click for Item and Specification Guideline.":
        - cell:
          - tablist:
            - tab "General":
              - link "General":
                - /url: javascript:void(0)
            - tab "Delivery Items" [expanded]:
              - link "Delivery Items":
                - /url: javascript:void(0)
        - cell "Delivery Address Fields with (*) are mandatory. 1. Click at the item row to update the Delivery Quantity for each item. 2. Maximum decimal points that can be keyed-in as the Delivery Quantity is based on the Unit of Measurement. Please click here to view the Unit Of Measurement Reference Table. Please click for Item and Specification Guideline.":
          - text: Delivery Address
          - link:
            - /url: javascript:void(0)
          - text: Fields with (*) are mandatory. 1. Click at the item row to update the Delivery Quantity for each item. 2. Maximum decimal points that can be keyed-in as the Delivery Quantity is based on the Unit of Measurement. Please click
          - link "here":
            - /url: "#"
          - text: to view the Unit Of Measurement Reference Table. Please click for
          - link "Item and Specification Guideline.":
            - /url: "#"
          - grid:
            - rowgroup:
              - row "Delivery Address Delivery Date Delivery Order No.":
                - columnheader
                - columnheader
                - columnheader "Delivery Address"
                - columnheader "Delivery Date"
                - columnheader "Delivery Order No."
            - rowgroup
            - rowgroup:
              - row "TEST 1234, KOMPLEKS KEM KEWANGAN, ARAS 2,BLOK SELATAN, PRESINT 2, 62592, PUTRAJAYA, WILAYAH PERSEKUTUAN PUTRAJAYA Start Date 14/12/2026 End Date 12/02/2027 *Expected/Actual Delivery Date 14/12/2026 ui-button *Delivery Order No. (Supplier) DO-CO260000000007048 Remarks And Attachments View Delivery Order List":
                - gridcell
                - gridcell:
                  - checkbox [checked]
                - gridcell "TEST 1234, KOMPLEKS KEM KEWANGAN, ARAS 2,BLOK SELATAN, PRESINT 2, 62592, PUTRAJAYA, WILAYAH PERSEKUTUAN PUTRAJAYA"
                - gridcell "Start Date 14/12/2026 End Date 12/02/2027 *Expected/Actual Delivery Date 14/12/2026 ui-button":
                  - text: Start Date
                  - textbox [disabled]: 14/12/2026
                  - text: End Date
                  - textbox [disabled]: 12/02/2027
                  - text: "*Expected/Actual Delivery Date"
                  - textbox: 14/12/2026
                  - button "ui-button"
                - gridcell "*Delivery Order No. (Supplier) DO-CO260000000007048 Remarks And Attachments View Delivery Order List":
                  - text: "*Delivery Order No. (Supplier)"
                  - textbox: DO-CO260000000007048
                  - link "Remarks And Attachments":
                    - /url: "#"
                    - img "Remarks And Attachments"
                  - link "View Delivery Order List":
                    - /url: "#"
- contentinfo:
  - img "Secured"
  - text: You are in a secured site.
```

## Form values (what the page would submit)
```
input/hidden _profileDisciplinaryAction_WAR_NGePportlet_:form = _profileDisciplinaryAction_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/pending-delivery-list?p_p_id=profileD
input/hidden _flPendingDeliveryList_WAR_NGePportlet_:form = _flPendingDeliveryList_WAR_NGePportlet_:form
input/hidden javax.faces.encodedURL = http://ngepsit.eperolehan.com.my/web/epapp/pending-delivery-list?p_p_id=flPendin
input/hidden _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt27:inputTextBeforeSign = 
input/checkbox _flPendingDeliveryList_WAR_NGePportlet_:form:doDelAddress:0:j_idt505_input = true
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:doDelAddress:0:j_idt511 = 14/12/2026
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:doDelAddress:0:j_idt518 = 12/02/2027
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:doDelAddress:0:expDelDate_input = 14/12/2026
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:doDelAddress:0:supplierDoRefNo = DO-CO260000000007048
input/hidden _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt494_collapsed = false
textarea/textarea _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt600 = 
input/hidden _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt602_collapsed = false
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt651 = 
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt658 = 
input/file _flPendingDeliveryList_WAR_NGePportlet_:form:upload_input = 
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt692 = 
input/text _flPendingDeliveryList_WAR_NGePportlet_:form:j_idt694 = 
input/hidden _flPendingDeliveryList_WAR_NGePportlet_:form:measurementPanel_collapsed = false
input/hidden _flPendingDeliveryList_WAR_NGePportlet_:form:resultPanel_collapsed = false
```

## SIT database
- CT CT260000000002351: 50300 Fulfilment Details Approved · no open task
- CR CR260000000006649: 40800 Contract Request Approved · no open task
- CO CO260000000007048: 41505 Pending Fulfilment · no open task
