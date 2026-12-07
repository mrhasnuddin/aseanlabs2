import { useId, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowTopRightIcon } from '@radix-ui/react-icons';
import { buildIntakeUrl, type IntakePackage } from '@/lib/intake';
import { useTranslation } from '@/hooks/useTranslation';
import styles from './ProjectIntake.module.css';

type TabId = 'packages' | 'oneoff' | 'media';

interface PackageItem {
  id: string;
  name: string;
  price: string;
  fromPrice?: boolean;
  durationKey: string;
  descKey: string;
  items: string[];
  badgeKey?: string;
  intakePkg?: IntakePackage;
  shape: 'launch' | 'community' | 'regional' | 'opencrew' | 'fullstack' | 'incubation';
}

const STANDARD_PACKAGES: PackageItem[] = [
  {
    id: 'launch',
    name: 'Launch Sprint',
    price: '5,500',
    durationKey: 'intake.launchDuration',
    descKey: 'intake.launchDesc',
    items: ['intake.launchItem1', 'intake.launchItem2', 'intake.launchItem3', 'intake.launchItem4'],
    intakePkg: 'launch',
    shape: 'launch',
  },
  {
    id: 'community',
    name: 'Community Growth',
    price: '4,500',
    durationKey: 'intake.communityDuration',
    descKey: 'intake.communityDesc',
    items: ['intake.communityItem1', 'intake.communityItem2', 'intake.communityItem3', 'intake.communityItem4'],
    intakePkg: 'community',
    shape: 'community',
  },
  {
    id: 'regional',
    name: 'Regional Market Entry',
    price: '9,000',
    durationKey: 'intake.regionalDuration',
    descKey: 'intake.regionalDesc',
    items: ['intake.regionalItem1', 'intake.regionalItem2', 'intake.regionalItem3', 'intake.regionalItem4'],
    intakePkg: 'regional',
    shape: 'regional',
  },
  {
    id: 'opencrew',
    name: 'OpenCrew Representation',
    price: '4,000',
    durationKey: 'intake.opencrewDuration',
    descKey: 'intake.opencrewPartner',
    items: ['intake.opencrewItem1', 'intake.opencrewItem2', 'intake.opencrewItem3', 'intake.opencrewItem4'],
    intakePkg: 'opencrew',
    shape: 'opencrew',
  },
  {
    id: 'fullstack',
    name: 'Full-Stack Build & Launch',
    price: '18,000',
    fromPrice: true,
    durationKey: 'intake.fullstackDuration',
    descKey: 'intake.fullstackDesc',
    items: ['intake.fullstackItem1', 'intake.fullstackItem2', 'intake.fullstackItem3', 'intake.fullstackItem4'],
    intakePkg: 'standalone',
    shape: 'fullstack',
  },
  {
    id: 'incubation',
    name: 'Full Incubation Mandate',
    price: '32,000',
    fromPrice: true,
    durationKey: 'intake.incubationDuration',
    descKey: 'intake.incubationDesc',
    items: ['intake.incubationItem1', 'intake.incubationItem2', 'intake.incubationItem3', 'intake.incubationItem4'],
    badgeKey: 'intake.mainMandate',
    shape: 'incubation',
  },
];

const ONEOFF_PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '1,000',
    durationKey: 'intake.starterDuration',
    descKey: 'intake.starterDesc',
    items: ['intake.starterItem1', 'intake.starterItem2', 'intake.starterItem3'],
    intakePkg: 'standalone',
    shape: 'launch',
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '1,300',
    durationKey: 'intake.standardDuration',
    descKey: 'intake.standardDesc',
    items: ['intake.standardItem1', 'intake.standardItem2', 'intake.standardItem3', 'intake.standardItem4'],
    intakePkg: 'standalone',
    shape: 'community',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '1,500',
    durationKey: 'intake.growthDuration',
    descKey: 'intake.growthDesc',
    items: ['intake.growthItem1', 'intake.growthItem2', 'intake.growthItem3', 'intake.growthItem4'],
    badgeKey: 'intake.recommended',
    intakePkg: 'standalone',
    shape: 'regional',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '2,000',
    durationKey: 'intake.proDuration',
    descKey: 'intake.proDesc',
    items: [
      'intake.proItem1',
      'intake.proItem2',
      'intake.proItem3',
      'intake.proItem4',
      'intake.proItem5',
      'intake.proItem6',
      'intake.proItem7',
    ],
    intakePkg: 'standalone',
    shape: 'fullstack',
  },
];

