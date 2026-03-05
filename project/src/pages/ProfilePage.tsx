export default function ProfilePage() {
  const userInfo = {
    name: 'Ryan Azhari',
    email: 'ryan.azhari@mytones.com',
    memberSince: 'January 2024',
    plan: 'Premium',
  };

  const stats = [
    { label: 'Playlists Created', value: '12' },
    { label: 'Songs Liked', value: '284' },
    { label: 'Following', value: '45' },
    { label: 'Followers', value: '128' },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-4xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Profile</h1>
          <p className="text-zinc-400">Manage your account settings and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white/5 rounded-2xl p-8 ring-1 ring-white/10 mb-8">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-accent rounded-full ring-4 ring-accent/20 flex-shrink-0"></div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">{userInfo.name}</h2>
              <p className="text-zinc-400 mb-1">{userInfo.email}</p>
              <div className="flex items-center gap-3 mt-3">
                <span className="px-3 py-1 bg-accent/20 text-accent text-sm font-semibold rounded-full ring-1 ring-accent/30">
                  {userInfo.plan}
                </span>
                <span className="text-sm text-zinc-500">Member since {userInfo.memberSince}</span>
              </div>
            </div>

            {/* Edit Button */}
            <button className="px-6 py-2.5 bg-accent hover:bg-accent/90 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 active:scale-95">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Account Settings */}
        <div className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10">
          <h3 className="text-xl font-bold text-white mb-4">Account Information</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <span className="text-zinc-400">Email Address</span>
              <span className="text-white">{userInfo.email}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <span className="text-zinc-400">Subscription Plan</span>
              <span className="text-accent font-semibold">{userInfo.plan}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-zinc-400">Account Status</span>
              <span className="text-green-500 font-semibold">Active</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
