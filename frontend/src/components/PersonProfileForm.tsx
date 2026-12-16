'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Save, Upload } from 'lucide-react';

export interface JourneyItem {
  period: string;
  role: string;
  description: string;
}

export interface NewsItem {
  headline: string;
  source: string;
  date: string;
  imageUrl: string;
  articleUrl: string;
}

export interface UpdateItem {
  title: string;
  date: string;
  thumbnailUrl: string;
  locationTag: string;
}

export interface VideoItem {
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedOrgItem {
  name: string;
  type: 'Association' | 'NGO' | 'Social Initiative';
  logoUrl: string;
  profileUrl: string;
}

export default function PersonProfileForm({ slug = 'anand-sahu' }: { slug?: string }) {
  const [savedMsg, setSavedMsg] = useState(false);
  const [step, setStep] = useState(0);

  const STEPS = [
    '1. Basic Info',
    '2. About & Video',
    '3. Stats & Glance',
    '4. Journey',
    '5. Focus & News',
    '6. Updates & Media',
    '7. FAQs & Orgs',
    '8. Social & Verify',
  ];

  // 1. Basic Info
  const [fullName, setFullName] = useState('');
  const [categoryTag, setCategoryTag] = useState('');
  const [tagline, setTagline] = useState('');
  const [location, setLocation] = useState('');
  const [dob, setDob] = useState('');
  const [pincode, setPincode] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');

  // 2. About Section
  const [shortBio, setShortBio] = useState('');
  const [fullBio, setFullBio] = useState('');
  const [featuredVideoTitle, setFeaturedVideoTitle] = useState('');
  const [featuredVideoUrl, setFeaturedVideoUrl] = useState('');
  const [featuredVideoThumb, setFeaturedVideoThumb] = useState('');
  const [featuredVideoDuration, setFeaturedVideoDuration] = useState('');

  // 3. Highlight Stats (4 cards)
  const [statYears, setStatYears] = useState('');
  const [statEvents, setStatEvents] = useState('');
  const [statRecognitions, setStatRecognitions] = useState('');
  const [statInitiatives, setStatInitiatives] = useState('');

  // 4. At a Glance
  const [profession, setProfession] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [education, setEducation] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [keyAreasSummary, setKeyAreasSummary] = useState('');

  // 5. Professional Journey
  const [journey, setJourney] = useState<JourneyItem[]>([
    { period: '', role: '', description: '' },
  ]);

  // 6. Key Focus Areas
  const [focusAreas, setFocusAreas] = useState<string[]>([]);

  // 7. News & Media
  const [news, setNews] = useState<NewsItem[]>([]);

  // 8. Latest Updates
  const [updates, setUpdates] = useState<UpdateItem[]>([]);

  // 9. Photo Gallery
  const [photos, setPhotos] = useState<Array<{ url: string; caption: string }>>([]);

  // 10. Video Gallery
  const [videos, setVideos] = useState<VideoItem[]>([]);

  // 11. FAQs
  const [faqs, setFaqs] = useState<FaqItem[]>([
    { question: '', answer: '' },
  ]);

  // 12. Social Links
  const [youtube, setYoutube] = useState('');
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [twitterX, setTwitterX] = useState('');

  // 13. Related Organizations
  const [relatedOrgs, setRelatedOrgs] = useState<RelatedOrgItem[]>([]);

  // 14 & 15. Verification & About Note
  const [docUrl, setDocUrl] = useState('');
  const [sourceNote, setSourceNote] = useState(
    'This is a BharatBN Professional Profile. Information is compiled from publicly available sources and verified records.',
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const sessionRaw = localStorage.getItem('bharatbn_owner_session');
      if (sessionRaw) {
        const session = JSON.parse(sessionRaw);
        if (session?.name) setFullName(session.name);
      }
      const raw = localStorage.getItem('bharatbn_people_profiles_store');
      if (!raw) return;
      const store = JSON.parse(raw);
      const saved = store?.[slug];
      if (!saved) return;
      if (saved.name) setFullName(saved.name);
      if (saved.badge) setCategoryTag(saved.badge);
      if (saved.role) setTagline(saved.role);
      if (saved.location) setLocation(saved.location);
      if (saved.avatarUrl) setAvatarUrl(saved.avatarUrl);
      if (saved.coverUrl) setCoverUrl(saved.coverUrl);
      if (saved.atAGlance?.websiteUrl) setWebsiteUrl(saved.atAGlance.websiteUrl);
      if (saved.aboutText) setShortBio(saved.aboutText);
      if (saved.fullBio) setFullBio(saved.fullBio);
    } catch {
      // Ignore malformed storage
    }
  }, [slug]);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>, onDone: (dataUrl: string) => void) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type.startsWith('image/')) {
      if (file.type.startsWith('video/')) {
      onDone(URL.createObjectURL(file));
      return;
    }
    const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 480;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            onDone(canvas.toDataURL('image/jpeg', 0.75));
          } else if (typeof reader.result === 'string') {
            onDone(reader.result);
          }
        };
        if (typeof reader.result === 'string') img.src = reader.result;
      };
      reader.readAsDataURL(file);
      return;
    }
    if (file.type.startsWith('video/')) {
      onDone(URL.createObjectURL(file));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onDone(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('bharatbn_people_profiles_store');
        const parsed = raw ? JSON.parse(raw) : {};
        const store = parsed && !Array.isArray(parsed) && typeof parsed === 'object' ? parsed : {};
        const payload = {
          slug,
          name: fullName || slug,
          role: tagline || currentRole || 'Public Figure',
          badge: categoryTag,
          location: location || 'India',
          avatarUrl,
          coverUrl,
          aboutText: shortBio || fullBio,
          fullBio,
          featuredVideo: {
            title: featuredVideoTitle,
            url: featuredVideoUrl,
            thumb: featuredVideoThumb,
            duration: featuredVideoDuration,
          },
          highlights: [
            { label: statYears, sub: 'Public Engagement' },
            { label: statEvents, sub: 'Public Events' },
            { label: statRecognitions, sub: 'Recognitions' },
            { label: statInitiatives, sub: 'Social Initiatives' },
          ],
          atAGlance: { profession, currentRole, education, experienceYears, keyAreasSummary, websiteUrl },
          journey,
          focusAreas,
          news,
          updates,
          photos,
          videos,
          faqs,
          socialLinks: { website: websiteUrl, youtube, facebook, instagram, linkedin, twitter: twitterX },
          relatedOrgs,
          docUrl,
          sourceNote,
        };
        store[slug] = payload;
        localStorage.setItem('bharatbn_people_profiles_store', JSON.stringify(store));

        // Also sync with bharatbn_owner_session so dashboard top banner updates
        const sessRaw = localStorage.getItem('bharatbn_owner_session');
        if (sessRaw) {
          const sess = JSON.parse(sessRaw);
          if (fullName) sess.name = fullName;
          if (location) sess.location = location;
          if (tagline) sess.role = tagline;
          if (avatarUrl) sess.avatarUrl = avatarUrl;
          if (coverUrl) sess.coverUrl = coverUrl;
          localStorage.setItem('bharatbn_owner_session', JSON.stringify(sess));
        }

        window.dispatchEvent(new Event('bharatbn_person_updated'));

        // Persist full 8-step profile to Supabase entities.profile.sections
        if (slug) {
          const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
          const token = localStorage.getItem('bharatbn_auth_token');
          fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({
              name: payload.name,
              profile: {
                headline: payload.role,
                badge: payload.badge,
                location: payload.location,
                aboutText: payload.aboutText,
                avatarUrl: payload.avatarUrl || undefined,
                coverUrl: payload.coverUrl || undefined,
                website: websiteUrl || undefined,
                socialLinks: payload.socialLinks,
                sections: {
                  fullBio,
                  featuredVideo: payload.featuredVideo,
                  highlights: payload.highlights,
                  atAGlance: payload.atAGlance,
                  journey,
                  focusAreas,
                  news,
                  updates,
                  photos,
                  videos,
                  faqs,
                  relatedOrgs,
                  docUrl,
                  sourceNote,
                },
              },
            }),
          }).catch(() => null);
        }

        setSavedMsg(true);
        setTimeout(() => setSavedMsg(false), 3000);
        if (step < STEPS.length - 1) {
          setStep((s) => s + 1);
        }
      } catch (err) {
        console.error('Save failed:', err);
      }
    }
  }

  const strengthPct = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
      {/* Left 280px Sticky Stepper Sidebar */}
      <aside className="lg:sticky lg:top-20 bg-white border border-slate-200 rounded-2xl p-5 space-y-5 shadow-2xs">
        {/* Profile Strength Ring */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
          <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#F1F5F9"
                strokeWidth="3.2"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#EA580C"
                strokeWidth="3.2"
                strokeDasharray={`${strengthPct}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[11px] font-extrabold text-[#0F172A]">{strengthPct}%</span>
          </div>
          <div>
            <div className="text-xs font-extrabold text-[#0F172A]">Profile Strength</div>
            <div className="text-[11px] text-slate-500">Step {step + 1} of {STEPS.length}</div>
          </div>
        </div>

        {/* Vertical Stepper */}
        <nav className="space-y-1.5">
          {STEPS.map((label, idx) => {
            const active = step === idx;
            const done = idx < step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                  active
                    ? 'bg-orange-50 text-[#C2410C] border border-[#EA580C]/40 shadow-2xs'
                    : done
                      ? 'text-slate-700 hover:bg-slate-50 border border-transparent'
                      : 'text-slate-500 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <span className="truncate">{label}</span>
                {done && <span className="text-[10px] font-extrabold text-emerald-600">✓</span>}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right Main Editor Column */}
      <div className="space-y-5">
        {/* Top Sparkline / Quick Stats Strip */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Completion</div>
              <div className="text-base font-extrabold text-[#0F172A]">{strengthPct}%</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-[#C2410C]">Active</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Current Section</div>
              <div className="text-xs font-extrabold text-[#0F172A] truncate max-w-[140px]">{STEPS[step]}</div>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Public Status</div>
              <div className="text-xs font-extrabold text-emerald-700">Live Sync</div>
            </div>
          </div>
        </div>

      {/* 1. Basic Info */}
      {step === 0 && (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-[#0F172A]">1. Basic Info (Header)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name *" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          <select value={categoryTag} onChange={(e) => setCategoryTag(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
            <option value="">Select Category / Role</option>
            <option value="Public Figure">Public Figure</option>
            <option value="Founder & CEO">Founder &amp; CEO</option>
            <option value="Creator & Influencer">Creator &amp; Influencer</option>
            <option value="Business Owner">Business Owner</option>
            <option value="Doctor / Healthcare">Doctor / Healthcare</option>
            <option value="Educator / Coach">Educator / Coach</option>
            <option value="Author / Speaker">Author / Speaker</option>
            <option value="Artist / Performer">Artist / Performer</option>
            <option value="Politician / Leader">Politician / Leader</option>
            <option value="Other">Other</option>
          </select>
          <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="Tagline / Professions (e.g. Nationalist Thinker | Public Speaker)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2" />
          <select value={location} onChange={(e) => setLocation(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
            <option value="">Select Location</option>
            <option value="New Delhi, India">New Delhi, India</option>
            <option value="Mumbai, Maharashtra">Mumbai, Maharashtra</option>
            <option value="Bengaluru, Karnataka">Bengaluru, Karnataka</option>
            <option value="Noida, Uttar Pradesh">Noida, Uttar Pradesh</option>
            <option value="Gurugram, Haryana">Gurugram, Haryana</option>
            <option value="Hyderabad, Telangana">Hyderabad, Telangana</option>
            <option value="Chennai, Tamil Nadu">Chennai, Tamil Nadu</option>
            <option value="Kolkata, West Bengal">Kolkata, West Bengal</option>
            <option value="Pune, Maharashtra">Pune, Maharashtra</option>
            <option value="Ahmedabad, Gujarat">Ahmedabad, Gujarat</option>
            <option value="Jaipur, Rajasthan">Jaipur, Rajasthan</option>
            <option value="Lucknow, Uttar Pradesh">Lucknow, Uttar Pradesh</option>
            <option value="Chandigarh, India">Chandigarh, India</option>
            <option value="Indore, Madhya Pradesh">Indore, Madhya Pradesh</option>
            <option value="Surat, Gujarat">Surat, Gujarat</option>
            <option value="Other, India">Other, India</option>
          </select>
          <input type="text" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="Website URL (e.g. pravixo.com)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500">Date of Birth</label>
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500">Pincode (auto-fills Location)</label>
            <input
              type="text"
              maxLength={6}
              value={pincode}
              onChange={async (e) => {
                const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                setPincode(val);
                if (val.length === 6) {
                  try {
                    const r = await fetch(`https://api.postalpincode.in/pincode/${val}`);
                    const d = await r.json();
                    const po = d?.[0]?.PostOffice?.[0];
                    if (po?.District && po?.State) {
                      setLocation(`${po.District}, ${po.State}`);
                    }
                  } catch {}
                }
              }}
              placeholder="6-digit Pincode (e.g. 201301)"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>
      )}

      {/* 2. About & Featured Video */}
      {step === 1 && (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-[#0F172A]">2. About Section &amp; Featured Video</h3>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600">Short Bio (2–3 line intro)</label>
          <textarea rows={2} value={shortBio} onChange={(e) => setShortBio(e.target.value)} placeholder="Short Bio (2–3 line intro)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600">Full Biography</label>
          <textarea rows={4} value={fullBio} onChange={(e) => setFullBio(e.target.value)} placeholder="Full Biography (for Read Full Biography)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" value={featuredVideoTitle} onChange={(e) => setFeaturedVideoTitle(e.target.value)} placeholder="Featured Video Title" className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2" />
          <div className="flex gap-2">
            <input type="text" value={featuredVideoUrl} onChange={(e) => setFeaturedVideoUrl(e.target.value)} placeholder="YouTube / Instagram / Video Link or Upload" className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold cursor-pointer shrink-0">
              <Upload className="w-3.5 h-3.5" /> Upload
              <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileUpload(e, setFeaturedVideoUrl)} />
            </label>
          </div>
          <div className="flex gap-2">
            <input type="text" value={featuredVideoThumb} onChange={(e) => setFeaturedVideoThumb(e.target.value)} placeholder="Featured Video Thumbnail URL" className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold cursor-pointer shrink-0">
              <Upload className="w-3.5 h-3.5" /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, setFeaturedVideoThumb)} />
            </label>
          </div>
        </div>
        {featuredVideoUrl && (
          <div className="pt-2 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Video Preview</span>
              <a
                href={featuredVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#D94F00] hover:underline"
              >
                Open Video ↗
              </a>
            </div>
            {/youtu\.be\/|youtube\.com\/watch\?v=/.test(featuredVideoUrl) ? (
              <iframe
                src={`https://www.youtube.com/embed/${
                  featuredVideoUrl.includes('youtu.be/')
                    ? featuredVideoUrl.split('youtu.be/')[1]?.split(/[?&]/)[0]
                    : new URLSearchParams(featuredVideoUrl.split('?')[1] || '').get('v') || ''
                }`}
                title={featuredVideoTitle || 'Featured Video'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full max-w-md aspect-video rounded-xl border border-slate-200 bg-black"
              />
            ) : (
              <video
                src={featuredVideoUrl}
                controls
                playsInline
                poster={featuredVideoThumb || undefined}
                className="w-full max-w-md aspect-video rounded-xl border border-slate-200 bg-black"
              />
            )}
          </div>
        )}
      </section>
      )}

      {/* 3. Highlight Stats & 4. At a Glance */}
      {step === 2 && (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <h3 className="text-base font-bold text-[#0F172A]">3. Highlight Stats &amp; 4. At a Glance</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500">Years Active</label>
            <select value={statYears} onChange={(e) => setStatYears(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
              <option value="">Select Years</option>
              <option value="1+ Year">1+ Year</option>
              <option value="3+ Years">3+ Years</option>
              <option value="5+ Years">5+ Years</option>
              <option value="10+ Years">10+ Years</option>
              <option value="15+ Years">15+ Years</option>
              <option value="20+ Years">20+ Years</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500">Events / Sessions</label>
            <select value={statEvents} onChange={(e) => setStatEvents(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
              <option value="">Select Events</option>
              <option value="10+">10+</option>
              <option value="25+">25+</option>
              <option value="50+">50+</option>
              <option value="100+">100+</option>
              <option value="500+">500+</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500">Recognitions / Awards</label>
            <select value={statRecognitions} onChange={(e) => setStatRecognitions(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
              <option value="">Select Awards</option>
              <option value="5+">5+</option>
              <option value="10+">10+</option>
              <option value="25+">25+</option>
              <option value="50+">50+</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500">Projects / Initiatives</label>
            <select value={statInitiatives} onChange={(e) => setStatInitiatives(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
              <option value="">Select Projects</option>
              <option value="5+">5+</option>
              <option value="10+">10+</option>
              <option value="25+">25+</option>
              <option value="Multiple">Multiple</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select value={profession} onChange={(e) => setProfession(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
            <option value="">Select Profession</option>
            <option value="Entrepreneur / Founder">Entrepreneur / Founder</option>
            <option value="Content Creator / Influencer">Content Creator / Influencer</option>
            <option value="Doctor / Healthcare">Doctor / Healthcare</option>
            <option value="Educator / Trainer">Educator / Trainer</option>
            <option value="Consultant / Advisor">Consultant / Advisor</option>
            <option value="Engineer / Tech Leader">Engineer / Tech Leader</option>
            <option value="Public Speaker / Author">Public Speaker / Author</option>
            <option value="Artist / Designer">Artist / Designer</option>
            <option value="Other">Other</option>
          </select>
          <input type="text" value={currentRole} onChange={(e) => setCurrentRole(e.target.value)} placeholder="Current Role (e.g. Founder at XYZ)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          <input type="text" value={education} onChange={(e) => setEducation(e.target.value)} placeholder="Education (e.g. MBA, B.Tech)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          <select value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white">
            <option value="">Select Experience (years)</option>
            <option value="0–2 Years">0–2 Years</option>
            <option value="3–5 Years">3–5 Years</option>
            <option value="6–10 Years">6–10 Years</option>
            <option value="10+ Years">10+ Years</option>
            <option value="15+ Years">15+ Years</option>
          </select>
          <input type="text" value={keyAreasSummary} onChange={(e) => setKeyAreasSummary(e.target.value)} placeholder="Key Areas (comma separated, e.g. Marketing, AI, Branding)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2" />
        </div>
      </section>
      )}

      {/* 5. Professional Journey */}
      {step === 3 && (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">5. Professional Journey (Timeline)</h3>
          <button type="button" onClick={() => setJourney([...journey, { period: '', role: '', description: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add Entry
          </button>
        </div>
        {journey.map((item, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <select value={item.period} onChange={(e) => { const n = [...journey]; n[idx].period = e.target.value; setJourney(n); }} className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white">
              <option value="">Select Period</option>
              <option value="Present">Present</option>
              <option value="2024–Present">2024–Present</option>
              <option value="2020–2024">2020–2024</option>
              <option value="2015–2020">2015–2020</option>
              <option value="2010–2015">2010–2015</option>
              <option value="Earlier">Earlier</option>
            </select>
            <input type="text" value={item.role} onChange={(e) => { const n = [...journey]; n[idx].role = e.target.value; setJourney(n); }} placeholder="Title / Role / Degree" className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" value={item.description} onChange={(e) => { const n = [...journey]; n[idx].description = e.target.value; setJourney(n); }} placeholder="Short Description" className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setJourney(journey.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </section>
      )}

      {/* 6. Key Focus Areas & 11. Frequently Asked Questions */}
      {step === 4 && (
      <>
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">6. Key Focus Areas</h3>
          <button type="button" onClick={() => setFocusAreas([...focusAreas, ''])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add Focus Area
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {focusAreas.map((area, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input type="text" value={area} onChange={(e) => { const n = [...focusAreas]; n[idx] = e.target.value; setFocusAreas(n); }} placeholder="e.g. Youth Empowerment" className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
              <button type="button" onClick={() => setFocusAreas(focusAreas.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. News & Media Coverage */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">7. News &amp; Media Coverage</h3>
          <button type="button" onClick={() => setNews([...news, { headline: '', source: '', date: '', imageUrl: '', articleUrl: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add News
          </button>
        </div>
        {news.map((item, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input type="text" value={item.headline} onChange={(e) => { const n = [...news]; n[idx].headline = e.target.value; setNews(n); }} placeholder="Headline" className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" value={item.source} onChange={(e) => { const n = [...news]; n[idx].source = e.target.value; setNews(n); }} placeholder="Source (e.g. Jagran)" className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="date" value={item.date} onChange={(e) => { const n = [...news]; n[idx].date = e.target.value; setNews(n); }} className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" value={item.articleUrl} onChange={(e) => { const n = [...news]; n[idx].articleUrl = e.target.value; setNews(n); }} placeholder="Article Link" className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setNews(news.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </section>
      </>
      )}

      {/* 8. Latest Updates */}
      {step === 5 && (
      <>
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">8. Latest Updates</h3>
          <button type="button" onClick={() => setUpdates([...updates, { title: '', date: '', thumbnailUrl: '', locationTag: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add Update
          </button>
        </div>
        {updates.map((item, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <select
              value={['Announcement', 'Event / Keynote', 'Award / Recognition', 'New Launch', 'Media Feature'].includes(item.title) ? item.title : item.title ? 'Other' : ''}
              onChange={(e) => {
                const n = [...updates];
                n[idx].title = e.target.value === 'Other' ? '' : e.target.value;
                setUpdates(n);
              }}
              className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
            >
              <option value="">Select Update Type</option>
              <option value="Announcement">Announcement</option>
              <option value="Event / Keynote">Event / Keynote</option>
              <option value="Award / Recognition">Award / Recognition</option>
              <option value="New Launch">New Launch</option>
              <option value="Media Feature">Media Feature</option>
              <option value="Other">Other (Custom)</option>
            </select>
            <input type="text" value={item.title} onChange={(e) => { const n = [...updates]; n[idx].title = e.target.value; setUpdates(n); }} placeholder="Update Title" className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="date" value={item.date} onChange={(e) => { const n = [...updates]; n[idx].date = e.target.value; setUpdates(n); }} className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" value={item.locationTag} onChange={(e) => { const n = [...updates]; n[idx].locationTag = e.target.value; setUpdates(n); }} placeholder="Location / Tag" className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setUpdates(updates.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </section>

      {/* 9. Photo Gallery & 10. Video Gallery */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">9. Photo Gallery</h3>
          <button type="button" onClick={() => setPhotos([...photos, { url: '', caption: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add Photo
          </button>
        </div>
        {photos.map((p, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <div className="sm:col-span-6 flex gap-2">
              <input type="text" value={p.url} onChange={(e) => { const n = [...photos]; n[idx].url = e.target.value; setPhotos(n); }} placeholder="Photo URL" className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
              <label className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" /> Upload
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => { const n = [...photos]; n[idx].url = url; setPhotos(n); })} />
              </label>
            </div>
            <input type="text" value={p.caption} onChange={(e) => { const n = [...photos]; n[idx].caption = e.target.value; setPhotos(n); }} placeholder="Caption (optional)" className="sm:col-span-5 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setPhotos(photos.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <h3 className="text-base font-bold text-[#0F172A]">10. Video Gallery</h3>
          <button type="button" onClick={() => setVideos([...videos, { title: '', videoUrl: '', thumbnailUrl: '', duration: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add Video
          </button>
        </div>
        {videos.map((v, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input type="text" value={v.title} onChange={(e) => { const n = [...videos]; n[idx].title = e.target.value; setVideos(n); }} placeholder="Video Title" className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <div className="sm:col-span-5 flex gap-2">
              <input type="text" value={v.videoUrl} onChange={(e) => { const n = [...videos]; n[idx].videoUrl = e.target.value; setVideos(n); }} placeholder="Video URL" className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
              <label className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" /> Upload
                <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => { const n = [...videos]; n[idx].videoUrl = url; setVideos(n); })} />
              </label>
            </div>
            <input type="text" value={v.duration} onChange={(e) => { const n = [...videos]; n[idx].duration = e.target.value; setVideos(n); }} placeholder="Duration" className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setVideos(videos.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </section>
      </>
      )}

      {/* 11. Frequently Asked Questions */}
      {step === 6 && (
      <>
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">11. Frequently Asked Questions</h3>
          <button type="button" onClick={() => setFaqs([...faqs, { question: '', answer: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add FAQ
          </button>
        </div>
        {faqs.map((faq, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input type="text" value={faq.question} onChange={(e) => { const n = [...faqs]; n[idx].question = e.target.value; setFaqs(n); }} placeholder="Question" className="sm:col-span-5 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" value={faq.answer} onChange={(e) => { const n = [...faqs]; n[idx].answer = e.target.value; setFaqs(n); }} placeholder="Answer" className="sm:col-span-6 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </section>

      {/* 13. Related Organizations */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0F172A]">13. Related Organizations</h3>
          <button type="button" onClick={() => setRelatedOrgs([...relatedOrgs, { name: '', type: 'Association', logoUrl: '', profileUrl: '' }])} className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
            <Plus className="w-3.5 h-3.5" /> Add Organization
          </button>
        </div>
        {relatedOrgs.map((org, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input type="text" value={org.name} onChange={(e) => { const n = [...relatedOrgs]; n[idx].name = e.target.value; setRelatedOrgs(n); }} placeholder="Organization Name" className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <select value={org.type} onChange={(e) => { const n = [...relatedOrgs]; n[idx].type = e.target.value as RelatedOrgItem['type']; setRelatedOrgs(n); }} className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white">
              <option value="Association">Association</option>
              <option value="NGO">NGO</option>
              <option value="Social Initiative">Social Initiative</option>
            </select>
            <input type="text" value={org.profileUrl} onChange={(e) => { const n = [...relatedOrgs]; n[idx].profileUrl = e.target.value; setRelatedOrgs(n); }} placeholder="Profile Link" className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            <button type="button" onClick={() => setRelatedOrgs(relatedOrgs.filter((_, i) => i !== idx))} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </section>
      </>
      )}

      {/* 12. Social Media Links & 14/15 Verification */}
      {step === 7 && (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-[#0F172A]">12. Social Links, 14. Verification &amp; 15. Profile Note</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input type="text" value={youtube} onChange={(e) => setYoutube(e.target.value)} placeholder="YouTube URL" className="rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          <input type="text" value={facebook} onChange={(e) => setFacebook(e.target.value)} placeholder="Facebook URL" className="rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          <input type="text" value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="Instagram URL" className="rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          <input type="text" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="LinkedIn URL" className="rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          <input type="text" value={twitterX} onChange={(e) => setTwitterX(e.target.value)} placeholder="X (Twitter) URL" className="rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          <input type="text" value={docUrl} onChange={(e) => setDocUrl(e.target.value)} placeholder="Verification ID Proof URL" className="rounded-lg border border-slate-200 px-3 py-2 text-xs" />
        </div>
        <textarea rows={2} value={sourceNote} onChange={(e) => setSourceNote(e.target.value)} placeholder="About This Profile — Information Source Note" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
      </section>
      )}

      {/* Wizard Footer: Skip for Now + Save & Continue */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4">
        <div className="text-xs text-slate-500">
          {savedMsg ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              Saved! View on /people/{slug}
            </span>
          ) : (
            <span>Step {step + 1} of {STEPS.length} — {STEPS[step]}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {step < STEPS.length - 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
            >
              Skip for Now
            </button>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9B2F00] text-white font-bold text-xs transition"
          >
            <Save className="w-3.5 h-3.5" />
            {step < STEPS.length - 1 ? 'Save & Continue →' : 'Save Complete Profile'}
          </button>
        </div>
      </div>
      </div>
    </form>
  );
}