const MEDIA_PACKAGES: PackageItem[] = [
  {
    id: 'media-release',
    name: 'Press Release Publish',
    price: '500',
    durationKey: 'intake.mediaReleaseDuration',
    descKey: 'intake.mediaReleaseDesc',
    items: ['intake.mediaReleaseItem1', 'intake.mediaReleaseItem2', 'intake.mediaReleaseItem3'],
    intakePkg: 'standalone',
    shape: 'launch',
  },
  {
    id: 'media-feature',
    name: 'Sponsored Feature',
    price: '850',
    durationKey: 'intake.mediaFeatureDuration',
    descKey: 'intake.mediaFeatureDesc',
    items: [
      'intake.mediaFeatureItem1',
      'intake.mediaFeatureItem2',
      'intake.mediaFeatureItem3',
      'intake.mediaFeatureItem4',
    ],
    badgeKey: 'intake.mostPopular',
    intakePkg: 'standalone',
    shape: 'regional',
  },
  {
    id: 'media-bundle',
    name: 'Media Spotlight Bundle',
    price: '1,400',
    durationKey: 'intake.mediaBundleDuration',
    descKey: 'intake.mediaBundleDesc',
    items: [
      'intake.mediaBundleItem1',
      'intake.mediaBundleItem2',
      'intake.mediaBundleItem3',
      'intake.mediaBundleItem4',
    ],
    intakePkg: 'standalone',
    shape: 'incubation',
  },
];

const ADDONS = [
  ['intake.addonAma', '350–500 USDT'],
  ['intake.addonPost', '150–250 USDT'],
  ['intake.addonRt', '75–100 USDT'],
  ['intake.addonBlast', '200–300 USDT'],
  ['intake.addonQuest', '350–500 USDT'],
  ['intake.addonPresskl', '500–850 USDT'],
] as const;

/* Decoration only: one faint line drawing per package, tucked into the card's top-right corner
   (120,0) and cropped by it. Each borrows a motif the site already uses. */
const SHAPES: Record<PackageItem['shape'], ReactNode> = {
  launch: (
    <>
      <circle cx="120" cy="0" r="40" />
      <circle cx="120" cy="0" r="68" />
      <circle cx="120" cy="0" r="96" strokeWidth="6" strokeDasharray="1.2 4.8" />
      <circle cx="120" cy="0" r="89" />
    </>
  ),
  community: [0, 1, 2, 3].flatMap((row) =>
    [0, 1, 2, 3].slice(0, 4 - row).map((col) => (
      <circle key={`${row}-${col}`} cx={104 - col * 28} cy={16 + row * 28} r="9" />
    )),
  ),
  regional: (
    <>
      <circle cx="80" cy="40" r="64" />
      <ellipse cx="80" cy="40" rx="24" ry="64" />
      <ellipse cx="80" cy="40" rx="46" ry="64" />
      <path d="M16 40h128M24.6 8h110.8M24.6 72h110.8" />
    </>
  ),
  opencrew: <path d="M104 0l16 16M88 0l32 32M72 0l48 48M56 0l64 64M40 0l80 80M24 0l96 96M8 0l112 112" />,
  fullstack: (
    <>
      <rect x="34" y="16" width="70" height="70" />
      <rect x="52" y="0" width="68" height="68" />
      <path d="M34 51h70M69 16v70" />
    </>
  ),
  incubation: (
    <>
      <circle cx="96" cy="24" r="18" />
      <circle cx="96" cy="24" r="46" strokeDasharray="2 5" />
      <circle cx="96" cy="24" r="76" />
      <path d="M20 24h100M96 0v100" />
    </>
  ),
};

const TABS: { id: TabId; labelKey: string }[] = [
  { id: 'packages', labelKey: 'intake.tabPackages' },
  { id: 'oneoff', labelKey: 'intake.tabOneoff' },
  { id: 'media', labelKey: 'intake.tabMedia' },
];

const EMAIL = 'contact@aseanlabs.io';

