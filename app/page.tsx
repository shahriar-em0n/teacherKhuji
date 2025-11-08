export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900">
              Find Your Perfect Teacher
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with qualified, verified teachers for all subjects and classes across Bangladesh.
              Learn online or in-person.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <a href="/search" className="btn btn-primary w-full sm:w-auto px-6 py-3 text-base sm:text-lg">
                Find a Teacher
              </a>
              <a href="/auth/signup" className="btn btn-secondary w-full sm:w-auto px-6 py-3 text-base sm:text-lg">
                Become a Teacher
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why TeacherKhuji - Feature Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12">Why TeacherKhuji?</h2>
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {[
              { title: 'Verified Teachers', desc: 'All teachers are verified to ensure quality education for your children.', icon: '✓' },
              { title: 'All Subjects & Classes', desc: 'From Class 1 to University level, find teachers for any subject.', icon: '📚' },
              { title: 'Online & In-Person', desc: 'Choose between online tutoring or in-person home tuition.', icon: '💻' },
              { title: 'Transparent Pricing', desc: 'See hourly rates upfront with no hidden fees.', icon: '💰' },
              { title: 'Easy Contact', desc: 'Connect directly with teachers via WhatsApp or phone.', icon: '☎️' },
              { title: 'Nationwide Coverage', desc: 'Find teachers in your city or learn online from anywhere.', icon: '🌍' },
            ].map((f) => (
              <div key={f.title} className="card h-full hover:shadow-xl transition-shadow">
                <div className="text-3xl sm:text-4xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-lg sm:text-xl mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 sm:py-16 lg:py-20 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold">T</div>
            <span className="font-semibold">TeacherKhuji</span>
            <span className="text-sm text-gray-500 ml-auto hidden sm:block">Home • Find Teachers</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { n: 1, t: 'Search for Teachers', d: 'Use filters to find teachers by subject, class, location, and more.' },
              { n: 2, t: 'View Profiles', d: 'Check teacher qualifications, experience, ratings, and hourly rates.' },
              { n: 3, t: 'Contact & Learn', d: 'Send a contact request and start your learning journey.' },
            ].map((s) => (
              <div key={s.n} className="card text-center hover:shadow-xl transition-shadow">
                <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl sm:text-2xl font-bold mb-4">
                  {s.n}
                </div>
                <h3 className="font-semibold text-lg sm:text-xl mb-2">{s.t}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-700 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">Are You a Teacher?</h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-8">
            Join our platform and connect with students looking for quality education. Create your profile in minutes and start teaching today.
          </p>
          <a href="/auth/signup" className="btn bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 text-base sm:text-lg inline-block">Create Teacher Profile</a>
        </div>
      </section>
    </div>
  );
}
