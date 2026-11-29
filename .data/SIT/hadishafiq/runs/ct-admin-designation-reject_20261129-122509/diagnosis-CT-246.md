# Diagnosis CT-246 — Contract Approver rejects the contract administrator designation (Reject)

Run ct-admin-designation-reject_20261129-122509 · 2026-11-29T12:26:26+08:00

## Error
```
locator.click: Timeout 30000ms exceeded.
Call log:
[2m  - waiting for locator('[data-pw-target="1"]')[22m
[2m    - locator resolved to <button type="submit" role="button" data-pw-target="1" aria-disabled="false" id="_ctContractReqadmin_WAR_NGePportlet_:form:j_idt163" name="_ctContractReqadmin_WAR_NGePportlet_:form:j_idt163" class="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-only ui-state-focus" onclick="PrimeFaces.ab({source:'_ctContractReqadmin_WAR_NGePportlet_:form:j_idt163',process:'_ctContractReqadmin_WAR_NGePportlet_:form:j_idt163',update:'_ctContractReqadmin_WAR_NGePportlet_:form',partialSubmit:true,onstar…>…</button>[22m
[2m  - attempting click action[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is visible, enabled and stable[22m
[2m      - scrolling into view if needed[22m
[2m      - done scrolling[22m
[2m      - <span class="ui-button-text ui-c">Yes</span> from <div role="dialog" aria-live="polite" aria-hidden="false" id="_ctContractReqadmin_WAR_NGePportlet_:form:j_idt161" aria-labelledby="_ctContractReqadmin_WAR_NGePportlet_:form:j_idt161_title" class="ui-confirm-dialog ui-dialog ui-widget ui-widget-content ui-corner-all ui-shadow ui-overlay-visible">…</div> subtree intercepts pointer events[22m
[2m    - retrying click action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is visible, enabled and stable[22m
[2m      - scrolling into view if needed[22m
[2m      - done scrolling[22m
[2m      - <div class="ppRightBtn">…</div> from <div role="dialog" aria-live="polite" aria-hidden="false" id="_ctContractReqadmin_WAR_NGePportlet_:form:j_idt161" aria-labelledby="_ctContractReqadmin_WAR_NGePportlet_:form:j_idt161_title" class="ui-confirm-dialog ui-dialog ui-widget ui-widget-content ui-corner-all ui-shadow ui-overlay-visible">…</div> subtree intercepts pointer events[22m
[2m    - retrying click ac
```

## Application messages
- none

## Page
- URL: http://ngepsit.eperolehan.com.my/home
- Title: HOME - ePerolehan