function PackageCards({
  items,
  locale,
  threeCols = false,
}: {
  items: PackageItem[];
  locale: string;
  threeCols?: boolean;
}) {
  const { t } = useTranslation();

  return (
    <ul className={`${styles.packages}${threeCols ? ` ${styles.mediaPackages}` : ''}`}>
      {items.map((item) => (
        <li key={item.id}>
          <svg
            className={styles.shape}
            viewBox="0 0 120 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {SHAPES[item.shape]}
          </svg>
          {item.badgeKey && <span className={styles.badge}>{t(item.badgeKey)}</span>}
          <h3>{item.name}</h3>
          <p className={styles.description}>
            {item.id === 'opencrew' ? (
              <>
                <a href="https://open-crew.vercel.app/" target="_blank" rel="noopener noreferrer">
                  OpenCrew
                  <ArrowTopRightIcon aria-hidden="true" />
                </a>{' '}
                {t(item.descKey)}
              </>
            ) : (
              t(item.descKey)
            )}
          </p>
          <ul className={styles.deliverables}>
            {item.items.map((key) => (
              <li key={key}>{t(key)}</li>
            ))}
          </ul>
          <div className={styles.price}>
            {item.fromPrice && <span className={styles.from}>{t('intake.fromPrefix')}</span>}
            <strong>{item.price}</strong>
            <span>USDT</span>
          </div>
          <p className={styles.duration}>{t(item.durationKey)}</p>
          <a
            className="al-text-link"
            href={buildIntakeUrl(locale, item.intakePkg)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('intake.discuss')} — ${item.name}`}
          >
            {t('intake.discuss')}
            <ArrowTopRightIcon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectIntake() {
  const { t, locale } = useTranslation();
  const [tab, setTab] = useState<TabId>('packages');
  const baseId = useId();

  return (
    <section id="packages" className={`al-section ${styles.section}`} aria-labelledby="packages-title">
      <div className="al-container">
        <header className={styles.heading}>
          <h2 id="packages-title">{t('intake.packagesTitle')}</h2>
          <p className={styles.headingBody}>{t('intake.packagesBody')}</p>
        </header>

        <div className={styles.tabs} role="tablist" aria-label={t('intake.tabLabel')}>
          {TABS.map((item, idx) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                id={`${baseId}-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                  event.preventDefault();
                  const next = TABS[(idx + (event.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length];
                  setTab(next.id);
                  document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
                }}
              >
                {t(item.labelKey)}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel-packages`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-packages`}
          hidden={tab !== 'packages'}
        >
          <PackageCards items={STANDARD_PACKAGES} locale={locale} />
        </div>

        <div
          id={`${baseId}-panel-oneoff`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-oneoff`}
          hidden={tab !== 'oneoff'}
        >
          <PackageCards items={ONEOFF_PACKAGES} locale={locale} />
          <div className={styles.addons}>
            <span className={styles.addonsLabel}>{t('intake.addonsLabel')}</span>
            <ul className={styles.addonChips}>
              {ADDONS.map(([labelKey, price]) => (
                <li key={labelKey}>
                  <span>{t(labelKey)}</span>
                  <strong>{price}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          id={`${baseId}-panel-media`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-media`}
          hidden={tab !== 'media'}
        >
          <PackageCards items={MEDIA_PACKAGES} locale={locale} threeCols />
          <div className={styles.mediaPartnerBar}>
            <span>{t('intake.mediaPartnerBar')}</span>
            <a href="https://presskl.com/" target="_blank" rel="noopener noreferrer">
              presskl.com
              <ArrowTopRightIcon width={14} height={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className={styles.feeNote}>
          {t('intake.feeNote')}{' '}
          <a href="https://presskl.com/" target="_blank" rel="noopener noreferrer">
            PressKL · Hipz Media
            <ArrowTopRightIcon width={12} height={12} aria-hidden="true" />
          </a>{' '}
          {t('intake.mediaAddonNote')}
        </p>

        <div id="contact" className={styles.intake}>
          <div className={styles.intro}>
            <h2 id="intake-title">{t('intake.title')}</h2>
            <p>{t('intake.body')}</p>
          </div>
          <div className={styles.contact}>
            <a
              className="al-button"
              href={buildIntakeUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('intake.contactCta')}
              <ArrowTopRightIcon aria-hidden="true" />
            </a>
            <p className={styles.formHint}>{t('intake.formNote')}</p>
            <p className={styles.privacy}>
              <Link href="/privacy-policy">{t('footer.privacyPolicy')}</Link>
            </p>
          </div>
          <div className={styles.alternatives}>
            <a href={`mailto:${EMAIL}`} className="al-text-link">
              {EMAIL}
              <ArrowTopRightIcon aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/company/107538116/"
              className="al-text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('contact.linkedin')}
              <ArrowTopRightIcon aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
