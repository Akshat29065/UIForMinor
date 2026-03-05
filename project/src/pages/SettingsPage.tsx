import { Volume2, Bell, Lock, User, Palette, Globe } from 'lucide-react';

export default function SettingsPage() {
  const settingsSections = [
    {
      title: 'Account',
      icon: User,
      settings: [
        { label: 'Username', value: 'ryan.azhari' },
        { label: 'Email', value: 'ryan.azhari@mytones.com' },
        { label: 'Password', value: '••••••••' },
      ],
    },
    {
      title: 'Playback',
      icon: Volume2,
      settings: [
        { label: 'Audio Quality', value: 'High (320kbps)' },
        { label: 'Crossfade', value: 'Enabled' },
        { label: 'Normalize Volume', value: 'On' },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      settings: [
        { label: 'New Releases', value: 'Enabled' },
        { label: 'Playlist Updates', value: 'Enabled' },
        { label: 'Email Notifications', value: 'Disabled' },
      ],
    },
    {
      title: 'Privacy',
      icon: Lock,
      settings: [
        { label: 'Private Session', value: 'Off' },
        { label: 'Show Profile', value: 'Public' },
        { label: 'Listening Activity', value: 'Visible' },
      ],
    },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-4xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Settings</h1>
          <p className="text-zinc-400">Customize your experience</p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10 hover:ring-white/20 transition-all duration-300"
            >
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-5">
                <section.icon className="w-6 h-6 text-accent" />
                <h2 className="text-xl font-bold text-white">{section.title}</h2>
              </div>

              {/* Settings List */}
              <div className="space-y-4">
                {section.settings.map((setting, settingIndex) => (
                  <div
                    key={settingIndex}
                    className="flex justify-between items-center py-3 border-b border-white/10 last:border-0"
                  >
                    <span className="text-zinc-400">{setting.label}</span>
                    <button className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all duration-300 text-sm font-medium">
                      {setting.value}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Additional Options */}
          <div className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10">
            <div className="flex items-center gap-3 mb-5">
              <Palette className="w-6 h-6 text-accent" />
              <h2 className="text-xl font-bold text-white">Appearance</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-zinc-400">Theme</span>
                <button className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all duration-300 text-sm font-medium">
                  Dark
                </button>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-zinc-400">Accent Color</span>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-accent rounded-full ring-2 ring-white/20"></div>
                  <span className="text-sm text-zinc-400">Purple</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10">
            <div className="flex items-center gap-3 mb-5">
              <Globe className="w-6 h-6 text-accent" />
              <h2 className="text-xl font-bold text-white">Language & Region</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-zinc-400">Language</span>
                <button className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all duration-300 text-sm font-medium">
                  English
                </button>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-zinc-400">Country/Region</span>
                <button className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all duration-300 text-sm font-medium">
                  United States
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
