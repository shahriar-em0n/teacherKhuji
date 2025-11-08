# Manual QA Checklist for TeacherKhuji

Complete this checklist before marking the application as production-ready.

## 🧪 Testing Environment

- [ ] Test on fresh Supabase project (not development database)
- [ ] All environment variables properly configured
- [ ] Clear browser cache before testing
- [ ] Test with different user accounts

**Date:** _______________
**Tester:** _______________
**Environment:** [ ] Local [ ] Staging [ ] Production

---

## 1️⃣ Authentication Flow

### Sign Up
- [ ] Navigate to `/auth/signup`
- [ ] Submit form with empty fields → Shows validation errors
- [ ] Enter invalid email (e.g., "notanemail") → Shows email validation error
- [ ] Enter weak password (< 6 chars) → Shows password validation error
- [ ] Enter mismatched passwords → Shows password mismatch error
- [ ] Enter valid credentials → Successfully creates account
- [ ] Verify user created in Supabase Auth → Users table
- [ ] Verify profile created in `profiles` table
- [ ] Redirects to `/teacher/profile/create`

### Sign In
- [ ] Navigate to `/auth/signin`
- [ ] Submit form with empty fields → Shows validation errors
- [ ] Enter wrong email → Shows error message
- [ ] Enter wrong password → Shows error message
- [ ] Enter correct credentials → Successfully signs in
- [ ] Redirects to `/teacher/profile` (or `/teacher/profile/create` if no profile)
- [ ] User session persists on page reload

### Sign Out
- [ ] Click "Sign Out" button in header
- [ ] Session cleared
- [ ] Redirects to homepage
- [ ] Protected pages redirect to sign-in

**Notes:** _______________________________________________

---

## 2️⃣ Teacher Profile Creation

### Form Validation (Client-Side)
- [ ] Navigate to `/teacher/profile/create` (must be signed in)
- [ ] Submit empty form → Shows all required field errors
- [ ] Enter display name < 2 chars → Shows error
- [ ] Enter display name > 100 chars → Shows error
- [ ] Enter about text > 2000 chars → Shows error
- [ ] Select no subjects → Shows error
- [ ] Select no classes → Shows error
- [ ] Enter invalid phone number (e.g., "123") → Shows error
- [ ] Enter negative experience years → Shows error
- [ ] Enter negative hourly rate → Shows error

### Profile Photo Upload
- [ ] Select file > 5MB → Shows size error
- [ ] Select non-image file (PDF, DOCX) → Shows type error
- [ ] Select valid JPEG → Shows preview
- [ ] Select valid PNG → Shows preview
- [ ] Select valid WebP → Shows preview
- [ ] Upload progress indicator appears during upload

### Successful Profile Creation
- [ ] Fill all required fields with valid data
- [ ] Select at least one subject
- [ ] Select at least one class
- [ ] Upload valid profile photo
- [ ] Submit form → Shows "Creating Profile..." loader
- [ ] Redirects to `/teacher/profile` after success
- [ ] Profile appears in Supabase `teacher_profiles` table
- [ ] Photo uploaded to `profile-photos` bucket
- [ ] `is_verified` = false by default
- [ ] `is_active` = true by default

### Edge Cases
- [ ] Try creating second profile → Shows error (one profile per user)
- [ ] Navigate away during upload → Properly cancels

**Notes:** _______________________________________________

---

## 3️⃣ Teacher Profile Management

### View Profile
- [ ] Navigate to `/teacher/profile`
- [ ] Display name shown correctly
- [ ] Profile photo displayed (or placeholder if none)
- [ ] About text shown with formatting preserved
- [ ] Experience years shown
- [ ] Subjects displayed as badges
- [ ] Classes displayed as badges
- [ ] City and country shown
- [ ] Hourly rate shown
- [ ] WhatsApp number shown
- [ ] Online status shown
- [ ] Verification badge shows "Pending Verification"
- [ ] Active badge shows "Active"

