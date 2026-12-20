import type { Payer } from "@entities/order";
import { Typography } from "@shared/ui";
import { payerFields } from "../lib/model";

export const OrderPayer = ({ payer }: { payer: Payer }) => (
  <section className="mt-9 grid gap-5 border-t pt-6 tablet:grid-cols-[1fr_2fr]" aria-labelledby="payer-title">
    <div>
      <Typography as="h2" variant="heading" id="payer-title">Плательщик</Typography>
      <Typography as="p" variant="company" className="mt-2 wrap-anywhere">{payer.name}</Typography>
    </div>

    <dl className="grid content-start gap-y-2 text-caption tablet:grid-flow-col tablet:grid-cols-2 tablet:grid-rows-2 tablet:gap-x-6">
      {payerFields.map(([field, label]) => (
        <div key={field} className="grid grid-cols-[3rem_1fr] gap-3">
          <dt className="text-muted">{label}</dt>
          <dd className="wrap-anywhere">{payer[field]}</dd>
        </div>
      ))}
    </dl>
  </section>
);
