import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Briefcase,
  Globe,
  GraduationCap,
  Heart,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Founder | Astha Shakti',
  description:
    'Meet Ms. T.G. Aruna, Founder President and Managing Trustee of Astha Shakti — her 25 years of social work, education, awards, and achievements.',
};

const EXPERIENCE = [
  '25 years of dedicated experience in the NGO sector as a Social Worker and Founder of ASTHA SHAKTI.',
  'Completed the Three Weeks International Course on Advance Training of Trainers conducted by the Asian Center for Population and Community Development (PDA) at Bangkok, Thailand.',
  'Attended Special Training Sessions on HIV / AIDS conducted by Dr. Shankar Chowdhary from UNESCO.',
  'Trained in Child Development and Identification of Developmental Disability at the Okhla Center for the Mentally Retarded, Delhi.',
  'Participated in and attended seminars organized by NCERT, UNFPA, NIMHANS, Legal Aid Centre for Women, and All India Institute of Medical Sciences (AIIMS).',
  'Research & Documentation for the health journal "Health Update".',
  'Documentation project on school dropouts — a CCL project of National Law School.',
  'Coordination & Mentoring of socio-medical programs for senior citizens.',
  'Program Sustainability and Fund raising.',
];

const AWARDS = [
  'NGO Excellence Award India 2018 under the category Child Care and Community Development',
  'Awarded by Kellogg’s towards successful completion of #Feeding Dreams Movement',
  'Awarded by Mangala Shikshana Samiti for supporting rural schools run by the institution',
  'Awarded by Excide for community service',
  'Awarded by Bangalore Club as Supermom',
  'Awarded by Smruti Sadhana — The Leadership Award, The Proud Indian Award 2021, and Sadhkiyarige Sanmana on International Women’s Day',
  'Namma Hemmeya Kannadika Award during Kannada Rajyotsava Function',
  'Philanthropist Award',
  'Social Impact Award',
];

const ACHIEVEMENTS = [
  'Felicitated by Christ University as a Panelist in a National Conference on SLP.',
  'Felicitated nationally and internationally on successful completion of trainings and social service programs.',
  'Had the privilege to meet and interact with National and International Personalities including Lady Diana (Princess of Wales), Ex-President Giani Zail Singh, Ex-CM Karnataka Veerappa Moily, and Karnataka Ratna Shri Puneeth Rajkumar.',
  'Featured on Doordarshan Delhi, Doordarshan Jamshedpur, and Sri Shankara TV across various Social, Cultural, and National Events.',
];

const EDUCATION = [
  'Airforce School, Delhi',
  'Graduated in Psychology (Honours), Delhi University (DU)',
  'Post-graduated in Applied Psychology, Delhi University (DU)',
];

const SKILLS = [
  'Active listening',
  'Critical thinking skills',
  'Problem solving skills',
  'Caring',
  'Motivating',
  'Inspiring',
  'Passionate',
  'Positive',
  'Hardworking',
  'Leadership skills',
];

const LANGUAGES = ['Hindi', 'English', 'Telugu', 'Kannada'];