### Edit Profile
- [ ] Click "Edit Profile" button
- [ ] Redirects to `/teacher/profile/edit`
- [ ] Form pre-filled with existing data
- [ ] Subjects checkboxes reflect current selections
- [ ] Classes checkboxes reflect current selections
- [ ] Can update display name → Saves successfully
- [ ] Can update about text → Saves successfully
- [ ] Can change subjects → Saves successfully
- [ ] Can change classes → Saves successfully
- [ ] Can upload new photo → Replaces old photo
- [ ] Can update phone number → Saves successfully
- [ ] Cannot change `is_verified` field (admin only)
- [ ] Cannot change `is_active` field (admin only)
- [ ] Click "Cancel" → Returns to view profile without saving
- [ ] Submit changes → Shows "Saving..." loader
- [ ] Redirects to `/teacher/profile` after save

**Notes:** _______________________________________________

---

## 4️⃣ Search Functionality

### Search Page Load
- [ ] Navigate to `/search`
- [ ] Page loads without errors
- [ ] Search form visible
- [ ] Filter dropdowns populated with correct options
- [ ] Initial search performed (shows all active teachers)

### Text Search
- [ ] Enter teacher name → Returns matching teachers
- [ ] Enter subject keyword → Returns relevant results
- [ ] Enter partial name → Returns matching teachers
- [ ] Enter nonsense text → Shows "No teachers found"
- [ ] Clear search box → Shows all teachers again

### Filters
- [ ] Select subject filter → Shows only teachers with that subject
- [ ] Select class filter → Shows only teachers with that class
- [ ] Select city filter → Shows only teachers in that city
- [ ] Check "Online tutoring available" → Shows only online teachers
- [ ] Check "Verified teachers only" → Shows only verified teachers
- [ ] Combine multiple filters → Shows intersection of results
- [ ] Click "Clear all filters" → Resets all filters

### Results Display
- [ ] Teacher cards show all information:
  - [ ] Profile photo (or placeholder)
  - [ ] Display name
  - [ ] Verified badge (if verified)
  - [ ] Online badge (if online)
  - [ ] City/location
  - [ ] Experience years
  - [ ] Hourly rate
  - [ ] About text (truncated)
  - [ ] First 3 subjects
  - [ ] "+X more" if > 3 subjects
- [ ] "View Profile" button works
- [ ] WhatsApp button (if available) opens WhatsApp
- [ ] Results count shown correctly

### Pagination
- [ ] If > 20 results, pagination appears
- [ ] Click "Next" → Shows next page
- [ ] Click "Previous" → Shows previous page
- [ ] Click page number → Jumps to that page
- [ ] Pagination shows ellipsis for large page counts
- [ ] Current page highlighted
- [ ] Scroll to top when changing pages

### Edge Cases
- [ ] No results → Shows helpful message
- [ ] Exactly 20 results → No pagination
- [ ] 21 results → Shows pagination with 2 pages
- [ ] Filter changes reset to page 1

**Notes:** _______________________________________________

---

## 5️⃣ Teacher Detail Page

### Page Load
- [ ] Navigate to `/teachers/[id]` from search results
- [ ] Page loads without errors
- [ ] All teacher information displayed:
  - [ ] Profile photo (or large placeholder)
  - [ ] Display name
  - [ ] Verified badge
  - [ ] Online badge
  - [ ] Location
  - [ ] Experience
  - [ ] Hourly rate (highlighted)
  - [ ] Full about text
  - [ ] All subjects
  - [ ] All classes
  - [ ] Teaching mode (online/in-person)
  - [ ] WhatsApp number (if provided)

### Contact Features
- [ ] WhatsApp button visible (if teacher has WhatsApp)
- [ ] WhatsApp button opens correct URL
- [ ] Contact form visible in sidebar
- [ ] Contact form sticky on scroll

### Invalid Teacher ID
- [ ] Navigate to `/teachers/invalid-id` → Shows error
- [ ] Navigate to `/teachers/[inactive-teacher-id]` → Shows error
- [ ] Error page has "Back to Search" button

**Notes:** _______________________________________________

---

## 6️⃣ Contact Request System

### Form Validation
- [ ] Submit empty form → Shows all required field errors
- [ ] Enter student name < 2 chars → Shows error
- [ ] Enter student name > 100 chars → Shows error
- [ ] Enter invalid phone number → Shows error
- [ ] Enter message > 1000 chars → Shows error
- [ ] Fill valid data → No validation errors

