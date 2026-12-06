import CvEditor from '@/components/admin/CvEditor';
import ImageField from '@/components/admin/ImageField';
import Notice from '@/components/admin/Notice';
import { saveSite } from '@/app/admin/actions';
import { readSite } from '@/lib/content';
import { button, field, hint, label } from '@/lib/ui';

export default async function SiteAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [sp, s] = await Promise.all([searchParams, readSite()]);
  return (
    <>
      <h1 className="mb-8 font-serif text-4xl font-light">About and contact</h1>
      {sp.saved && <Notice>Saved. The change is live on the site.</Notice>}
      <form action={saveSite} className="grid gap-8">
        <div>
          <label htmlFor="artistName" className={label}>
            Name
          </label>
          <input id="artistName" name="artistName" defaultValue={s.artistName} className={field} />
        </div>
        <div>
          <label htmlFor="tagline" className={label}>
            Home page headline
          </label>
          <input id="tagline" name="tagline" defaultValue={s.tagline} className={field} />
          <p className={hint}>One short sentence, shown large beside the featured paintings.</p>
        </div>
        <div>
          <label htmlFor="pullQuote" className={label}>
            Quote shown on the home page
          </label>
          <input id="pullQuote" name="pullQuote" defaultValue={s.pullQuote} className={field} />
          <p className={hint}>A sentence from Josephine’s own writing. Leave empty to hide it.</p>
        </div>

        <ImageField name="portrait" initial={s.portrait ? [s.portrait] : []} label="Portrait or studio photo (optional)" />

        <div>
          <label htmlFor="bio" className={label}>
            Biography
          </label>
          <textarea id="bio" name="bio" rows={7} defaultValue={s.bio} className={field} />
          <p className={hint}>Leave a blank line between paragraphs.</p>
        </div>
        <div>
          <label htmlFor="statement" className={label}>
            Artist statement
          </label>
          <textarea id="statement" name="statement" rows={9} defaultValue={s.statement} className={field} />
        </div>

        <div>
          <span className={label}>Education and exhibitions</span>
          <CvEditor initial={s.cv} />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={label}>
              Email for inquiries
            </label>
            <input id="email" name="email" type="email" defaultValue={s.email} className={field} />
          </div>
          <div>
            <label htmlFor="whatsapp" className={label}>
              WhatsApp number (optional)
            </label>
            <input id="whatsapp" name="whatsapp" inputMode="tel" defaultValue={s.whatsapp} className={field} />
            <p className={hint}>With country code, for example 6281234567890.</p>
          </div>
          <div>
            <label htmlFor="instagram" className={label}>
              Instagram handle
            </label>
            <input id="instagram" name="instagram" defaultValue={s.instagram} className={field} />
          </div>
          <div>
            <label htmlFor="location" className={label}>
              Studio location
            </label>
            <input id="location" name="location" defaultValue={s.location} className={field} />
          </div>
          <div>
            <label htmlFor="currency" className={label}>
              Currency for prices
            </label>
            <select id="currency" name="currency" defaultValue={s.currency} className={field}>
              {['USD', 'IDR', 'EUR', 'SGD', 'AUD', 'GBP'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <button type="submit" className={button}>
            Save
          </button>
        </div>
      </form>
    </>
  );
}