export default function FounderPage() {
  return (
    <div className="bg-cream-50 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-12 lg:pt-24 lg:pb-16 bg-gradient-to-b from-cream-100 to-cream-50 border-b border-cream-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron-100 text-saffron-800 text-xs font-semibold tracking-wide uppercase mb-5">
            <Heart className="w-3.5 h-3.5 text-saffron-600" />
            Founder &amp; Leadership
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-charcoal-900 tracking-tight mb-4">
            Ms. T.G. Aruna
          </h1>
          <p className="text-lg sm:text-xl font-medium text-saffron-700 mb-6">
            Founder President &amp; Managing Trustee, ASTHA SHAKTI
          </p>
          <blockquote className="max-w-2xl mx-auto text-base sm:text-lg italic text-charcoal-700 bg-white/80 border border-cream-300 rounded-2xl px-6 py-4 shadow-sm">
            &ldquo;To serve the needy is my Passion&rdquo;
          </blockquote>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-10">
        {/* About the Founder */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <div className="relative aspect-[6/7] w-full max-w-xs mx-auto overflow-hidden rounded-2xl border border-cream-300 shadow-md bg-cream-100">
                <Image
                  src="/images/founder/aruna-portrait.jpg"
                  alt="Ms. T.G. Aruna, Founder President and Managing Trustee of Astha Shakti"
                  fill
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-charcoal-900">
                  About the Founder
                </h2>
              </div>
              <p className="text-charcoal-700 leading-relaxed">
                <strong>Ms. T.G. Aruna</strong> is the Founder President and Managing Trustee of the National Social Organisation <strong>ASTHA SHAKTI</strong>. She is a dedicated social worker, counsellor, and motivational speaker.
              </p>
              <p className="text-charcoal-700 leading-relaxed">
                She is a very passionate individual who realized that pursuing her passion had been both emotionally and professionally difficult. However, her persistence, perseverance, and optimistic attitude kept her fresh and energized to move on.
              </p>
              <div className="pt-4 border-t border-cream-200 flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-charcoal-700">
                <div className="flex items-center gap-2 font-semibold text-charcoal-900">
                  <Users className="w-4 h-4 text-saffron-600" />
                  Trustees of the Organisation:
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 rounded-full bg-cream-100 border border-cream-300">
                    Mrs. T.G. Aruna — Founder President &amp; Managing Trustee
                  </span>
                  <span className="px-3 py-1 rounded-full bg-cream-100 border border-cream-300">
                    Mr. K. Somu — Founder Secretary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
              <Briefcase className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-charcoal-900">
              Experience
            </h2>
          </div>
          <ul className="space-y-3 text-charcoal-700">
            {EXPERIENCE.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-saffron-500 shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Awards & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-charcoal-900">
                Awards
              </h2>
            </div>
            <ul className="space-y-3 text-charcoal-700 text-sm sm:text-base">
              {AWARDS.map((award, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-saffron-500 shrink-0" />
                  <span className="leading-relaxed">{award}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
                <Star className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-charcoal-900">
                Achievements
              </h2>
            </div>
            <ul className="space-y-3 text-charcoal-700 text-sm sm:text-base">
              {ACHIEVEMENTS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-saffron-500 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Education, Skills & Languages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-serif font-bold text-charcoal-900">
                Education
              </h2>
            </div>
            <ul className="space-y-3 text-charcoal-700 text-sm sm:text-base">
              {EDUCATION.map((edu, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-saffron-500 shrink-0" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-serif font-bold text-charcoal-900">
                Skills
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-cream-100 border border-cream-300 text-charcoal-800 text-xs sm:text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-serif font-bold text-charcoal-900">
                Languages
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="px-3.5 py-1.5 rounded-full bg-saffron-50 border border-saffron-200 text-saffron-900 text-xs sm:text-sm font-semibold"
                >
                  {lang}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Moments of Service */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-saffron-100 text-saffron-700">
              <Heart className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-charcoal-900">
              Moments of Service
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <figure className="h-full overflow-hidden rounded-2xl border border-cream-300 bg-white shadow-sm flex items-center justify-center p-2">
              <Image
                src="/images/founder/aruna-community-collage.jpg"
                alt="Ms. T.G. Aruna serving meals, engaging with the community, and receiving recognition"
                width={1200}
                height={1310}
                className="w-full h-full object-contain rounded-xl"
              />
            </figure>
            <div className="grid grid-rows-2 gap-6 h-full">
              <figure className="h-full overflow-hidden rounded-2xl border border-cream-300 bg-white shadow-sm p-2">
                <Image
                  src="/images/founder/aruna-seva-1.jpg"
                  alt="Ms. T.G. Aruna distributing nutritious meals to school children"
                  width={1200}
                  height={623}
                  className="w-full h-full object-cover rounded-xl"
                />
              </figure>
              <figure className="h-full overflow-hidden rounded-2xl border border-cream-300 bg-white shadow-sm p-2">
                <Image
                  src="/images/founder/aruna-seva-2.jpg"
                  alt="Ms. T.G. Aruna serving food to students"
                  width={1200}
                  height={654}
                  className="w-full h-full object-cover rounded-xl"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-charcoal-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-2">
              Join Ms. T.G. Aruna&apos;s Mission
            </h2>
            <p className="text-cream-200 text-sm sm:text-base">
              Support Astha Shakti through volunteering or sponsoring a meal for underprivileged children.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/volunteer"
              className="px-5 py-2.5 rounded-xl bg-white text-charcoal-900 font-semibold text-sm hover:bg-cream-100 transition-colors"
            >
              Volunteer
            </Link>
            <Link
              href="/donate"
              className="px-5 py-2.5 rounded-xl bg-saffron-500 text-white font-semibold text-sm hover:bg-saffron-600 transition-colors"
            >
              Donate Now
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
