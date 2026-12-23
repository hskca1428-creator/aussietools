import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Our approach",
  description:
    "How AussieTools builds simple, transparent tools for Australian decisions. Live tools show the formula and sources, and your figures stay in the browser.",
  path: "/about",
});
export default function About() {
  return (
    <article className="container prose-page">
      <div className="eyebrow green">A LITTLE LESS GUESSWORK</div>
      <h1>Tools for the decisions that actually matter.</h1>
      <p>
        AussieTools helps Australians make everyday decisions using simple,
        transparent and useful tools built around Australian life.
      </p>
      <p>
        We build a tool when there is a real decision to make: whether a quote
        pays fairly, a new job is worth the commute, or a caravan has room for
        the gear.
      </p>
      <h2>A useful place to start.</h2>
      <p>
        Job Profit, Trade Business Toolkit, Job Comparison, Employee True Cost, Household Energy Detective, Caravan Load Planner, Road Trip True Cost, Rent Affordability, Flooring Materials, the FIFO Job Comparator, the Sole Trader Money Splitter and the Small Business Cash Flow Planner are ready to use.
        Check a job, prepare a quote or invoice, define your scope and draft a
        client email, budget for a road trip, compare rent budgets, plan flooring packs, compare FIFO rosters, allocate a sole-trader payment, or forecast cash over the next 13 weeks.
      </p>
      <h2>Show the working.</h2>
      <p>
        Every live tool explains its formula, assumptions and sources. Editable
        planning assumptions are labelled separately from Australian rules.
        Results are estimates, with enough detail to check them yourself.
      </p>
      <h2>Your figures stay yours.</h2>
      <p>
        There is no login and no database of your calculations. Your numbers are
        processed in your browser. You choose whether to copy or share a result.
      </p>
      <Link className="button" href="/business/job-profit-calculator">
        Work out your job profit
      </Link>
    </article>
  );
}
