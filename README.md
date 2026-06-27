# Gurtoy Admin Panel - README

## 🎯 Overview

Production-ready admin panel for **Gurtoy E-commerce Platform**. A modern, secure, and user-friendly interface for managing products, orders, users, and all aspects of the Gurtoy online toy store.

**Live Demo:** https://admin.gurtoy.in (Production)

---

## ✨ Features

### 🛍️ Product Management
- Full CRUD operations for products
- Multi-image upload with drag & drop
- Bulk operations (publish, archive, delete)
- Category management with hierarchy
- SKU and inventory tracking
- Product variants support
- SEO optimization fields
- CSV import/export

### 📦 Order Management
- Real-time order tracking
- Status management workflow
- Partial COD payment handling
- Order details with customer info
- Print invoice functionality
- Order history and analytics
- Bulk status updates
- Export orders to CSV

### 👥 User Management
- User list with advanced filtering
- Role-based access control (Customer, Support, Admin, Super Admin)
- User profile editing
- Order history per user
- KYC status management
- Block/unblock users
- Export user data

### 🎨 Content Management
- Homepage banner management
- Category image uploads
- Drag & drop banner reordering
- Scheduled banner visibility
- Rich text editor for content
- Media library management

### 💰 Coupons & Discounts
- Create percentage and fixed amount coupons
- Set min order requirements
- Usage limits (total & per user)
- Product/category specific coupons
- Coupon analytics
- Enable/disable coupons

### 📊 Analytics & Reporting
- Revenue dashboard
- Top selling products
- Customer insights
- Low stock alerts
- Sales trends charts
- Custom date ranges
- Export reports to CSV

### 🔒 Security & Audit
- Complete audit trail of all actions
- IP address and user agent tracking
- Role-based permissions
- JWT authentication
- Session management
- Audit log viewer with filtering
- Export audit logs

### ⚙️ Settings
- Site configuration
- Shipping rules
- COD settings
- Partial COD configuration
- Tax settings
- Payment gateway config
- Email notifications

---

## 🚀 Tech Stack

