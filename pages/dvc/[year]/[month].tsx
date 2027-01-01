import type { GetServerSideProps, NextPage } from "next";
import DVCHost from "../../../components/dvc/DVCHost";
import { isDvcMonth, isDvcYear } from "../../../lib/dvc/years";

type Props = { year: string; month: string };

const DVCMonthPage: NextPage<Props> = ({ year, month }) => <DVCHost year={year} monthSlug={month} />;

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const year = String(ctx.params?.year || "");
  const month = String(ctx.params?.month || "").toLowerCase();
  if (!isDvcMonth(year, month)) {
    return { redirect: { destination: isDvcYear(year) ? `/dvc#${year}` : "/dvc", permanent: false } };
  }
  return { props: { year, month } };
};

export default DVCMonthPage;
