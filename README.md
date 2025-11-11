# h100 Restaurant Website

A modern, full-stack restaurant website built with Next.js, featuring a contemporary design, admin panel, and comprehensive menu management system.

## 🌟 Features

### Public Website
- **Responsive Design**: Mobile-first approach with elegant desktop layouts
- **Theme Support**: Light, dark, and system theme modes
- **Menu Pages**: Dedicated pages for Fish, Drinks, and full Menu
- **Contact Page**: Easy-to-find contact information and location
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

### Admin Panel
- **Secure Authentication**: Email/password login with Supabase Auth
- **Menu Management**: Full CRUD operations for menu items and categories
- **Rich Forms**: Detailed forms with allergen tracking and dietary information
- **Image Support**: Menu item image management
- **Availability Control**: Toggle menu items on/off
- **Category Management**: Organize menu items by categories

### Technical Features
- **Database**: Supabase PostgreSQL with Row Level Security (RLS)
- **Authentication**: Secure admin authentication with email verification
- **Theme System**: Complete light/dark mode with system preference detection
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: shadcn/ui components with Tailwind CSS
- **Performance**: Optimized with Next.js App Router and server components

<!-- ## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd h100-restaurant
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   Copy `.env.example` to `.env.local` and fill in your values:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

4. **Set up Supabase**
   - Create a new Supabase project
   - Run the SQL scripts in the `scripts/` folder in order:
     - `001_create_categories.sql`
     - `002_create_menu_items.sql` 
     - `003_create_admin_profiles.sql`
     - `004_seed_sample_data.sql`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin panel pages
│   ├── auth/              # Authentication pages
│   ├── contact/           # Contact page
│   ├── drink/             # Drinks menu page
│   ├── fish/              # Fish menu page
│   ├── menu/              # Full menu page
│   └── page.tsx           # Homepage
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   ├── admin-layout.tsx  # Admin panel layout
│   ├── navigation.tsx    # Main navigation
│   ├── theme-toggle.tsx  # Theme switcher
│   └── ...
├── lib/                  # Utility functions and configurations
│   └── supabase/         # Supabase client configurations
├── scripts/              # Database setup scripts
└── styles/               # Global styles
\`\`\`

## 🎨 Design System

### Colors
- **Primary**: Stone and amber color palette
- **Theme Support**: Automatic light/dark mode switching
- **Accessibility**: WCAG AA compliant contrast ratios

### Typography
- **Fonts**: Geist Sans and Geist Mono
- **Hierarchy**: Clear typographic scale
- **Responsive**: Fluid typography that scales with screen size

## 🔐 Admin Access

### Creating Admin Users
1. Navigate to `/auth/signup`
2. Register with email and password
3. Verify email address
4. Access admin panel at `/admin`

### Admin Features
- **Dashboard**: Overview of menu items and categories
- **Menu Items**: Add, edit, delete, and manage menu items
- **Categories**: Organize menu items by categories
- **Allergen Tracking**: Mark items with allergen information
- **Dietary Information**: Vegetarian, vegan, gluten-free labels

## 🗄️ Database Schema

### Categories Table
- `id`: UUID primary key
- `name`: Category name (e.g., "Fish", "Drinks")
- `description`: Category description
- `display_order`: Sort order
- `is_active`: Visibility toggle

### Menu Items Table
- `id`: UUID primary key
- `category_id`: Foreign key to categories
- `name`: Item name
- `description`: Item description
- `price`: Decimal price
- `image_url`: Optional image URL
- `allergens`: JSON array of allergens
- `dietary_info`: JSON array of dietary labels
- `is_available`: Availability toggle

### Admin Profiles Table
- `id`: UUID primary key (linked to auth.users)
- `email`: Admin email
- `full_name`: Admin display name
- `role`: Admin role (default: 'admin')

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Environment Variables
See `.env.example` for required variables:
- Supabase URL and keys
- Site URL for authentication redirects

## 🛠️ Development

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Configured with Next.js rules
- **Prettier**: Code formatting (if configured)

## 📱 Mobile Support

The website is fully responsive and optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🔒 Security

- **Row Level Security**: Database-level security policies
- **Authentication**: Secure email/password with Supabase Auth
- **HTTPS**: SSL/TLS encryption in production
- **Input Validation**: Form validation and sanitization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please contact the development team or create an issue in the repository. -->
