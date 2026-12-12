import ApplyNowCard from "@/components/apply/ApplyNowCard";
import { defaultApplyNowModal } from "@/data/site-defaults";
import { getSiteGlobalCached } from "@/lib/content/site-global";

export default async function ApplyNowPage() {
  const global = await getSiteGlobalCached();
  const applyNowModal = {
    ...defaultApplyNowModal,
    ...((global?.applyNowModal as Partial<typeof defaultApplyNowModal> | undefined) ?? {}),
  };

  return (
    <section className="apply-now-page">
      <div className="section-shell">
        <ApplyNowCard content={applyNowModal} />
      </div>
    </section>
  );
}
