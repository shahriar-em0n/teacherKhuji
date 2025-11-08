# TeacherKhuji - Find Your Perfect Teacher 🎓

A modern education platform connecting students with qualified teachers across Bangladesh. Built with Next.js, Supabase, and TailwindCSS.

## ✨ Features

- **Role-Based Access Control**: Separate interfaces for Teachers and Students
- **Teacher Profiles**: Comprehensive profiles with subjects, experience, and pricing
- **Smart Search**: Filter by subject, class, location, and availability
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Authentication**: Email and Google OAuth support
- **Real-time Contact**: Direct WhatsApp integration

## 🚀 Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Database**: Supabase (PostgreSQL)
- **Styling**: TailwindCSS
- **Authentication**: Supabase Auth
- **Language**: TypeScript
- **Testing**: Jest, Playwright

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/teacher-khuji.git
   cd teacher-khuji
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run database migrations**
   
   Execute the SQL files in `supabase/` folder in your Supabase SQL editor:
   - `schema.sql` - Main database schema
   - `policies.sql` - Row-level security policies
   - `add-user-roles.sql` - User role system

5. **Start development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## 🎯 User Roles

### Teacher
- Create and manage teaching profile
- Set subjects, classes, and hourly rates
- Receive contact requests from students
- View profile statistics

### Student
- Search for teachers by multiple criteria
- View detailed teacher profiles
- Send contact requests
- Connect via WhatsApp

## 📱 Responsive Design

Fully optimized for:
- 📱 Mobile (375px+)
- 📲 Tablet (768px+)
- 💻 Desktop (1024px+)

## 📖 Documentation

- `ROLE_BASED_IMPLEMENTATION.md` - Technical implementation details
- `SETUP_INSTRUCTIONS.md` - Detailed setup guide
- `IMPLEMENTATION_SUMMARY.txt` - Overview and checklist

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run E2E tests
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

```bash
npm run build
vercel --prod
```

### Manual Deployment

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
teacher-khuji/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   ├── search/            # Teacher search
│   ├── teacher/           # Teacher profile pages
│   └── api/               # API routes
├── components/            # React components
├── lib/                   # Utilities and helpers
├── supabase/             # Database migrations
└── public/               # Static assets
```

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name - [@your_twitter](https://twitter.com/your_twitter)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend infrastructure
- TailwindCSS for the styling system

## 📞 Support

For support, email your_email@example.com or open an issue.

---

**Made with ❤️ for the education community in Bangladesh**
