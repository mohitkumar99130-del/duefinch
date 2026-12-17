"""Regenerate the bundled tracker with python and xlsxwriter, no build dependency."""
from pathlib import Path
from io import BytesIO
from base64 import b64encode
from datetime import datetime
from xlsxwriter import Workbook
dst=BytesIO()
w=Workbook(dst,{'in_memory':True})
w.set_properties({'title':'Invoice payment tracker','author':'Duefinch','created':datetime(2026,12,17)})
s=w.add_worksheet('Tracker')
h=w.add_worksheet('Instructions')
def fmt(**kw):
 return w.add_format(dict({'font_name':'Calibri','font_size':11,'font_color':'#173D32','valign':'vcenter'},**kw))
title=fmt(font_size=19,bold=True,bg_color='#104B3D',font_color='white',indent=1)
head=fmt(bg_color='#187456',font_color='white',bold=True,indent=1)
label=fmt(bg_color='#E1F2E8',bold=True,indent=1)
num='#,##0.00;[Red](#,##0.00);0.00'
value=fmt(font_size=15,bold=True,num_format=num,indent=1,align='left',bg_color='#EFF8F2')
sub=fmt(text_wrap=True,indent=1)
for sheet in [s,h]:
 sheet.hide_gridlines(2)
 sheet.set_margins(.3,.3,.5,.5)
 sheet.set_footer('&LDuefinch&R&P')
s.set_landscape()
s.fit_to_pages(1,0)
s.repeat_rows(0,5)
s.set_tab_color('#14835B')
s.freeze_panes(6,2)
for j,width in enumerate([25,19,17,17,17,17,15,19,19]):
 s.set_column(j,j,width)
s.set_row(0,42)
s.merge_range('A1:I1','Duefinch    /    Invoice payment tracker',title)
s.set_row(1,29)
s.merge_range('A2:I2','One currency per sheet. Enter data in the blue columns. Use the Instructions tab for examples. Totals include filtered rows.',sub)
s.set_row(2,23)
s.set_row(3,32)
for a,b,name,f in [('A','B','Total invoiced','=SUMIF(H7:H206,"<>Check",D7:D206)'),('C','D','Received','=SUMIF(H7:H206,"<>Check",E7:E206)'),('E','F','Unpaid balance','=SUM(F7:F206)'),('G','I','Past due','=SUMIF(H7:H206,"Overdue",F7:F206)')]:
 s.merge_range(a+'3:'+b+'3',name,label)
 s.merge_range(a+'4:'+b+'4','',value)
 s.write_formula(a+'4',f,value,0)
s.set_row(5,30)
s.write_row(5,0,['Client','Invoice ID','Due date','Amount','Paid to date','Balance','Days late','Status','Follow-up date'],head)
s.autofilter(5,0,205,8)
for k in range(2):
 bg='#F1F7FE' if k else '#E9F2FC'
 inputs=[fmt(bg_color=bg,font_color='#22528B',num_format=x,indent=1) for x in ['@','@','yyyy-mm-dd',num,num,'yyyy-mm-dd']]
 outputs=[fmt(bg_color='#F1F7F3' if k else '#F9FCFA',num_format=x,indent=1) for x in [num,'0','General']]
 for r in range(7+k,207,2):
  s.set_row(r-1,21)
  for col,style in zip('ABCDEI',inputs):s.write_blank(col+str(r),None,style)
  flag=f'OR(A{r}="",B{r}="",NOT(ISNUMBER(C{r})),C{r}<=0,NOT(ISNUMBER(D{r})),D{r}<=0,AND(E{r}<>"",NOT(ISNUMBER(E{r}))),E{r}<0,E{r}>D{r})'
  s.write_formula(f'F{r}',f'=IF(OR(COUNTA(A{r}:E{r})=0,{flag}),"",ROUND(D{r}-E{r},2))',outputs[0],'')
  s.write_formula(f'G{r}',f'=IF(ISNUMBER(F{r}),IF(F{r}=0,0,MAX(0,TODAY()-INT(C{r}))),"")',outputs[1],'')
  s.write_formula(f'H{r}',f'=IF(COUNTA(A{r}:E{r})=0,"",IF(NOT(ISNUMBER(F{r})),"Check",IF(F{r}=0,"Paid",IF(G{r}>0,"Overdue",IF(INT(C{r})=TODAY(),"Due today",IF(E{r}>0,"Partial","Open"))))))',outputs[2],'')
for status,bg,fg in [('Overdue','#FFEAE4','#A13924'),('Check','#FFF1CE','#815200'),('Paid','#D9F4E3','#09533F')]:
 s.conditional_format('H7:H206',{'type':'cell','criteria':'==','value':'"'+status+'"','format':fmt(bg_color=bg,font_color=fg,bold=True)})
for col,rule,v in [('D','>',0),('E','>=',0)]:
 s.data_validation(col+'7:'+col+'206',{'validate':'decimal','criteria':rule,'value':v})
h.set_column('A:A',26)
h.set_column('B:B',78)
h.set_row(0,42)
h.merge_range('A1:B1','How to use your tracker',title)
for i,(name,body) in enumerate([
('01    Set up','Use a separate file per currency. The template uses two decimal places. Enter one invoice per row, starting at row 7.'),
('02    Enter invoices','Fill in client, invoice ID, due date, full invoice amount and cumulative payments. Use a spreadsheet date for the deadline. Leave paid blank for zero.'),
('03    Read the result','For an invoice of 850 with 300 paid, the balance is 550. A past deadline changes the status to Overdue. Fully paid invoices show zero days late.'),
('04    Review','Check flags missing or invalid values, including overpayments. Correct these before using totals. Totals exclude flagged rows. Use unique invoice IDs and check for duplicates.'),
('05    Follow up','Filter Status to Overdue and sort by Days late. Put your next check-in date in column I. The sheet does not send messages.'),
('06    Protect your data','Only edit the blue cells. Keep backups and avoid sharing a client list in a public folder. The 200 rows contain no customer data.'),
('07    Move to Duefinch','Copy A through E as values to a new sheet. Rename headers client, id, due, amount, paid. Format dates as YYYY-MM-DD and numbers without grouping. Save CSV and import with the matching currency selected.')],2):
 h.set_row(i,52)
 h.write(i,0,name,label);h.write(i,1,body,sub)
w.close()
Path(__file__).with_suffix('.b64').write_text(b64encode(dst.getvalue()).decode())