### Successful Submission
- [ ] Fill form with valid data
- [ ] Click "Send Contact Request" → Shows "Sending..." loader
- [ ] Success message appears
- [ ] Form cleared after success
- [ ] Contact request appears in `contact_requests` table
- [ ] Phone number normalized in database
- [ ] Timestamp recorded correctly

### Rate Limiting
- [ ] Submit first request → Success
- [ ] Submit second request with same phone to same teacher → Error
- [ ] Error message mentions 24-hour wait period
- [ ] Status code 429 (Too Many Requests)
- [ ] Can contact different teacher with same phone → Success
- [ ] Wait 24+ hours → Can contact same teacher again

### Edge Cases
- [ ] Submit request to inactive teacher → Shows error
- [ ] Submit request to non-existent teacher → Shows error

**Notes:** _______________________________________________

---

## 7️⃣ Admin Dashboard

### Access Control
- [ ] Regular user navigates to `/admin` → Redirected to home
- [ ] Unauthenticated user navigates to `/admin` → Redirected to sign-in
- [ ] Admin user navigates to `/admin` → Page loads
- [ ] Admin user sees "Admin" link in navigation
- [ ] Non-admin user does NOT see "Admin" link

### Dashboard Display
- [ ] Teachers list loads
- [ ] All teachers shown by default
- [ ] Each teacher card shows:
  - [ ] Profile photo
  - [ ] Display name
  - [ ] Verification status
  - [ ] Active status
  - [ ] City
  - [ ] Subjects
  - [ ] Classes
  - [ ] WhatsApp number
  - [ ] Action buttons

### Filters
- [ ] Click "All Teachers" → Shows all teachers
- [ ] Click "Unverified" → Shows only unverified
- [ ] Click "Verified" → Shows only verified
- [ ] Filter count updates correctly

### Verify/Unverify
- [ ] Click "Verify" on unverified teacher → Changes to verified
- [ ] Badge updates to "✓ Verified"
- [ ] Button changes to "Unverify"
- [ ] Record updated in database
- [ ] Click "Unverify" on verified teacher → Changes to unverified
- [ ] Badge updates to "Pending Verification"

### Activate/Deactivate
- [ ] Click "Deactivate" on active teacher → Changes to inactive
- [ ] Badge updates to "Inactive"
- [ ] Button changes to "Activate"
- [ ] Teacher no longer appears in public search
- [ ] Click "Activate" on inactive teacher → Changes to active
- [ ] Badge updates to "Active"
- [ ] Teacher appears in public search again

### Delete
- [ ] Click "Delete" → Shows confirmation dialog
- [ ] Click "Cancel" in dialog → No deletion
- [ ] Click "OK" in dialog → Teacher deleted
- [ ] Teacher removed from list
- [ ] Record deleted from database
- [ ] Cascade deletes contact requests (if any)

### Error Handling
- [ ] Network error during action → Shows error message
- [ ] Invalid teacher ID → Shows error
- [ ] Non-admin tries API directly → 403 Forbidden

**Notes:** _______________________________________________

---

## 8️⃣ Responsive Design

### Mobile (320px - 767px)
- [ ] Homepage readable and usable
- [ ] Navigation menu collapses to hamburger
- [ ] Hamburger menu opens/closes correctly
- [ ] Sign up form usable
- [ ] Sign in form usable
- [ ] Create profile form usable
- [ ] All input fields accessible
- [ ] Checkboxes for subjects/classes scrollable
- [ ] Search page usable
- [ ] Filter dropdowns work
- [ ] Teacher cards stack vertically
- [ ] Teacher detail page readable
- [ ] Contact form usable
- [ ] Admin dashboard usable
- [ ] Action buttons accessible

### Tablet (768px - 1023px)
- [ ] All pages use available space efficiently
- [ ] Teacher cards show 2 columns
- [ ] Forms use appropriate width
- [ ] Navigation shows full menu

### Desktop (1024px+)
- [ ] All pages centered with max-width
- [ ] Teacher cards show 3 columns
- [ ] Forms comfortable to fill
- [ ] Plenty of whitespace

### Touch Interactions
- [ ] All buttons tappable (44px+ touch target)
- [ ] Checkboxes easy to select
- [ ] Dropdowns work on mobile
- [ ] No hover-only interactions

**Notes:** _______________________________________________

---

