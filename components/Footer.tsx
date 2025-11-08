export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">TeacherKhuji</h3>
            <p className="text-sm">
              Find verified teachers across Bangladesh for any subject and class.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a className="hover:text-white" href="/search">Find a Teacher</a>
              </li>
              <li>
                <a className="hover:text-white" href="/auth/signup">Become a Teacher</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <p className="text-sm">
              Have questions? Reach out to us and we'll help you find the perfect teacher.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>
            &copy; {currentYear} TeacherKhuji. All rights reserved. Made with ❤️ for better education.
          </p>
        </div>
      </div>
    </footer>
  );
}
