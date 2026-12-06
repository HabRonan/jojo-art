import Link from 'next/link';
import { deleteExhibition, saveExhibition } from '@/app/admin/actions';
import type { Exhibition } from '@/lib/types';
import { button, field, hint, label } from '@/lib/ui';
import ImageField from './ImageField';

export default function ExhibitionForm({ ex }: { ex?: Exhibition }) {
  return (
    <>
      <form action={saveExhibition} className="grid gap-7">
        {ex && <input type="hidden" name="id" value={ex.id} />}
        <div>
          <label htmlFor="title" className={label}>
            Title
          </label>
          <input id="title" name="title" required defaultValue={ex?.title} className={field} />
        </div>
        <div>
          <span className={label}>Type</span>
          <div className="flex flex-wrap gap-2">
            {[
              ['group', 'Group exhibition'],
              ['solo', 'Solo exhibition'],
              ['other', 'Fair or residency'],
            ].map(([v, l]) => (
              <label key={v} className="has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper cursor-pointer border border-hairline bg-white px-4 py-2.5">
                <input type="radio" name="kind" value={v} defaultChecked={(ex?.kind ?? 'group') === v} className="sr-only" />
                {l}
              </label>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="venue" className={label}>
              Venue
            </label>
            <input id="venue" name="venue" defaultValue={ex?.venue} className={field} />
          </div>
          <div>
            <label htmlFor="city" className={label}>
              City and country
            </label>
            <input id="city" name="city" defaultValue={ex?.city} className={field} />
          </div>
          <div>
            <label htmlFor="startDate" className={label}>
              Opens
            </label>
            <input id="startDate" name="startDate" type="date" required defaultValue={ex?.startDate} className={field} />
          </div>
          <div>
            <label htmlFor="endDate" className={label}>
              Closes
            </label>
            <input id="endDate" name="endDate" type="date" defaultValue={ex?.endDate ?? ''} className={field} />
            <p className={hint}>After this date the show moves to “Past” by itself.</p>
          </div>
        </div>
        <div>
          <label htmlFor="description" className={label}>
            Description
          </label>
          <textarea id="description" name="description" rows={4} defaultValue={ex?.description} className={field} />
        </div>
        <div>
          <label htmlFor="link" className={label}>
            Link for more information
          </label>
          <input id="link" name="link" defaultValue={ex?.link} placeholder="https://" className={field} />
        </div>
        <ImageField name="image" initial={ex?.image ? [ex.image] : []} label="Image (optional)" />
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className={button}>
            Save
          </button>
          <Link href="/admin/exhibitions" className="text-graphite hover:text-ink">
            Cancel
          </Link>
        </div>
      </form>
      {ex && (
        <form action={deleteExhibition} className="mt-14 border-t border-hairline pt-6">
          <input type="hidden" name="id" value={ex.id} />
          <button type="submit" className="cursor-pointer text-sm text-[#a2342b] underline underline-offset-4">
            Delete this exhibition
          </button>
        </form>
      )}
    </>
  );
}
