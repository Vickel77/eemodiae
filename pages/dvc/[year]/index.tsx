import type { GetServerSideProps, NextPage } from "next";
import { DVC_MONTHS, isDvcYear, yearForBareMonth } from "../../../lib/dvc/years";

/* Redirects only: /dvc/2027 opens that year's months, and links shared
   before years were in the URL (/dvc/august#day13) keep working. */
const DVCYearRedirect: NextPage = () => null;

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const slug = String(ctx.params?.year || "").toLowerCase();
  let destination = "/dvc";
  if (isDvcYear(slug)) destination = `/dvc#${slug}`;
  else if (DVC_MONTHS.includes(slug)) destination = `/dvc/${yearForBareMonth(slug)}/${slug}`;
  return { redirect: { destination, permanent: false } };
};

export default DVCYearRedirect;
