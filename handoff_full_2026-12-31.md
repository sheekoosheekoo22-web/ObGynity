# ObGynity handoff (2026-12-31): everything in this session

## Files
- Latest app: `index.html` (sent after stage 2). Change the cache number in `sw.js` when uploading.
- Original Tmbool PDF: `شيت_تمبوووول.pdf` (121 pages). Attach it with `index.html` and this file in a new chat.

## Her rules
- Format Tmbool like the Initiative book; nothing jumbled in one line.
- Obvious slips (mcg, > <) are fixed in the line; big corrections go in a correction box (`TMCORR`).
- Send the current file before the usage limit ends.
- First-time pointers: small popup beside the thing, shown once only, button "فهمت".

## Done: Tmbool formatting
- Batches 1-3: Early pregnancy bleeding, APH, Hypertensive disorders.
- Batch 4 (`tmb-fmt-batch-4`, PDF p.28-38): all 7 obstetric emergencies; missing PDF text restored.
- In line: misoprostol mg -> mcg; severe PE "with or without symptoms"; accreta definition.
- Boxes: PPH definition, AFE diagnosis, adherent placenta imaging, chronic HTN drugs.

## Done: app
- Finger set to "scrolls" no longer highlights (also in Whole line mode); choice saved; scrolling glides.
- Tools window moves by long press; position saved.
- Pointers for hearts, moving the tools window, and notes.
- Stars removed from My Profile.
- Note tool: my batch-4 edit had broken it in the 3 copies sent after batch 4; fixed in the latest file.
- Page title on narrow phones now has its own line.

- Practice buttons in the library now open a question-type window (multi-select, then OK; choice saved in `st.pt`; `pracAsk`), with a one-time pointer `obg_c_ptype`. 

## Tested
- Headless Chromium, emulated phone touch/pen: 71 views opened with no JavaScript errors; flashcards, practice, ask, search, tool switching.
- NOT tested: her real device, real S Pen / Apple Pencil, sign-in, sync, AI online, offline mode.

## Next
1. Medical review of all Tmbool. Chapters 1-3 read; **nothing below is applied yet**. Check each against a current guideline (NICE/RCOG) while applying.
2. Obstetric emergencies: reviewed partly (items above).
3. Still to read: Medical disorders; Labour, fetal & liver; Menstrual & PCOS; Contraception & subfertility; Infections & tumours.
4. Then format batch: Medical Disorders (PDF from p.39).

## Applied after that
- All "Priority (safety)" and "In line" items below are now in `index.html` (boxes added: cervical ectopic, mole/MTX, labetalol).
- Still pending: the "Boxes" list, review of the remaining chapters, Medical Disorders formatting. Quiz questions were not checked against these changes.
- Checked online: PCR threshold (NICE NG133). Other items rest on standard guidance from memory, not re-checked.

## Technical check, batch 1 (headless, phone size)
- Opened all 298 reading pages plus topic, doc, chapter, case and source pages: no errors, no sideways overflow.
- Fixed: topic pages showed Practice (0) though their lectures had questions; empty list no longer opens the type window.
- Not tested: real device, pen, sign-in, sync, AI, offline.
- Next batches: 2 saved data and offline (`sw.js`), 3 speed, 4 usability list for approval.

## Technical check, batch 2 (saved data, offline)
- `sw.js`: cache v19; new version downloads fresh files; only deletes `obgynity*` caches.
- `index.html`: unreadable saved data is copied to `<key>_bak` before being replaced.
- Tested on a local server: reopens offline with saved data. `images-1.js` not tested (not attached). If pictures change, rename it (images-2.js) and update `sw.js`.
- Fixed: sync now merges item by item (`mergeSt`, last synced copy in `<key>_base`); every upload reads the cloud first. Conditional write with retry if the cloud changed meanwhile; `sw.js` cache v21. 300 random two-device runs on a fake server.
  Tested with a fake server only, not real Supabase/sign-in. The first sync (no base yet) may bring back something deleted on one device.
  All devices need the new version; an old copy still overwrites.

## Proposed corrections (line = section.index)
### Priority (safety)
- Pre-eclampsia 7.12: labetalol "250 mg tds, max 4 g/day" -> usual start 100 mg bd, max 2400 mg/day. Box.
- Ectopic, Cervical 6.1: "remove by dilatation" risks massive bleeding; methotrexate is usually first line. Box.
- GTD 2.6: methotrexate is not treatment of a mole; suction evacuation is. MTX is for GTN. Box.
- PIH 1.2: PCR "10 mmol : 1 mg" -> significant if >= 30 mg/mmol. Line.

### In line
- Miscarriage 2.12: mean sac diameter >= 25 mm with no fetal pole. 2.13: CRL >= 7 mm with no heartbeat.
- GTD 2.4: hCG "zero IU/dl" -> until normal (IU/L). 2.5: "amniotic fluid embolism" -> trophoblastic embolism.
- Ectopic 0.0: "visualization of fetal parts" -> intrauterine pregnancy on USS. 3.5: IU -> IU/L. 5.0: "irrigate umbilical cord" -> ligate the cord.
- Pre-eclampsia 0.0: 300 mg/dl -> 300 mg in 24 h. 2.2: add > 40 years. 4.6: > 5 mg/dl -> > 5 g/24 h.
- Chronic HTN 0.7: "renal agenesis" -> fetal renal damage.
- Abruptio 3.5: "palcenta" -> placenta.

### Boxes
- Miscarriage 1.8 (cervix 2 cm rule); 1.16 (misoprostol dose, NICE NG126); 6.1/6.7 (recurrent definition, TORCH); 7.28 (cerclage removal at 36-37 weeks or in labour).
- Ectopic 3.5-3.6 (discriminatory zone, minimum hCG rise); 4.9 ("choriocarcinoma 25%", check source); 7.3-7.10 (NICE size/hCG thresholds).
- Placenta praevia 3.1 (delivery 36-37 weeks).
- Vasa praevia 3.0 (known cases: planned CS 34-36 weeks).
- PIH 1.6 (salt restriction not advised).
- Pre-eclampsia 1.2 (meaning of superimposed PE); 7.38 (uric acid is not a delivery indication).
- Eclampsia 1.13 (antidote: calcium gluconate); 1.22 (BP target 135/85); 1.26 (delivery after stabilising is definitive, not a last resort).
