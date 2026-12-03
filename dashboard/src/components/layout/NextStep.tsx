import { Link } from 'react-router-dom';
import { Button } from '@heroui/react';
import { ArrowRight } from 'lucide-react';
import { to, type PageDef } from '../../routes';

interface NextStepProps {
  page: PageDef;
}

/** One clear next step at the end of a page. The target comes from the route table. */
export function NextStep({ page }: NextStepProps) {
  if (!page.next) return null;
  return (
    <nav
      aria-label="What happens next"
      className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#75618d] bg-[linear-gradient(105deg,#24203a,#302741_65%,#292039)] shadow-[inset_3px_0_#ad92d4] px-3.5 py-2 sm:px-4 sm:py-2"
    >
      <div>
        <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#c6b2e3]">Next step</p>
        <p className="m-0 mt-0.5 text-base font-semibold text-[#faf7ff]">{page.next.prompt ?? page.next.label}</p>
      </div>
      <Button
        as={Link}
        to={to(page.next.page)}
        size="sm"
        variant="flat"
        endContent={<ArrowRight size={15} aria-hidden="true" />}
        className="border border-[#b39acc] bg-[#55406f] px-4 font-semibold text-white hover:bg-[#654d83]"
      >
        {page.next.label}
      </Button>
    </nav>
  );
}
