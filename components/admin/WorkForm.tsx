import Link from 'next/link';
import { deleteWork, saveWork } from '@/app/admin/actions';
import { button, field, hint, label } from '@/lib/ui';
import type { Work } from '@/lib/types';
import ImageField from './ImageField';

export default function WorkForm({ work, currency }: { work?: Work; currency: string }) {
  return (
    <>
      <form action={saveWork} className="grid gap-8">
        {work && <input type="hidden" name="id" value={work.id} />}

        <ImageField
          name="images"
          initial={work?.images ?? []}
          multiple
          label="Photos"
          help="The first photo is the main image. Add close-ups of texture and leaf, or a photo of the work on a wall. Photos are resized automatically."
        />

        <div>
          <label htmlFor="title" className={label}>
            Title
          </label>
          <input id="title" name="title" required defaultValue={work?.title} className={field} />
        </div>

        <div>
          <span className={label}>Status</span>
          <div className="flex flex-wrap gap-2">
            {[
              ['available', 'Available'],
              ['reserved', 'Reserved'],
              ['sold', 'Sold'],
              ['nfs', 'Not for sale'],
            ].map(([v, l]) => (
              <label key={v} className="has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper cursor-pointer border border-hairline bg-white px-4 py-2.5">
                <input type="radio" name="status" value={v} defaultChecked={(work?.status ?? 'available') === v} className="sr-only" />
                {l}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="price" className={label}>
              Price ({currency})
            </label>
            <input id="price" name="price" inputMode="numeric" defaultValue={work?.price ?? ''} className={field} />
            <p className={hint}>Whole number. Leave empty to show “Price on request”.</p>
          </div>
          <div>
            <label htmlFor="year" className={label}>
              Year
            </label>
            <input id="year" name="year" inputMode="numeric" defaultValue={work?.year ?? new Date().getFullYear()} className={field} />
          </div>
        </div>

        <div>
          <label htmlFor="medium" className={label}>
            Medium
          </label>
          <input id="medium" name="medium" defaultValue={work?.medium} placeholder="Oil pastel, acrylic and metallic leaf on canvas" className={field} />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="widthCm" className={label}>
              Width (cm)
            </label>
            <input id="widthCm" name="widthCm" inputMode="decimal" defaultValue={work?.widthCm ?? ''} className={field} />
          </div>
          <div>
            <label htmlFor="heightCm" className={label}>
              Height (cm)
            </label>
            <input id="heightCm" name="heightCm" inputMode="decimal" defaultValue={work?.heightCm ?? ''} className={field} />
          </div>
          <p className={`${hint} sm:col-span-2`}>With the size filled in, visitors can see the work at true scale in a room.</p>
        </div>

        <div>
          <label htmlFor="description" className={label}>
            Notes (optional)
          </label>
          <textarea id="description" name="description" rows={4} defaultValue={work?.description} className={field} />
        </div>

        <div>
          <label htmlFor="alt" className={label}>
            Describe the image in one sentence
          </label>
          <input id="alt" name="alt" defaultValue={work?.alt} className={field} />
          <p className={hint}>Read aloud for people using screen readers, and used by search engines.</p>
        </div>

        <label className="flex cursor-pointer items-center gap-3">
          <input type="checkbox" name="featured" defaultChecked={work?.featured} className="size-5 accent-ink" />
          Show on the home page
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className={button}>
            Save
          </button>
          <Link href="/admin/works" className="text-graphite hover:text-ink">
            Cancel
          </Link>
          {work && (
            <Link href={`/work/${work.slug}`} target="_blank" className="text-graphite hover:text-ink sm:ml-auto">
              View on the site
            </Link>
          )}
        </div>
      </form>

      {work && (
        <form action={deleteWork} className="mt-14 border-t border-hairline pt-6">
          <input type="hidden" name="id" value={work.id} />
          <button type="submit" className="cursor-pointer text-sm text-[#a2342b] underline underline-offset-4">
            Delete this work
          </button>
        </form>
      )}
    </>
  );
}
