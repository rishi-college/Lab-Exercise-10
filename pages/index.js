// pages/index.js
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 flex items-center justify-center">
      <div className="max-w-5xl text-center">
        <h1 className="text-5xl font-extrabold text-purple-700 drop-shadow-lg mb-6">
          💼 Welcome to Student Freelancer Workplace
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          Connect with clients, showcase your skills, and manage your freelancing projects with ease.
        </p>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-300">
          <img
            src="/cup.jpg"
            alt="Freelancing Success"
            className="w-full h-[450px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}
