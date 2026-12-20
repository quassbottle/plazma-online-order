import { Download } from "lucide-react";
import type { Invoice } from "@entities/order";
import { Button } from "@shared/ui";

export const InvoiceDownload = ({ invoice }: { invoice: Invoice }) => (
  <Button
    as="a"
    href={invoice.url}
    download={`${invoice.number}.pdf`}
    endIcon={Download}
    className="w-full justify-between tablet:col-start-2 desktop:col-start-auto"
  >
    Скачать счёт · PDF
  </Button>
);
