# Roadmap

## Phase 1 — MVP (Current)

**Goal:** Build a working product with core OKR tracking functionality for a single CS team.

**Timeline:** 4–6 weeks (solo developer)

### Milestone 1: Project Setup (Week 1)
- [ ] Initialize Next.js + TypeScript project
- [ ] Configure Tailwind CSS
- [ ] Set up Supabase project and apply database schema
- [ ] Configure Supabase Auth (email/password)
- [ ] Deploy skeleton app to Vercel

### Milestone 2: Core Data Layer (Week 2)
- [ ] Implement API routes for objectives (CRUD)
- [ ] Implement API routes for key results (CRUD)
- [ ] Implement API routes for progress updates (Create, Read)
- [ ] Seed database with sample data

### Milestone 3: Employee Experience (Week 3)
- [ ] Build employee OKR dashboard
- [ ] Build objective creation form
- [ ] Build key result creation form
- [ ] Build progress update modal
- [ ] Implement status calculation logic

### Milestone 4: Manager Experience (Week 4)
- [ ] Build manager team dashboard
- [ ] Implement team-level summary stats
- [ ] Implement employee filter

### Milestone 5: Polish and Launch (Weeks 5–6)
- [ ] Add form validation and error states
- [ ] Add loading states and empty states
- [ ] Responsive design review (desktop + tablet)
- [ ] End-to-end testing of all user flows
- [ ] Fix P0/P1 bugs
- [ ] Launch to pilot team

---

## Phase 2 — Post-MVP Enhancements

**Goal:** Improve depth and team collaboration features based on pilot feedback.

| Feature | Priority |
|---|---|
| Manager comments on key results | High |
| Quarterly OKR archive and history view | High |
| Email / Slack notifications for at-risk objectives | High |
| CSV export of OKR report | Medium |
| OKR templates for common CS roles | Medium |
| Mobile-responsive design improvements | Medium |
| Dark mode | Low |

---

## Phase 3 — Scale

**Goal:** Support multiple teams, company-wide OKR alignment, and integrations.

| Feature | Notes |
|---|---|
| Company-wide OKR alignment view | Top-level objectives that cascade to teams |
| Salesforce / CRM integration | Auto-update KR values from CRM data |
| Google Workspace SSO | Reduce friction for enterprise sign-in |
| Role-based permissions (admin UI) | Self-serve team management |
| API for external integrations | Allow third-party tools to push updates |

---

## Out of Scope (MVP)

- Mobile native app
- Bi-directional integrations with CRMs
- OKR scoring (confidence scores)
- AI-generated OKR suggestions