```yaml
- link "Skip to Content":
  - /url: "#main-content"
- banner:
  - heading "ePerolehan" [level=1]:
    - link "ePerolehan":
      - /url: http://ngepsit.eperolehan.com.my/home?p_p_auth=BGmizZht&p_p_id=49&p_p_lifecycle=1&p_p_state=normal&p_p_mode=view&_49_struts_action=%2Fmy_sites%2Fview&_49_groupId=10184&_49_privateLayout=false
      - img "ePerolehan"
  - emphasis: Portal last updated on 6 November 2026 04:54:51 PM
  - navigation:
    - menubar "Site Pages":
      - menuitem "HOME"
      - menuitem "ABOUT eP"
      - menuitem "eP USERS"
      - menuitem "VALUE ADDED SERVICES"
      - menuitem "HELP AND REFERENCE"
      - menuitem "DOWNLOADS"
      - menuitem "QUICK LINKS"
      - menuitem "SEARCH "
- main:
  - heading [level=1]
  - list:
    - link " Options":
      - /url: javascript:;
  - link:
    - /url: "#"
    - img
  - link:
    - /url: /faq-gst
    - img
  - link:
    - /url: /eprocurement
    - img
  - link:
    - /url: "#"
    - img
  - link:
    - /url: /enablement-steps
    - img
  - link:
    - /url: "#"
    - img
  - link:
    - /url: http://ngepsit.eperolehan.com.my/documents/10184/100000001331897/OTP_+Write+Up+-+Bahasa+Melayu+V2.pdf/46129f88-0cbf-4a1e-a322-cff890d2b57e
    - img
  - link:
    - /url: "#"
    - img
  - heading [level=1]
  - list:
    - link " Options":
      - /url: javascript:;
  - heading "Quick Links" [level=2]
  - paragraph:
    - link "Login To ePerolehan":
      - /url: /web/epapp/dashboard
  - paragraph:
    - link "New Supplier Registration":
      - /url: /online-registration
  - paragraph:
    - link "Contract Circulars Listing":
      - /url: /circulars
  - paragraph:
    - link "Catalogue Listing":
      - /url: /e-catalogue
  - paragraph:
    - link "Quotation / Tender Notice":
      - /url: /quotation-tender-notice
  - paragraph:
    - link "Item Code Search":
      - /url: /item-code-search
  - paragraph:
    - link "Company Profile / Market Research Access Application":
      - /url: /company-profile-market-research
  - paragraph:
    - link "ePOL":
      - /url: /epol
  - paragraph:
    - link "Cancel New Supplier Account Pre-registration":
      - /url: /cancel-new-supplier-account-pre-registration
  - paragraph:
    - link "Replace Supplier Admin":
      - /url: /replace-supplier-admin
  - paragraph:
    - link "CPTPP":
      - /url: /cptpp
  - paragraph:
    - link "Disciplinary Action Committee":
      - /url: https://www.mof.gov.my/portal/ms/bisnes/jktt
  - paragraph:
    - link "GPKI":
      - /url: /documents/10184/100000001331897/OTP_Write+UP+-+Bahasa+Melayu.pdf
  - text: Upcoming Events
  - list:
    - listitem:
      - paragraph:
        - text: "21"
        - emphasis: March
      - text: "2018"
      - strong:
        - link "Taklimat Pengaktifan Pembekal sempena HARI TERBUKA KEMENTERIAN KEWANGAN pada esok, 22 Mac 2018 di Putrajaya":
          - /url: http://ngepsit.eperolehan.com.my/event?p_p_id=eventgallerydetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-3&p_p_col_count=1&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Feventgallerydetail%2Fevent.jsp&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_eventArticleId=100000000278293&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_dateDayString=21&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_dateMonthString=March&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_eventLatestVersion=1.0&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_eventType=list
  - link "» More Events":
    - /url: http://ngepsit.eperolehan.com.my/event?p_p_id=eventgallerydetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_state=normal&p_p_col_id=column-3&p_p_col_count=1&_eventgallerydetail_WAR_NGePRevampMainPortletportlet_tabs1=Upcoming
  - text: Previous Events Taklimat Dan Panduan Pendaftaran Syarikat 29 April 2015
  - paragraph: Taklimat Dan Panduan Pendaftaran Syarikat pada 29 April 2016
  - list:
    - listitem:
      - img
      - strong: Seminar On Transformasi Perolehan Kerajaan
      - text: 15 August 2015
      - paragraph: Seminar On Transformasi Perolehan Kerajaan At Pulau Pinang
  - list:
    - listitem:
      - img
      - strong: Seminar Transformasi Perolehan Kerajaan
      - text: 10 October 2015
      - paragraph: Seminar Transformasi Perolehan Kerajaan di Kompleks Pentadbiran Kerajaan
  - text: Jemputan Menghadiri Taklimat Persediaan Pembekal 01 December 2015
  - paragraph: Jemputan Menghadiri Taklimat Persediaan Pembekal Bagi Pelaksanaan Perolehan Kerajaan Melalui Sistem ePerolehan Baharu
  - text: 24 Hours Customer Service Helpdesk
  - paragraph:
    - strong: Supplier
  - table:
    - rowgroup:
      - 'row ": +603 7787 1001"':
        - cell:
          - img
        - cell ":"
        - cell "+603 7787 1001"
      - 'row ": bantuan@eperolehan.gov.my"':
        - cell:
          - img
        - cell ":"
        - cell "bantuan@eperolehan.gov.my":
          - link "bantuan@eperolehan.gov.my":
            - /url: mailto:bantuan@eperolehan.gov.my
            - img
  - paragraph:
    - strong: Government
  - table:
    - rowgroup:
      - 'row ": +603 7787 1001"':
        - cell:
          - img
        - cell ":"
        - cell "+603 7787 1001"
      - 'row ": bantuanptj@eperolehan.gov.my"':
        - cell:
          - img
        - cell ":"
        - cell "bantuanptj@eperolehan.gov.my":
          - link "bantuanptj@eperolehan.gov.my":
            - /url: mailto:bantuanptj@eperolehan.gov.my
            - img
  - text: Supplier Registration Helpdesk Unit
  - paragraph:
    - strong: Supplier / Government
  - table:
    - rowgroup:
      - 'row ": +603 8882 3166, +603 8882 4341, +603 8882 4339, +603 8882 3209, +603 8882 3082"':
        - cell:
          - img
        - cell ":"
        - cell "+603 8882 3166, +603 8882 4341, +603 8882 4339, +603 8882 3209, +603 8882 3082"
      - 'row ": +603 8882 4337"':
        - cell:
          - img
        - cell ":"
        - cell "+603 8882 4337"
      - 'row ": ups@treasury.gov.my"':
        - cell:
          - img
        - cell ":"
        - cell "ups@treasury.gov.my":
          - link "ups@treasury.gov.my":
            - /url: mailto:ups@treasury.gov.my
            - img
  - heading "Agency Links Agency Links" [level=1]
  - list:
    - link " Options":
      - /url: javascript:;
  - link "Malaysia Government":
    - /url: https://www.malaysia.gov.my/
    - img "Malaysia Government"
  - link "Malaysia Ministry Of Finance":
    - /url: http://www.treasury.gov.my
    - img "Malaysia Ministry Of Finance"
  - link "MSC Malaysia":
    - /url: http://www.mscmalaysia.my/
    - img "MSC Malaysia"
  - link "MAMPU":
    - /url: http://www.mampu.gov.my/
    - img "MAMPU"
  - link "Customs GST":
    - /url: http://gst.customs.gov.my/en/Pages/default.aspx
    - img "Customs GST"
  - link "Malaysia Accountant General":
    - /url: http://www.anm.gov.my/
    - img "Malaysia Accountant General"
  - link "Registrar Of Company":
    - /url: http://www.ssm.com.my/
    - img "Registrar Of Company"
  - link "Government Procurement Information System":
    - /url: http://gpis.treasury.gov.my/gpis/view/login.action
    - img "Government Procurement Information System"
  - link "mySMS":
    - /url: http://www.mysms.gov.my/
    - img "mySMS"
  - link "Tender2U":
    - /url: http://www.tender2u.com/
    - img "Tender2U"
  - link "myProcurement":
    - /url: http://myprocurement.treasury.gov.my/
    - img "myProcurement"
  - heading "Display Flopups Display Flopups" [level=1]
  - list:
    - link " Options":
      - /url: javascript:;
  - heading "Web Content Display Web Content Display" [level=1]
  - list:
    - link " Options":
      - /url: javascript:;
  - combobox "Language (Changing the value of this field will reload the page.)":
    - option "Bahasa Melayu"
    - option "English" [selected]
  - text: Announcements
  - list:
    - listitem:
      - strong:
        - link "Pengumuman Cuti Bagi Pegawai Kementerian Kewangan":
          - /url: http://ngepsit.eperolehan.com.my/announcement?p_p_id=announcementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-6&p_p_col_pos=1&p_p_col_count=8&_announcementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fannouncementdetail%2Farticle.jsp&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=100000001480611&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=10184&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Pengumuman+Cuti+Bagi+Pegawai+Kementerian+Kewangan&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.0
    - listitem:
      - strong:
        - link "Announcement on 25/10/2024":
          - /url: http://ngepsit.eperolehan.com.my/announcement?p_p_id=announcementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-6&p_p_col_pos=1&p_p_col_count=8&_announcementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fannouncementdetail%2Farticle.jsp&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=100000001312331&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=10184&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Announcement+on+25%2F10%2F2024&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.0
    - listitem:
      - strong:
        - link "Announcement on 25/10/2024":
          - /url: http://ngepsit.eperolehan.com.my/announcement?p_p_id=announcementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-6&p_p_col_pos=1&p_p_col_count=8&_announcementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fannouncementdetail%2Farticle.jsp&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=100000001312317&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=10184&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Announcement+on+25%2F10%2F2024&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.0
    - listitem:
      - strong:
        - link "Announcement on 25/10/2024":
          - /url: http://ngepsit.eperolehan.com.my/announcement?p_p_id=announcementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-6&p_p_col_pos=1&p_p_col_count=8&_announcementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fannouncementdetail%2Farticle.jsp&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=100000001312303&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=10184&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Announcement+on+25%2F10%2F2024&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.0
    - listitem:
      - strong:
        - link "Announcement on 10/10/2024":
          - /url: http://ngepsit.eperolehan.com.my/announcement?p_p_id=announcementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_col_id=column-6&p_p_col_pos=1&p_p_col_count=8&_announcementdetail_WAR_NGePRevampMainPortletportlet_jspPage=%2Fhtml%2Fannouncementdetail%2Farticle.jsp&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementArticleId=100000001306932&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementGroupId=10184&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementTitle=Announcement+on+10%2F10%2F2024&_announcementdetail_WAR_NGePRevampMainPortletportlet_announcementLatestVersion=1.0
  - link "» More Announcements":
    - /url: http://ngepsit.eperolehan.com.my/announcement?p_p_id=announcementdetail_WAR_NGePRevampMainPortletportlet&p_p_lifecycle=0&p_p_state=normal&p_p_col_id=column-6&p_p_col_pos=1&p_p_col_count=8&_announcementdetail_WAR_NGePRevampMainPortletportlet_tabs1=Current
  - heading "Tag Cloud Tag Cloud" [level=1]
  - list:
    - link " Options":
      - /url: javascript:;
  - list:
    - listitem:
      - link "charter":
  
```

## Form values (what the page would submit)
```
input/hidden _82_formDate = 1795926385684
select/select-one _82_languageId = en_US [English]
input/hidden _59_INSTANCE_ElITwXGPEXon_formDate = 1795926385710
input/hidden _59_INSTANCE_ElITwXGPEXon_cmd = vote
input/hidden _59_INSTANCE_ElITwXGPEXon_redirect = http://ngepsit.eperolehan.com.my/home?p_p_id=59_INSTANCE_ElITwXGPEXon&p_p_lifecy
input/hidden _59_INSTANCE_ElITwXGPEXon_questionId = 40302
input/hidden _59_INSTANCE_ElITwXGPEXon_successMessage = Thank you for your vote.
input/radio _59_INSTANCE_ElITwXGPEXon_koan = false
input/radio _59_INSTANCE_ElITwXGPEXon_yebb = false
input/radio _59_INSTANCE_ElITwXGPEXon_xjsc = false
input/radio _59_INSTANCE_ElITwXGPEXon_unug = false
```

## SIT database
- CT CT260000000002301: 50300 Fulfilment Details Approved · open tasks: Review RA → 690127065209
