
# AutoAppeal Quality Assurance Plan

## 1. PHI Safety Verification (Critical)
- [ ] **Test:** Intercept network traffic during processing.
- [ ] **Expected:** Ensure PHI is transmitted ONLY to the processing server action (encrypted) and Phaxio endpoint.
- [ ] **Test:** Check Supabase Dashboard after a successful fax.
- [ ] **Expected:** `appeals` table must NOT contain any names, DOBs, or snippets of clinical notes.

## 2. Policy Grounding & Search
- [ ] **Test:** Generate an appeal for "UHC Physical Therapy Denial".
- [ ] **Expected:** AI citations should include real UnitedHealthcare medical policy URLs or reference IDs.
- [ ] **Test:** Verify "Cited Sources" link externally and are relevant to the denial code.

## 3. Visual Purge Animation (UX Trust)
- [ ] **Test:** Execute "Transmit Fax".
- [ ] **Expected:** "Shredder" overlay must trigger, lasting at least 1000ms to allow user cognitive processing of the "purge" event.
- [ ] **Test:** Verify state variables (`editedAppealText`, `denialFile`) are null *immediately* after the shredder finishes.

## 4. Transmission & Fault Tolerance
- [ ] **Test:** Disconnect internet during "Execute & Send Fax" step.
- [ ] **Expected:** UI shows "Local Connection Error," allows retry without re-generating text.
- [ ] **Test:** Simulated Phaxio 402 (Insufficient Funds) or 500 error.
- [ ] **Expected:** Status updates to `fax_failed` in DB; user notified to check billing.

## 5. Analytics & ROI
- [ ] **Test:** Verify recovered amounts sum correctly in the "ROI Analytics" tab.
- [ ] **Expected:** Chart should reflect actual transmission history from the session storage ledger.
