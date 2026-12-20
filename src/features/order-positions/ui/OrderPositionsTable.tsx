import type { OrderPosition } from "@entities/order";
import { Table, TableBody, TableHead, TableHeading } from "@shared/ui";
import { OrderPositionRow } from "./OrderPositionRow";
import { headings } from "../lib/model";

type OrderPositionsTableProps = {
  positions: readonly OrderPosition[];
  showOffers: boolean;
  labelledBy: string;
};

export const OrderPositionsTable = ({ positions, showOffers, labelledBy }: OrderPositionsTableProps) => (
  <Table aria-labelledby={labelledBy}>
    <TableHead>
      <tr>
        {Object.values(headings).map((heading, index) => (
          <TableHeading key={heading} className={`px-2.5 py-3 ${index < 3 ? "text-left" : "text-right"}`}>
            {heading}
          </TableHeading>
        ))}
      </tr>
    </TableHead>
    <TableBody>
      {positions.map((position, index) => (
        <OrderPositionRow key={position.id} position={position} index={index} showOffer={showOffers} />
      ))}
    </TableBody>
  </Table>
);