- **Framework:** Next.js 15 (Pages Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Headless UI, Heroicons
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Authentication:** Supabase Auth with OTP
- **State Management:** Zustand + React Context
- **Forms:** Zod validation
- **Charts:** Recharts
- **File Upload:** React Dropzone
- **Notifications:** React Hot Toast
- **Rich Text:** TipTap
- **CSV:** csv-parse, csv-stringify
- **Hosting:** Vercel
- **Monitoring:** Sentry (optional)

---

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- Git

### Setup Steps

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd gurtoy/admin_panel
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   
   Create `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://mbukyorzigbsrnllesbs.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
   NEXT_PUBLIC_ADMIN_URL=http://localhost:3001
   NEXT_PUBLIC_MAIN_SITE_URL=http://localhost:3000
   REVALIDATE_SECRET=<your-secret>
   ADMIN_PANEL_SECRET=<your-secret>
   ```

4. **Setup Database**
   
   Run SQL scripts in Supabase SQL Editor:
   ```bash
   # Main database schema
   ../database.sql
   
   # Audit logs table
   CREATE TABLE audit_logs (...);
   ```

5. **Create Admin User**
   ```sql
   -- In Supabase SQL Editor
   UPDATE users 
   SET role = 'super_admin' 
   WHERE email = 'admin@gurtoy.in';
   ```

6. **Run Development Server**
   ```bash
   npm run dev
   ```

7. **Access Admin Panel**
   
   Open http://localhost:3001

---

## 🗂️ Project Structure

```
admin_panel/
├── components/
│   ├── dashboard/          # Dashboard widgets
│   ├── forms/              # Form components
│   ├── layout/             # Layout components
│   ├── tables/             # Data tables
│   └── ui/                 # Reusable UI components
├── lib/
│   ├── supabase-admin.ts   # Supabase client
│   ├── auth-admin.tsx      # Auth context
│   ├── validation.ts       # Zod schemas
│   ├── utils.ts            # Helper functions
│   └── constants.ts        # Constants
├── pages/
│   ├── admin/              # Admin pages
│   │   ├── products/
│   │   ├── orders/
│   │   ├── users/
│   │   ├── categories/
│   │   ├── banners/
│   │   ├── coupons/
│   │   ├── settings/
│   │   ├── analytics/
│   │   └── audit-logs/
│   ├── api/admin/          # API routes
│   ├── _app.tsx
│   ├── _document.tsx
│   ├── index.tsx
│   └── login.tsx
├── styles/
│   └── globals.css
├── types/
│   ├── admin.ts
│   └── database.ts
├── public/
└── [config files]
```

---

## 🔐 Authentication & Authorization

### User Roles

| Role | Permissions |
|------|-------------|
| **Super Admin** | Full access to everything, including settings and user management |
| **Admin** | Can manage products, orders, content. Cannot change roles or payment settings |
| **Support** | Read-only access to orders and users. Can update order status |
| **Customer** | No admin panel access |

### Login Flow

1. Enter admin email
2. Receive 6-digit OTP via email
3. Verify OTP
4. System checks user role
5. If admin role: Grant access
6. If not admin: Show "Access Denied"

---

## 📱 Mobile Responsive

Fully responsive design optimized for:

- **Desktop** (1280px+) - Full sidebar, multi-column layouts
- **Tablet** (768px - 1024px) - Adaptive layouts, drawer sidebar
- **Mobile** (320px - 767px) - Single column, touch-optimized

### Mobile Features
- Collapsible sidebar drawer
- Horizontal scrolling tables
- Touch-friendly buttons (44x44px minimum)
- Full-screen modals
- Swipe gestures
- Optimized images and performance

---

## 🎨 Design System

### Colors
- **Primary:** Orange #FF6B35
- **Secondary:** Cyan #00D9FF
- **Success:** Green #10B981
- **Warning:** Yellow #F59E0B
- **Error:** Red #EF4444
- **Background:** Gray #F9FAFB

### Typography
- **Font:** Inter (system font stack)
- **Headings:** Bold, 2xl - 3xl
- **Body:** Regular, sm - base
- **Labels:** Medium, sm

### Components
Consistent UI library with:
- Buttons (4 variants, 3 sizes)
- Inputs with validation
- Modals (5 sizes)
- Tables with pagination
- Cards and badges
- Toasts and alerts
- Loading skeletons

---

## 🧪 Testing

### Manual Testing
See detailed guide: `PHASE_6_TESTING_GUIDE.md`

### Test Coverage
- ✅ Authentication flows
- ✅ All CRUD operations
- ✅ Bulk operations
- ✅ CSV exports
- ✅ Audit logging
- ✅ Error handling
- ✅ Mobile responsiveness
- ✅ Cross-browser compatibility

### Run Tests
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

---

## 📊 Performance

### Metrics
- **Initial Load:** < 2s
- **Time to Interactive:** < 3s
- **First Contentful Paint:** < 1.5s
- **Lighthouse Score:** 90+

### Optimizations
- Server-side rendering
- Lazy loading components
- Optimized images (WebP)
- Database indexing
- Pagination everywhere
- Debounced search
- Memoized calculations

---

## 🔒 Security

### Authentication
- JWT token-based
- Session management
- Token refresh
- Role verification on every request

### Data Protection
- Row Level Security (RLS) in database
- Service role key server-side only
- SQL injection prevention
- XSS protection
- CSRF protection

### Audit Trail
- All actions logged
- User ID, IP address, user agent tracked
- Change history (before/after)
- Immutable logs

---

## 🚀 Deployment

### Vercel Deployment

1. **Connect Repository**
   ```bash
   vercel link
   ```

2. **Configure Environment Variables**
   - Add all env vars in Vercel dashboard
   - Mark sensitive vars as "Secret"

3. **Deploy**
   ```bash
   vercel --prod
   ```

See detailed guide: `DEPLOYMENT_CHECKLIST.md`

---

## 📚 Documentation

- **Phase 1:** Foundation & Layout
- **Phase 2:** Products Management
- **Phase 3:** Orders Management
- **Phase 4:** Content Management (Banners, Coupons)
- **Phase 5:** Users & Analytics
- **Phase 6:** Polish & Testing
- **Testing Guide:** PHASE_6_TESTING_GUIDE.md
- **Deployment:** DEPLOYMENT_CHECKLIST.md
- **Admin Guide:** guide.txt

---

## 🐛 Troubleshooting

### Common Issues

**Issue:** "Access Denied" after login
- **Solution:** Check user role in database. Must be 'admin' or 'super_admin'

**Issue:** Images not uploading
- **Solution:** Verify Supabase storage bucket exists and RLS policies are set

**Issue:** "Session Expired" error
- **Solution:** Clear cookies and login again. Check token expiry settings

**Issue:** Bulk operations failing
- **Solution:** Check network, verify authentication, review console errors

**Issue:** CSV export not downloading
- **Solution:** Disable popup blockers, check browser console for errors

---

## 🤝 Contributing

### Development Workflow

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Create pull request
5. Code review
6. Merge to main

### Code Standards

- TypeScript strict mode
- ESLint + Prettier
- Meaningful commit messages
- Comment complex logic
- Update documentation

---

## 📞 Support

### For Technical Issues
- Check documentation first
- Review error logs
- Search existing issues
- Create detailed bug report

### For Feature Requests
- Describe use case
- Provide mockups if possible
- Explain business value

---

## 📄 License

Proprietary - Gurtoy E-commerce Platform

---

## 🎉 Acknowledgments

Built with:
- Next.js by Vercel
- Supabase
- Tailwind CSS
- Headless UI
- And many other open-source libraries

---

## 📈 Roadmap

### Planned Features
- [ ] Advanced analytics dashboards
- [ ] Inventory forecasting
- [ ] Automated email campaigns
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Custom role creation
- [ ] API rate limiting dashboard
- [ ] Two-factor authentication (2FA)
- [ ] Dark mode

---

## 🔗 Links

- **Production:** https://admin.gurtoy.in
- **Main Site:** https://gurtoy.in
- **Supabase:** https://app.supabase.com
- **Vercel:** https://vercel.com

---

**Version:** 1.0.0
**Last Updated:** November 24, 2025
**Status:** ✅ Production Ready

---

Made with ❤️ for Gurtoy