## 9️⃣ Browser Compatibility

### Chrome/Chromium (Latest)
- [ ] All features work
- [ ] No console errors
- [ ] No visual glitches

### Firefox (Latest)
- [ ] All features work
- [ ] No console errors
- [ ] No visual glitches

### Safari (Latest)
- [ ] All features work
- [ ] No console errors
- [ ] No visual glitches
- [ ] Date inputs work correctly

### Edge (Latest)
- [ ] All features work
- [ ] No console errors
- [ ] No visual glitches

### Mobile Browsers
- [ ] iOS Safari works correctly
- [ ] Chrome Mobile works correctly
- [ ] Samsung Internet works correctly

**Notes:** _______________________________________________

---

## 🔟 Security Testing

### Authentication
- [ ] Cannot access protected routes without sign-in
- [ ] Session expires appropriately
- [ ] Tokens not visible in localStorage (Supabase handles this)
- [ ] HTTPS enabled in production

### Authorization
- [ ] Teacher can only edit own profile
- [ ] Teacher cannot change `is_verified` or `is_active`
- [ ] Non-admin cannot access admin APIs
- [ ] Admin APIs return 403 for non-admins

### Input Validation
- [ ] XSS attempt in text fields sanitized
- [ ] Script tags in about/message not executed
- [ ] SQL injection prevented (Supabase handles this)
- [ ] File upload validates type and size

### API Security
- [ ] Service role key not visible in browser DevTools
- [ ] Service role key not in client bundle
- [ ] API routes validate input server-side
- [ ] Rate limiting prevents spam

### Headers
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options: DENY
- [ ] X-XSS-Protection present
- [ ] Referrer-Policy present

**Notes:** _______________________________________________

---

## 1️⃣1️⃣ Performance Testing

### Page Load Times
- [ ] Homepage loads in < 3 seconds
- [ ] Search page loads in < 3 seconds
- [ ] Teacher detail page loads in < 3 seconds
- [ ] Profile pages load in < 3 seconds

### Lighthouse Scores
Run Lighthouse in Chrome DevTools:
- [ ] Performance: _____ / 100 (target: > 80)
- [ ] Accessibility: _____ / 100 (target: > 90)
- [ ] Best Practices: _____ / 100 (target: > 90)
- [ ] SEO: _____ / 100 (target: > 90)

### Network
- [ ] Images load progressively
- [ ] No unnecessary requests
- [ ] API responses cached appropriately
- [ ] Bundle size reasonable (< 500KB first load)

**Notes:** _______________________________________________

---

## 1️⃣2️⃣ Data Integrity

### Database
- [ ] All tables created correctly
- [ ] Indexes present on foreign keys
- [ ] GIN indexes on array columns
- [ ] Full-text search index created
- [ ] Triggers functioning (profile creation)

### RLS Policies
- [ ] Users can only see own profile
- [ ] Users can only edit own profile
- [ ] Anyone can view active teachers
- [ ] Teachers cannot change verification status
- [ ] Contact requests insertable by anyone
- [ ] Admins can view admins table

### Data Validation
- [ ] Invalid data rejected at database level
- [ ] Check constraints enforced
- [ ] Foreign key constraints enforced
- [ ] NOT NULL constraints enforced

**Notes:** _______________________________________________

---

## 1️⃣3️⃣ Error Handling

### User-Friendly Errors
- [ ] Network errors show helpful message
- [ ] 404 pages show "Not Found" with navigation
- [ ] 500 errors caught and displayed
- [ ] Form errors clear and actionable

### Edge Cases
- [ ] Slow network doesn't break UI
- [ ] Offline mode shows appropriate error
- [ ] Concurrent edits handled gracefully
- [ ] Browser back button works correctly

**Notes:** _______________________________________________

---

## ✅ Final Checks

- [ ] All features tested and working
- [ ] No critical bugs found
- [ ] Performance acceptable
- [ ] Security verified
- [ ] Documentation complete
- [ ] Ready for production deployment

**Overall Assessment:** [ ] Pass [ ] Fail

**Critical Issues Found:** _______________________________________________

**Minor Issues Found:** _______________________________________________

**Recommendations:** _______________________________________________

---

**Tested By:** _______________
**Date:** _______________
**Sign-off:** _______________
